import {
  MAX_CARS,
  TRACK_MAP,
  TEAM_MAP,
  SESSION_TYPE_MAP,
  TYRE_VISUAL_MAP,
  WEATHER_MAP,
  LEAGUE_DRIVERS_BY_NUMBER
} from './f123Parser.mjs';

export class SessionRecorder {
  constructor() {
    this.reset(null);
  }

  reset(sessionUID) {
    this.sessionUID = sessionUID;
    this.startedAt = Date.now();
    this.lastPacketAt = 0;
    this.lastFrameTime = -1;
    this.sessionTime = 0;
    this.numActiveCars = 20;
    this.session = null;
    this.rawParticipants = new Array(MAX_CARS).fill(null);
    this.motion = new Array(MAX_CARS).fill(null);
    this.lapData = new Array(MAX_CARS).fill(null);
    this.telemetry = new Array(MAX_CARS).fill(null);
    this.status = new Array(MAX_CARS).fill(null);
    this.damage = new Array(MAX_CARS).fill(null);
    this.bestLapMs = new Array(MAX_CARS).fill(0);
    this.lapHistory = {};
    this.finalClassification = null;
    this.trackOutline = [];
    this.outlineLapCarIdx = null;
    this.outlineLastDist = -999;
    this.outlineComplete = false;
    this.frames = [];
    this.events = [];
    this.prevState = {
      safetyCarStatus: null,
      pitStatus: new Array(MAX_CARS).fill(0),
      maxWingDamage: new Array(MAX_CARS).fill(0),
      positions: new Array(MAX_CARS).fill(0)
    };
    this.archived = false;
  }

  isSessionChange(header) {
    if (!header || !header.sessionUID) return false;
    return this.sessionUID !== null && this.sessionUID !== header.sessionUID;
  }

  ensureSession(header) {
    if (!this.sessionUID && header?.sessionUID) {
      this.sessionUID = header.sessionUID;
      this.startedAt = Date.now();
    }
    this.lastPacketAt = Date.now();
    if (typeof header?.sessionTime === 'number') {
      this.sessionTime = header.sessionTime;
    }
  }

  resolveDriver(carIdx) {
    const p = this.rawParticipants[carIdx];
    if (!p) {
      return {
        carIdx,
        name: `Car #${carIdx + 1}`,
        driverId: null,
        raceNumber: carIdx + 1,
        teamId: 'mercedes',
        teamName: 'Unknown',
        teamColor: '#64748B',
        isAi: true,
        yourTelemetry: 1
      };
    }

    const team = TEAM_MAP[p.teamId] || { id: `team-${p.teamId}`, name: `Team ${p.teamId}`, color: '#64748B' };
    const leagueMatch = !p.aiControlled ? LEAGUE_DRIVERS_BY_NUMBER[p.raceNumber] : null;
    const fallbackName = p.name || (p.aiControlled ? `AI #${p.raceNumber}` : `Player #${p.raceNumber}`);

    return {
      carIdx,
      name: leagueMatch?.name || fallbackName,
      rawName: p.name || fallbackName,
      driverId: leagueMatch?.driverId || null,
      raceNumber: p.raceNumber,
      teamId: team.id,
      teamName: team.name,
      teamColor: team.color,
      isAi: Boolean(p.aiControlled),
      yourTelemetry: p.yourTelemetry
    };
  }

  getActiveCarCount() {
    if (this.numActiveCars > 0 && this.numActiveCars <= MAX_CARS) {
      return this.numActiveCars;
    }
    return 20;
  }

  isRaceSession() {
    const st = this.session?.sessionType;
    return typeof st === 'number' && st >= 10 && st <= 12;
  }

  pushEvent(type, label, extra = {}) {
    const lap = this.getLeaderLap();
    const t = Math.round(this.sessionTime * 10) / 10;
    const last = this.events[this.events.length - 1];
    if (last && last.type === type && last.label === label && Math.abs(last.t - t) < 1.5) {
      return;
    }
    this.events.push({
      id: `evt-${this.events.length + 1}`,
      t,
      lap,
      type,
      label,
      ...extra
    });
    if (this.events.length > 500) {
      this.events.shift();
    }
  }

  getLeaderLap() {
    let maxLap = 1;
    const count = this.getActiveCarCount();
    for (let i = 0; i < count; i++) {
      const ld = this.lapData[i];
      if (ld && ld.carPosition === 1 && ld.currentLapNum > 0) {
        return ld.currentLapNum;
      }
      if (ld && ld.currentLapNum > maxLap) maxLap = ld.currentLapNum;
    }
    return maxLap;
  }

  onSession(data) {
    const prevSc = this.prevState.safetyCarStatus;
    this.session = data;
    if (prevSc !== null && prevSc !== data.safetyCarStatus) {
      const labels = { 0: 'Зелёный флаг (Green Flag)', 1: 'Машина безопасности (Safety Car)', 2: 'Виртуальный SC (VSC)', 3: 'Прогревочный круг' };
      this.pushEvent('SC', labels[data.safetyCarStatus] || `SC ${data.safetyCarStatus}`, {
        scStatus: data.safetyCarStatus
      });
    }
    this.prevState.safetyCarStatus = data.safetyCarStatus;
  }

  onParticipants(data) {
    this.numActiveCars = data.numActiveCars || 20;
    this.rawParticipants = data.participants;
  }

  onMotion(cars) {
    this.motion = cars;
    if (this.outlineComplete || !this.session?.trackLength) return;

    const count = this.getActiveCarCount();
    if (this.outlineLapCarIdx === null) {
      for (let i = 0; i < count; i++) {
        const ld = this.lapData[i];
        const m = cars[i];
        if (ld && m && ld.driverStatus >= 1 && ld.lapDistance >= 0 && ld.lapDistance < 120 && (m.x !== 0 || m.z !== 0)) {
          this.outlineLapCarIdx = i;
          this.outlineLastDist = -50;
          break;
        }
      }
    }

    if (this.outlineLapCarIdx !== null) {
      const ld = this.lapData[this.outlineLapCarIdx];
      const m = cars[this.outlineLapCarIdx];
      if (!ld || !m) return;
      if (this.trackOutline.length > 35 && ld.lapDistance < 80 && this.outlineLastDist > this.session.trackLength * 0.7) {
        this.outlineComplete = true;
        return;
      }
      if (ld.lapDistance >= 0 && ld.lapDistance - this.outlineLastDist >= 30 && this.trackOutline.length < 260) {
        this.trackOutline.push([Math.round(m.x), Math.round(m.z)]);
        this.outlineLastDist = ld.lapDistance;
      }
    }
  }

  onLapData(cars) {
    this.lapData = cars;
    const count = this.getActiveCarCount();
    for (let i = 0; i < count; i++) {
      const ld = cars[i];
      if (!ld) continue;
      if (ld.lastLapTimeMs > 0 && (this.bestLapMs[i] === 0 || ld.lastLapTimeMs < this.bestLapMs[i])) {
        this.bestLapMs[i] = ld.lastLapTimeMs;
      }
      const prevPit = this.prevState.pitStatus[i];
      if (prevPit === 0 && (ld.pitStatus === 1 || ld.pitStatus === 2)) {
        const d = this.resolveDriver(i);
        this.pushEvent('PIT', `${d.name} заехал на пит-лейн`, { carIdx: i, driverName: d.name });
      }
      this.prevState.pitStatus[i] = ld.pitStatus;
    }
  }

  onCarTelemetry(cars) {
    this.telemetry = cars;
  }

  onCarStatus(cars) {
    this.status = cars;
  }

  onCarDamage(cars) {
    this.damage = cars;
    const count = this.getActiveCarCount();
    for (let i = 0; i < count; i++) {
      const dmg = cars[i];
      if (!dmg) continue;
      const prevWing = this.prevState.maxWingDamage[i];
      if (dmg.maxWingDamage - prevWing >= 10) {
        const d = this.resolveDriver(i);
        this.pushEvent('DAMAGE', `${d.name}: повреждение крыла (${dmg.maxWingDamage}%)`, {
          carIdx: i,
          driverName: d.name,
          damage: dmg.maxWingDamage
        });
      }
      this.prevState.maxWingDamage[i] = dmg.maxWingDamage;
    }
  }

  onEvent(evt) {
    if (!evt) return;
    const { code, details } = evt;
    const d = typeof details.vehicleIdx === 'number' ? this.resolveDriver(details.vehicleIdx) : null;

    if (code === 'FTLP' && d) {
      const sec = details.lapTime ? details.lapTime.toFixed(3) : '';
      this.pushEvent('FL', `Быстрый круг: ${d.name} (${sec}s)`, { carIdx: details.vehicleIdx, driverName: d.name, lapTimeSec: details.lapTime });
    } else if (code === 'RTMT' && d) {
      this.pushEvent('DNF', `Сход с дистанции: ${d.name}`, { carIdx: details.vehicleIdx, driverName: d.name });
    } else if (code === 'PENA' && d && details.time > 0) {
      this.pushEvent('PENALTY', `Штраф +${details.time}с: ${d.name}`, { carIdx: details.vehicleIdx, driverName: d.name, seconds: details.time });
    } else if (code === 'OVTK') {
      if (!this.isRaceSession()) return;
      const overtaker = this.resolveDriver(details.overtakingVehicleIdx);
      const overtaken = this.resolveDriver(details.beingOvertakenVehicleIdx);
      if (!overtaker.isAi || !overtaken.isAi) {
        this.pushEvent('OVERTAKE', `Обгон: ${overtaker.name} прошёл ${overtaken.name}`, {
          carIdx: details.overtakingVehicleIdx,
          targetCarIdx: details.beingOvertakenVehicleIdx
        });
      }
    } else if (code === 'CHQF') {
      this.pushEvent('FLAG', 'Клетчатый флаг (Финиш)');
    } else if (code === 'LGOT') {
      this.pushEvent('START', 'Старт гонки (Lights Out!)');
    }
  }

  onSessionHistory(hist) {
    if (!hist || typeof hist.carIdx !== 'number') return;
    this.lapHistory[hist.carIdx] = hist;
    for (const l of hist.laps || []) {
      if (l.lapMs > 0 && l.valid !== false && (this.bestLapMs[hist.carIdx] === 0 || l.lapMs < this.bestLapMs[hist.carIdx])) {
        this.bestLapMs[hist.carIdx] = l.lapMs;
      }
    }
  }

  onFinalClassification(fc) {
    this.finalClassification = fc;
  }

  maybeRecordFrame() {
    if (!this.session || this.session.gamePaused) return false;
    const t = Math.round(this.sessionTime * 10) / 10;
    if (this.lastFrameTime >= 0 && t - this.lastFrameTime < 0.95) {
      return false;
    }

    const count = this.getActiveCarCount();
    const isRace = this.isRaceSession();
    const activeEntries = [];
    for (let i = 0; i < count; i++) {
      const ld = this.lapData[i];
      if (!ld || ld.carPosition === 0) continue;
      activeEntries.push({ i, ld });
    }
    if (activeEntries.length === 0) return false;

    activeEntries.sort((a, b) => a.ld.carPosition - b.ld.carPosition);
    const leaderBest = !isRace
      ? (this.bestLapMs[activeEntries[0].i] || activeEntries[0].ld.lastLapTimeMs || 0)
      : 0;

    let prevBest = 0;
    const cars = activeEntries.map(({ i, ld }, idx) => {
      const m = this.motion[i];
      const tel = this.telemetry[i];
      const st = this.status[i];
      const dmg = this.damage[i];

      const carBest = this.bestLapMs[i] || ld.lastLapTimeMs || 0;
      const deltaLeaderMs = isRace
        ? (ld.deltaToRaceLeaderMs || 0)
        : (idx === 0 || carBest <= 0 || leaderBest <= 0 ? 0 : Math.max(0, carBest - leaderBest));
      const deltaFrontMs = isRace
        ? (ld.deltaToCarInFrontMs || 0)
        : (idx === 0 || carBest <= 0 || prevBest <= 0 ? 0 : Math.max(0, carBest - prevBest));
      if (carBest > 0) prevBest = carBest;

      return [
        i,
        ld.carPosition,
        ld.currentLapNum,
        Math.round(ld.lapDistance || 0),
        deltaLeaderMs,
        deltaFrontMs,
        tel?.speed || 0,
        st?.visualTyreCompound || 16,
        st?.tyresAgeLaps || 0,
        dmg?.maxTyreWear || 0,
        ld.pitStatus || 0,
        ld.numPitStops || 0,
        ld.penalties || 0,
        tel?.drs || 0,
        st?.ersPercent || 0,
        dmg?.maxWingDamage || 0,
        Math.round(m?.x || 0),
        Math.round(m?.z || 0),
        ld.resultStatus || 2,
        isRace ? (ld.lastLapTimeMs || 0) : carBest
      ];
    });

    this.lastFrameTime = t;
    this.frames.push({
      t,
      l: this.getLeaderLap(),
      sc: this.session.safetyCarStatus || 0,
      w: this.session.weather || 0,
      c: cars
    });
    return true;
  }

  buildLiveSnapshot(ended = false) {
    const count = this.getActiveCarCount();
    const isRace = this.isRaceSession();
    const trackInfo = TRACK_MAP[this.session?.trackId] || { name: 'Unknown Circuit', slug: 'unknown' };
    const drivers = [];

    for (let i = 0; i < count; i++) {
      const ld = this.lapData[i];
      if (!ld || ld.carPosition === 0) continue;
      const info = this.resolveDriver(i);
      const m = this.motion[i];
      const tel = this.telemetry[i];
      const st = this.status[i];
      const dmg = this.damage[i];
      const bestLapMs = this.bestLapMs[i] || ld.lastLapTimeMs || 0;

      drivers.push({
        ...info,
        position: ld.carPosition,
        gridPosition: ld.gridPosition || ld.carPosition,
        lap: ld.currentLapNum,
        lapDistance: Math.round(ld.lapDistance || 0),
        lastLapMs: isRace ? (ld.lastLapTimeMs || 0) : bestLapMs,
        bestLapMs,
        currentLapMs: ld.currentLapTimeMs || 0,
        deltaFrontMs: ld.deltaToCarInFrontMs || 0,
        deltaLeaderMs: ld.deltaToRaceLeaderMs || 0,
        pitStatus: ld.pitStatus || 0,
        numPitStops: ld.numPitStops || 0,
        penaltiesSec: ld.penalties || 0,
        warnings: ld.totalWarnings || 0,
        resultStatus: ld.resultStatus || 2,
        speed: tel?.speed || 0,
        gear: tel?.gear ?? 0,
        drs: tel?.drs || 0,
        tyre: TYRE_VISUAL_MAP[st?.visualTyreCompound] || 'M',
        tyreVisualId: st?.visualTyreCompound || 17,
        tyreAge: st?.tyresAgeLaps || 0,
        ersPercent: st?.ersPercent ?? 0,
        maxTyreWear: dmg?.maxTyreWear ?? 0,
        maxWingDamage: dmg?.maxWingDamage ?? 0,
        x: Math.round(m?.x || 0),
        z: Math.round(m?.z || 0)
      });
    }

    drivers.sort((a, b) => a.position - b.position);

    if (!isRace && drivers.length > 0) {
      const leaderBest = drivers[0].bestLapMs || drivers[0].lastLapMs || 0;
      let prevBest = 0;
      for (let idx = 0; idx < drivers.length; idx++) {
        const d = drivers[idx];
        const carBest = d.bestLapMs || d.lastLapMs || 0;
        d.deltaLeaderMs = idx === 0 || carBest <= 0 || leaderBest <= 0 ? 0 : Math.max(0, carBest - leaderBest);
        d.deltaFrontMs = idx === 0 || carBest <= 0 || prevBest <= 0 ? 0 : Math.max(0, carBest - prevBest);
        if (carBest > 0) prevBest = carBest;
      }
    }

    return {
      updatedAt: Date.now(),
      ended,
      session: {
        uid: this.sessionUID,
        trackId: this.session?.trackId ?? -1,
        trackName: trackInfo.name,
        trackSlug: trackInfo.slug,
        sessionType: this.session?.sessionType ?? 10,
        sessionTypeName: SESSION_TYPE_MAP[this.session?.sessionType] || 'Race',
        totalLaps: this.session?.totalLaps || 0,
        currentLap: this.getLeaderLap(),
        trackLength: this.session?.trackLength || 0,
        weather: this.session?.weather ?? 0,
        weatherName: WEATHER_MAP[this.session?.weather] || 'Clear',
        trackTemp: this.session?.trackTemperature ?? 0,
        airTemp: this.session?.airTemperature ?? 0,
        safetyCarStatus: this.session?.safetyCarStatus ?? 0,
        sessionTime: Math.round(this.sessionTime * 10) / 10,
        frameCount: this.frames.length
      },
      trackOutline: this.trackOutline,
      drivers,
      events: this.events.slice(-40)
    };
  }

  buildArchivePayload(options = {}) {
    const count = this.getActiveCarCount();
    const trackInfo = TRACK_MAP[this.session?.trackId] || { name: 'Unknown Circuit', slug: 'unknown' };
    const participants = [];
    for (let i = 0; i < count; i++) {
      participants.push(this.resolveDriver(i));
    }

    const latestDrivers = this.buildLiveSnapshot(true).drivers;
    const winner = this.finalClassification?.rows
      ?.filter((r) => r.position > 0)
      .sort((a, b) => a.position - b.position)[0];
    const winnerName = winner ? this.resolveDriver(winner.carIdx).name : (latestDrivers[0]?.name || '—');

    const safeDate = new Date(this.startedAt).toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const id = options.id || `f123_${trackInfo.slug}_${safeDate}_${String(this.sessionUID || 'local').slice(-6)}`;

    return {
      version: 1,
      id,
      meta: {
        recordedAt: new Date(this.startedAt).toISOString(),
        finishedAt: new Date().toISOString(),
        sessionUID: this.sessionUID,
        trackId: this.session?.trackId ?? -1,
        trackName: trackInfo.name,
        trackSlug: trackInfo.slug,
        sessionType: this.session?.sessionType ?? 10,
        sessionTypeName: SESSION_TYPE_MAP[this.session?.sessionType] || 'Race',
        totalLaps: this.session?.totalLaps || 0,
        trackLength: this.session?.trackLength || 0,
        weather: this.session?.weather ?? 0,
        trackTemp: this.session?.trackTemperature ?? 0,
        airTemp: this.session?.airTemperature ?? 0,
        durationSec: Math.round(this.sessionTime),
        winnerName,
        isTest: Boolean(options.isTest)
      },
      participants,
      trackOutline: this.trackOutline,
      frames: this.frames,
      events: this.events,
      lapHistory: this.lapHistory,
      finalClassification: this.finalClassification?.rows?.filter((r) => r.position > 0) || []
    };
  }
}
