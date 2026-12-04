export const COMPOUND_META = {
  16: { code: 'S', label: 'Soft', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.18)', border: 'rgba(239, 68, 68, 0.5)' },
  17: { code: 'M', label: 'Medium', color: '#FACC15', bg: 'rgba(250, 204, 21, 0.18)', border: 'rgba(250, 204, 21, 0.5)' },
  18: { code: 'H', label: 'Hard', color: '#F1F5F9', bg: 'rgba(241, 245, 249, 0.14)', border: 'rgba(241, 245, 249, 0.45)' },
  7: { code: 'I', label: 'Inter', color: '#22C55E', bg: 'rgba(34, 197, 94, 0.18)', border: 'rgba(34, 197, 94, 0.5)' },
  8: { code: 'W', label: 'Wet', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.18)', border: 'rgba(56, 189, 248, 0.5)' }
};

export const COMPOUND_BY_CODE = {
  S: COMPOUND_META[16],
  M: COMPOUND_META[17],
  H: COMPOUND_META[18],
  I: COMPOUND_META[7],
  W: COMPOUND_META[8]
};

export const WEATHER_LABELS = {
  0: 'Ясно ☀️',
  1: 'Малооблачно ⛅',
  2: 'Пасмурно ☁️',
  3: 'Лёгкий дождь 🌦️',
  4: 'Сильный дождь 🌧️',
  5: 'Шторм ⛈️'
};

export const SC_LABELS = {
  0: { text: 'GREEN FLAG', color: '#22C55E', bg: 'rgba(34, 197, 94, 0.14)' },
  1: { text: 'SAFETY CAR', color: '#FACC15', bg: 'rgba(250, 204, 21, 0.22)' },
  2: { text: 'VIRTUAL SAFETY CAR', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.2)' },
  3: { text: 'FORMATION LAP', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.16)' }
};

export function formatLapMs(ms) {
  if (!ms || ms <= 0) return '—';
  const totalSec = ms / 1000;
  const mins = Math.floor(totalSec / 60);
  const secs = (totalSec % 60).toFixed(3).padStart(6, '0');
  return mins > 0 ? `${mins}:${secs}` : `${secs}s`;
}

export function formatGapMs(ms, isLeader = false) {
  if (isLeader) return 'LEADER';
  if (!ms || ms <= 0) return '—';
  return `+${(ms / 1000).toFixed(3)}s`;
}

export function formatSessionTime(sec) {
  if (sec == null || sec < 0) return '00:00';
  const s = Math.floor(sec);
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function decodeFrame(frame, participants = []) {
  if (!frame || !Array.isArray(frame.c)) return [];
  const participantMap = new Map();
  for (const p of participants) {
    participantMap.set(p.carIdx, p);
  }

  return frame.c
    .map((row) => {
      const carIdx = row[0];
      const info = participantMap.get(carIdx) || {
        carIdx,
        name: `Car #${carIdx + 1}`,
        raceNumber: carIdx + 1,
        teamId: 'mercedes',
        teamColor: '#64748B',
        isAi: true,
        yourTelemetry: 1
      };
      const tyreMeta = COMPOUND_META[row[7]] || COMPOUND_META[17];
      return {
        ...info,
        position: row[1],
        lap: row[2],
        lapDistance: row[3],
        deltaLeaderMs: row[4],
        deltaFrontMs: row[5],
        speed: row[6],
        tyreVisualId: row[7],
        tyre: tyreMeta.code,
        tyreAge: row[8],
        maxTyreWear: row[9],
        pitStatus: row[10],
        numPitStops: row[11],
        penaltiesSec: row[12],
        drs: row[13],
        ersPercent: row[14],
        maxWingDamage: row[15],
        x: row[16],
        z: row[17],
        resultStatus: row[18],
        lastLapMs: row[19]
      };
    })
    .sort((a, b) => a.position - b.position);
}

export function interpolateFrames(frameA, frameB, alpha, participants = []) {
  const carsA = decodeFrame(frameA, participants);
  if (!frameB || alpha <= 0.01) return carsA;
  const carsB = decodeFrame(frameB, participants);
  const mapB = new Map(carsB.map((c) => [c.carIdx, c]));

  return carsA.map((a) => {
    const b = mapB.get(a.carIdx);
    if (!b) return a;
    const distDiff = Math.abs(b.x - a.x) + Math.abs(b.z - a.z);
    if (distDiff > 450) return a;
    return {
      ...a,
      x: a.x + (b.x - a.x) * alpha,
      z: a.z + (b.z - a.z) * alpha,
      speed: Math.round(a.speed + (b.speed - a.speed) * alpha)
    };
  });
}

function median(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function stdDev(values) {
  if (values.length < 2) return 0;
  const mean = values.reduce((s, v) => s + v, 0) / values.length;
  const variance = values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

export function computeRaceInsights(sessionData) {
  if (!sessionData) return null;
  const participants = sessionData.participants || [];
  const frames = sessionData.frames || [];
  const events = sessionData.events || [];
  const lapHistory = sessionData.lapHistory || {};
  const finalClassification = sessionData.finalClassification || [];

  const scLaps = new Set();
  for (const fr of frames) {
    if (fr.sc === 1 || fr.sc === 2) scLaps.add(fr.l);
  }

  const lastFrameDrivers = frames.length ? decodeFrame(frames[frames.length - 1], participants) : [];
  const firstFrameDrivers = frames.length ? decodeFrame(frames[0], participants) : [];
  const startPosByCar = new Map(firstFrameDrivers.map((d) => [d.carIdx, d.position]));
  const lastDriverByCar = new Map(lastFrameDrivers.map((d) => [d.carIdx, d]));
  const fcByCar = new Map(finalClassification.map((r) => [r.carIdx, r]));

  // Collect per-car stats from frames (wing damage, pit laps, lap-by-lap positions, gap series)
  const maxWingByCar = new Map();
  const maxWearByCar = new Map();
  const pitLapsByCar = new Map();
  const prevPitByCar = new Map();
  const lapPositionsByCar = new Map();
  const lapGapByCar = new Map();

  for (const fr of frames) {
    for (const row of fr.c || []) {
      const carIdx = row[0];
      const pos = row[1];
      const lap = row[2];
      const gapLeader = row[4];
      const wear = row[9];
      const pit = row[10];
      const wing = row[15];

      if (wing > (maxWingByCar.get(carIdx) || 0)) maxWingByCar.set(carIdx, wing);
      if (wear > (maxWearByCar.get(carIdx) || 0)) maxWearByCar.set(carIdx, wear);

      const prevPit = prevPitByCar.get(carIdx) || 0;
      if (prevPit === 0 && pit > 0) {
        if (!pitLapsByCar.has(carIdx)) pitLapsByCar.set(carIdx, new Set());
        pitLapsByCar.get(carIdx).add(lap);
      }
      prevPitByCar.set(carIdx, pit);

      if (!lapPositionsByCar.has(carIdx)) lapPositionsByCar.set(carIdx, new Map());
      lapPositionsByCar.get(carIdx).set(lap, pos);

      if (!lapGapByCar.has(carIdx)) lapGapByCar.set(carIdx, new Map());
      lapGapByCar.get(carIdx).set(lap, gapLeader);
    }
  }

  const driverSummaries = participants.map((p) => {
    const hist = lapHistory[p.carIdx] || lapHistory[String(p.carIdx)] || null;
    const fc = fcByCar.get(p.carIdx) || null;
    const lastD = lastDriverByCar.get(p.carIdx) || null;
    const pitLaps = pitLapsByCar.get(p.carIdx) || new Set();

    const laps = hist?.laps || [];
    const cleanLapTimes = laps
      .filter((l) => l.lap > 1 && l.lapMs > 0 && l.valid !== false && !scLaps.has(l.lap) && !pitLaps.has(l.lap) && !pitLaps.has(l.lap - 1))
      .map((l) => l.lapMs);

    const allValidLaps = laps.filter((l) => l.lapMs > 0).map((l) => l.lapMs);
    const bestLapMs = fc?.bestLapTimeMs || (allValidLaps.length ? Math.min(...allValidLaps) : lastD?.lastLapMs || 0);
    const medianPaceMs = cleanLapTimes.length ? Math.round(median(cleanLapTimes)) : (allValidLaps.length ? Math.round(median(allValidLaps)) : 0);
    const consistencyMs = cleanLapTimes.length >= 2 ? Math.round(stdDev(cleanLapTimes)) : 0;

    // Stint breakdown
    const rawStints = hist?.tyreStints || [];
    const totalLaps = fc?.numLaps || lastD?.lap || sessionData.meta?.totalLaps || 1;
    const stints = [];
    let startLap = 1;
    for (let i = 0; i < rawStints.length; i++) {
      const s = rawStints[i];
      const endLap = s.endLap === 255 || s.endLap === 0 ? totalLaps : Math.min(totalLaps, s.endLap);
      const stintLaps = laps.filter((l) => l.lap >= startLap && l.lap <= endLap && l.lap > 1 && l.lapMs > 0 && !pitLaps.has(l.lap));
      let degSecPerLap = null;
      if (stintLaps.length >= 4) {
        const firstHalf = stintLaps.slice(0, Math.floor(stintLaps.length / 2)).map((l) => l.lapMs);
        const secondHalf = stintLaps.slice(Math.floor(stintLaps.length / 2)).map((l) => l.lapMs);
        const halfSpan = Math.max(1, stintLaps.length / 2);
        degSecPerLap = Number((((median(secondHalf) - median(firstHalf)) / 1000) / halfSpan).toFixed(3));
      }
      const meta = COMPOUND_META[s.visual] || COMPOUND_META[17];
      stints.push({
        compound: meta.code,
        color: meta.color,
        startLap,
        endLap: Math.max(startLap, endLap),
        laps: Math.max(1, endLap - startLap + 1),
        degSecPerLap
      });
      startLap = endLap + 1;
    }

    if (stints.length === 0 && lastD) {
      const meta = COMPOUND_META[lastD.tyreVisualId] || COMPOUND_META[17];
      stints.push({ compound: meta.code, color: meta.color, startLap: 1, endLap: totalLaps, laps: totalLaps, degSecPerLap: null });
    }

    const startPos = fc?.gridPosition || startPosByCar.get(p.carIdx) || lastD?.position || 1;
    const finishPos = fc?.position || lastD?.position || 99;
    const posGain = startPos - finishPos;
    const maxWingDamage = maxWingByCar.get(p.carIdx) || 0;
    const maxTyreWear = maxWearByCar.get(p.carIdx) || 0;
    const penaltiesSec = fc?.penaltiesTime ?? lastD?.penaltiesSec ?? 0;
    const numPitStops = fc?.numPitStops ?? lastD?.numPitStops ?? 0;

    return {
      ...p,
      startPos,
      finishPos,
      posGain,
      bestLapMs,
      medianPaceMs,
      consistencyMs,
      cleanLapCount: cleanLapTimes.length,
      stints,
      maxWingDamage,
      maxTyreWear,
      penaltiesSec,
      numPitStops,
      resultStatus: fc?.resultStatus ?? lastD?.resultStatus ?? 2,
      lapPositions: lapPositionsByCar.get(p.carIdx) || new Map(),
      lapGaps: lapGapByCar.get(p.carIdx) || new Map()
    };
  }).filter((d) => d.finishPos < 99).sort((a, b) => a.finishPos - b.finishPos);

  const humanDrivers = driverSummaries.filter((d) => !d.isAi);
  const paceCandidates = (humanDrivers.some((d) => d.medianPaceMs > 0) ? humanDrivers : driverSummaries).filter((d) => d.medianPaceMs > 0);
  const fastestMedian = [...paceCandidates].sort((a, b) => a.medianPaceMs - b.medianPaceMs)[0] || null;
  const mostConsistent = [...paceCandidates].filter((d) => d.cleanLapCount >= 3).sort((a, b) => a.consistencyMs - b.consistencyMs)[0] || null;
  const bestClimber = [...driverSummaries].sort((a, b) => b.posGain - a.posGain)[0] || null;
  const restrictedHumans = humanDrivers.filter((d) => d.yourTelemetry === 0);

  const degCandidates = driverSummaries
    .map((d) => {
      const degs = d.stints.map((s) => s.degSecPerLap).filter((v) => v !== null);
      return degs.length ? { driver: d, avgDeg: degs.reduce((s, v) => s + v, 0) / degs.length } : null;
    })
    .filter(Boolean)
    .sort((a, b) => a.avgDeg - b.avgDeg);

  const maxLap = Math.max(
    sessionData.meta?.totalLaps || 0,
    ...frames.map((f) => f.l || 0),
    1
  );

  return {
    driverSummaries,
    humanDrivers,
    fastestMedian,
    mostConsistent,
    bestClimber,
    bestTyreSaver: degCandidates[0] || null,
    restrictedHumans,
    scCount: events.filter((e) => e.type === 'SC' && (e.scStatus === 1 || e.scStatus === 2)).length,
    pitCount: events.filter((e) => e.type === 'PIT').length,
    damageIncidents: events.filter((e) => e.type === 'DAMAGE'),
    maxLap
  };
}

export function buildRaceProtocolExport(sessionData) {
  const insights = computeRaceInsights(sessionData);
  if (!insights) return [];
  return insights.driverSummaries.map((d) => ({
    driverId: d.driverId || `car-${d.carIdx}`,
    driverName: d.name,
    raceNumber: d.raceNumber,
    grid: d.startPos,
    stops: d.numPitStops,
    bestLap: formatLapMs(d.bestLapMs),
    penaltySeconds: d.penaltiesSec,
    penaltyLabel: d.penaltiesSec > 0 ? `+${d.penaltiesSec}s` : '',
    status: d.resultStatus === 4 || d.resultStatus === 5 || d.resultStatus === 7 ? 'DNF' : 'FINISHED'
  }));
}
