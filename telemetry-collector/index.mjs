import dgram from 'node:dgram';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import {
  PACKET_IDS,
  parseHeader,
  parseMotion,
  parseSession,
  parseLapData,
  parseEvent,
  parseParticipants,
  parseCarTelemetry,
  parseCarStatus,
  parseFinalClassification,
  parseCarDamage,
  parseSessionHistory
} from './f123Parser.mjs';
import { SessionRecorder } from './sessionRecorder.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RECORDINGS_DIR = path.join(__dirname, 'recordings');
const LOG_FILE = path.join(__dirname, 'collector.log');

function loadEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnv();

const VERCEL_API_URL = (process.env.VERCEL_API_URL || 'https://redkengoroo.vercel.app').replace(/\/$/, '');
const TELEMETRY_INGEST_KEY = process.env.TELEMETRY_INGEST_KEY || '';
const UDP_PORT = Number(process.env.UDP_PORT || 20777);
const LOCAL_HTTP_PORT = Number(process.env.LOCAL_HTTP_PORT || 20778);
const LIVE_PUSH_INTERVAL_MS = Number(process.env.LIVE_PUSH_INTERVAL_MS || 1000);

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}`;
  console.log(line);
  try {
    fs.appendFileSync(LOG_FILE, `${line}\n`);
  } catch {
    // ignore log write failures
  }
}

async function postJson(url, body, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${TELEMETRY_INGEST_KEY}`
      },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${text.slice(0, 240)}`);
    }
    return JSON.parse(text);
  } finally {
    clearTimeout(timer);
  }
}

async function saveAndUploadArchive(archive, options = {}) {
  if (!options.skipLocalBackup) {
    fs.mkdirSync(RECORDINGS_DIR, { recursive: true });
    const filePath = path.join(RECORDINGS_DIR, `${archive.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(archive));
    log(`Saved local recording backup: ${filePath} (${archive.frames.length} frames)`);
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const resp = await postJson(`${VERCEL_API_URL}/api/telemetry/sessions`, archive, 25000);
      log(`Uploaded session ${archive.id} to Vercel Blob -> ${resp.blobUrl}`);
      return { archive, resp };
    } catch (err) {
      log(`Upload attempt ${attempt}/3 failed for ${archive.id}: ${err.message}`);
      if (attempt < 3) await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  return { archive, resp: null };
}

async function archiveSession(recorder, options = {}) {
  if (recorder.archived) return null;
  if (!options.force && (!recorder.session || recorder.session.trackId < 0 || recorder.frames.length < 15)) {
    return null;
  }
  recorder.archived = true;
  const archive = recorder.buildArchivePayload(options);
  return saveAndUploadArchive(archive, options);
}

async function runSimulationSmokeTest() {
  log('Starting --test-sim end-to-end Vercel telemetry verification...');
  const recorder = new SessionRecorder();
  recorder.sessionUID = '9999999990001';
  recorder.session = {
    weather: 0,
    trackTemperature: 31,
    airTemperature: 22,
    totalLaps: 5,
    trackLength: 4318,
    sessionType: 10,
    trackId: 17, // Austria Red Bull Ring
    safetyCarStatus: 0
  };
  recorder.numActiveCars = 6;

  const simDrivers = [
    { aiControlled: 0, teamId: 3, raceNumber: 67, name: 'Mykola YAREMA', yourTelemetry: 1 },
    { aiControlled: 0, teamId: 4, raceNumber: 69, name: 'Yurii ZAKHARCHUK', yourTelemetry: 1 },
    { aiControlled: 0, teamId: 3, raceNumber: 88, name: 'Denys KOVALENKO', yourTelemetry: 1 },
    { aiControlled: 0, teamId: 4, raceNumber: 95, name: 'Alexsandr PISARENKO', yourTelemetry: 1 },
    { aiControlled: 0, teamId: 1, raceNumber: 5, name: 'MANSTEIN', yourTelemetry: 1 },
    { aiControlled: 1, teamId: 2, raceNumber: 1, name: 'Max VERSTAPPEN', yourTelemetry: 1 }
  ];
  recorder.rawParticipants = simDrivers;

  for (let i = 0; i < 40; i++) {
    const angle = (i / 40) * Math.PI * 2;
    recorder.trackOutline.push([Math.round(Math.cos(angle) * 500), Math.round(Math.sin(angle) * 320)]);
  }

  for (let sec = 0; sec < 20; sec++) {
    recorder.sessionTime = sec;
    for (let c = 0; c < simDrivers.length; c++) {
      const angle = ((sec * 18 + (6 - c) * 5) % 360) * (Math.PI / 180);
      recorder.motion[c] = { x: Math.cos(angle) * 500, y: 0, z: Math.sin(angle) * 320 };
      recorder.lapData[c] = {
        lastLapTimeMs: 65400 + c * 220,
        currentLapTimeMs: (sec % 10) * 1000,
        deltaToCarInFrontMs: c === 0 ? 0 : 850 + c * 150,
        deltaToRaceLeaderMs: c === 0 ? 0 : c * 1400,
        lapDistance: (sec * 215) % 4318,
        carPosition: c + 1,
        currentLapNum: Math.min(5, Math.floor(sec / 4) + 1),
        pitStatus: 0,
        numPitStops: sec > 10 && c === 2 ? 1 : 0,
        penalties: c === 4 && sec > 12 ? 3 : 0,
        gridPosition: c + 1,
        resultStatus: 2
      };
      recorder.telemetry[c] = { speed: 265 + (5 - c) * 3, drs: sec % 5 === 0 ? 1 : 0 };
      recorder.status[c] = { visualTyreCompound: c % 2 === 0 ? 16 : 17, tyresAgeLaps: Math.floor(sec / 4) + 1, ersPercent: 78 - sec };
      recorder.damage[c] = { maxTyreWear: sec * 1.2, maxWingDamage: c === 1 && sec > 14 ? 12 : 0 };
    }
    recorder.maybeRecordFrame();
  }

  recorder.pushEvent('START', 'Старт гонки (Lights Out!)');
  recorder.pushEvent('PIT', 'Denys KOVALENKO заехал на пит-лейн', { carIdx: 2, driverName: 'Denys KOVALENKO' });
  recorder.lapHistory = {
    0: {
      carIdx: 0,
      numLaps: 5,
      bestLapTimeLapNum: 4,
      laps: [
        { lap: 1, lapMs: 69100, s1Ms: 17100, s2Ms: 30200, s3Ms: 21800, valid: true },
        { lap: 2, lapMs: 65900, s1Ms: 16500, s2Ms: 28900, s3Ms: 20500, valid: true },
        { lap: 3, lapMs: 65600, s1Ms: 16400, s2Ms: 28800, s3Ms: 20400, valid: true },
        { lap: 4, lapMs: 65320, s1Ms: 16320, s2Ms: 28700, s3Ms: 20300, valid: true },
        { lap: 5, lapMs: 65750, s1Ms: 16450, s2Ms: 28900, s3Ms: 20400, valid: true }
      ],
      tyreStints: [{ endLap: 255, actual: 16, visual: 16 }]
    }
  };

  const liveSnap = recorder.buildLiveSnapshot(false);
  const livePost = await postJson(`${VERCEL_API_URL}/api/telemetry/live`, liveSnap);
  log(`POST /api/telemetry/live -> ${JSON.stringify(livePost)}`);

  const liveGet = await fetch(`${VERCEL_API_URL}/api/telemetry/live`).then((r) => r.json());
  if (!liveGet.active || !liveGet.data?.drivers?.length) {
    throw new Error(`GET /api/telemetry/live validation failed: ${JSON.stringify(liveGet)}`);
  }
  log(`GET /api/telemetry/live verified active=true, drivers=${liveGet.data.drivers.length}`);

  const testId = `sim_test_${Date.now()}`;
  const uploaded = await archiveSession(recorder, { id: testId, force: true, isTest: true, skipLocalBackup: true });
  if (!uploaded?.resp?.ok) {
    throw new Error('POST /api/telemetry/sessions failed');
  }

  const listGet = await fetch(`${VERCEL_API_URL}/api/telemetry/sessions`).then((r) => r.json());
  const listed = (listGet.sessions || []).some((s) => s.id === testId);
  if (!listed) {
    throw new Error(`Test session ${testId} not found in index`);
  }
  log(`GET /api/telemetry/sessions list verified (${listGet.sessions.length} entries)`);

  const detailGet = await fetch(`${VERCEL_API_URL}/api/telemetry/sessions?id=${encodeURIComponent(testId)}`).then((r) => r.json());
  if (!detailGet.frames?.length || !detailGet.trackOutline?.length) {
    throw new Error('GET /api/telemetry/sessions?id=... missing frames or trackOutline');
  }
  log(`GET /api/telemetry/sessions?id=${testId} verified frames=${detailGet.frames.length}, outline=${detailGet.trackOutline.length}`);

  await postJson(`${VERCEL_API_URL}/api/telemetry/live`, { ...liveSnap, ended: true });

  const delRes = await fetch(`${VERCEL_API_URL}/api/telemetry/sessions?id=${encodeURIComponent(testId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${TELEMETRY_INGEST_KEY}` }
  });
  const delJson = await delRes.json();
  log(`Cleanup DELETE /api/telemetry/sessions?id=${testId} -> ${JSON.stringify(delJson)}`);
  log('--test-sim PASSED ALL CHECKS');
}

async function startCollector() {
  const recorder = new SessionRecorder();
  let packetCount = 0;
  let lastLivePushAt = 0;
  let lastHeartbeatAt = Date.now();
  let livePushInFlight = false;
  let shuttingDown = false;

  const socket = dgram.createSocket('udp4');

  socket.on('message', (buf) => {
    const header = parseHeader(buf);
    if (!header) return;

    packetCount++;
    if (recorder.isSessionChange(header)) {
      log(`Session changed -> archiving previous session (${recorder.frames.length} frames)`);
      if (!recorder.archived && recorder.session && recorder.session.trackId >= 0 && recorder.frames.length >= 15) {
        recorder.archived = true;
        const finishedArchive = recorder.buildArchivePayload();
        saveAndUploadArchive(finishedArchive).catch((e) => log(`Session switch archive error: ${e.message}`));
      }
      recorder.reset(header.sessionUID);
    }

    recorder.ensureSession(header);

    switch (header.packetId) {
      case PACKET_IDS.MOTION: {
        const cars = parseMotion(buf);
        if (cars) recorder.onMotion(cars);
        break;
      }
      case PACKET_IDS.SESSION: {
        const data = parseSession(buf);
        if (data) recorder.onSession(data);
        break;
      }
      case PACKET_IDS.LAP_DATA: {
        const cars = parseLapData(buf);
        if (cars) recorder.onLapData(cars);
        break;
      }
      case PACKET_IDS.EVENT: {
        const evt = parseEvent(buf);
        if (evt) {
          recorder.onEvent(evt);
          if (evt.code === 'SEND') {
            archiveSession(recorder).catch((e) => log(`SEND archive error: ${e.message}`));
          }
        }
        break;
      }
      case PACKET_IDS.PARTICIPANTS: {
        const data = parseParticipants(buf);
        if (data) recorder.onParticipants(data);
        break;
      }
      case PACKET_IDS.CAR_TELEMETRY: {
        const cars = parseCarTelemetry(buf);
        if (cars) recorder.onCarTelemetry(cars);
        break;
      }
      case PACKET_IDS.CAR_STATUS: {
        const cars = parseCarStatus(buf);
        if (cars) recorder.onCarStatus(cars);
        break;
      }
      case PACKET_IDS.FINAL_CLASSIFICATION: {
        const fc = parseFinalClassification(buf);
        if (fc) {
          recorder.onFinalClassification(fc);
          archiveSession(recorder).catch((e) => log(`FinalClassification archive error: ${e.message}`));
        }
        break;
      }
      case PACKET_IDS.CAR_DAMAGE: {
        const cars = parseCarDamage(buf);
        if (cars) recorder.onCarDamage(cars);
        break;
      }
      case PACKET_IDS.SESSION_HISTORY: {
        const hist = parseSessionHistory(buf);
        if (hist) recorder.onSessionHistory(hist);
        break;
      }
      default:
        break;
    }

    recorder.maybeRecordFrame();
  });

  socket.on('error', (err) => {
    log(`UDP socket error: ${err.message}`);
  });

  socket.bind(UDP_PORT, '0.0.0.0', () => {
    log(`F1 23 UDP Telemetry Collector listening on 0.0.0.0:${UDP_PORT} -> ${VERCEL_API_URL}`);
  });

  const liveTimer = setInterval(async () => {
    if (shuttingDown || livePushInFlight) return;
    if (!recorder.session || Date.now() - recorder.lastPacketAt > 5000) return;

    const now = Date.now();
    if (now - lastLivePushAt < LIVE_PUSH_INTERVAL_MS) return;

    livePushInFlight = true;
    lastLivePushAt = now;
    try {
      const snapshot = recorder.buildLiveSnapshot(false);
      if (snapshot.drivers.length > 0) {
        await postJson(`${VERCEL_API_URL}/api/telemetry/live`, snapshot, 4000);
      }
    } catch (err) {
      log(`Live push error: ${err.message}`);
    } finally {
      livePushInFlight = false;
    }

    if (now - lastHeartbeatAt >= 30000) {
      lastHeartbeatAt = now;
      const snap = recorder.buildLiveSnapshot(false);
      const humans = snap.drivers.filter((d) => !d.isAi);
      const publicCount = humans.filter((d) => d.yourTelemetry === 1).length;
      log(
        `Heartbeat: packets=${packetCount}, track=${snap.session.trackName}, lap=${snap.session.currentLap}/${snap.session.totalLaps}, frames=${recorder.frames.length}, humansPublic=${publicCount}/${humans.length}`
      );
    }
  }, 500);

  async function shutdown(reason) {
    if (shuttingDown) return;
    shuttingDown = true;
    clearInterval(liveTimer);
    log(`Shutting down (${reason})...`);
    try {
      if (recorder.session && recorder.frames.length > 0) {
        const endSnap = recorder.buildLiveSnapshot(true);
        await postJson(`${VERCEL_API_URL}/api/telemetry/live`, endSnap, 3500).catch(() => {});
        await archiveSession(recorder).catch(() => {});
      }
    } finally {
      try {
        socket.close();
      } catch {}
      try {
        httpServer.close();
      } catch {}
      process.exit(0);
    }
  }

  const httpServer = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${LOCAL_HTTP_PORT}`);
    if (reqUrl.pathname === '/status') {
      const snap = recorder.session ? recorder.buildLiveSnapshot(false) : null;
      const payload = {
        running: true,
        pid: process.pid,
        udpPort: UDP_PORT,
        vercelUrl: VERCEL_API_URL,
        packetCount,
        receivingPackets: Date.now() - recorder.lastPacketAt < 5000,
        lastPacketAt: recorder.lastPacketAt || null,
        session: snap?.session || null,
        frameCount: recorder.frames.length
      };
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(payload));
      return;
    }

    if (reqUrl.pathname === '/live') {
      const snap = recorder.session ? recorder.buildLiveSnapshot(false) : null;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ active: Date.now() - recorder.lastPacketAt < 10000, data: snap }));
      return;
    }

    if (reqUrl.pathname === '/recordings') {
      let files = [];
      if (fs.existsSync(RECORDINGS_DIR)) {
        files = fs.readdirSync(RECORDINGS_DIR).filter((f) => f.endsWith('.json'));
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ recordings: files }));
      return;
    }

    if (reqUrl.pathname === '/shutdown' && req.method === 'POST') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
      setTimeout(() => shutdown('http-shutdown'), 50);
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  });

  httpServer.listen(LOCAL_HTTP_PORT, '127.0.0.1', () => {
    log(`Local status server listening on http://127.0.0.1:${LOCAL_HTTP_PORT}/status`);
  });

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

if (process.argv.includes('--test-sim')) {
  runSimulationSmokeTest()
    .then(() => process.exit(0))
    .catch((err) => {
      log(`--test-sim FAILED: ${err.stack || err.message}`);
      process.exit(1);
    });
} else {
  startCollector();
}
