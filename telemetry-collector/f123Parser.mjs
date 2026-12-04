export const HEADER_SIZE = 29;
export const MAX_CARS = 22;

export const PACKET_IDS = {
  MOTION: 0,
  SESSION: 1,
  LAP_DATA: 2,
  EVENT: 3,
  PARTICIPANTS: 4,
  CAR_TELEMETRY: 6,
  CAR_STATUS: 7,
  FINAL_CLASSIFICATION: 8,
  CAR_DAMAGE: 10,
  SESSION_HISTORY: 11
};

export const TRACK_MAP = {
  0: { name: 'Melbourne (Albert Park)', slug: 'australia' },
  1: { name: 'Paul Ricard', slug: 'france' },
  2: { name: 'Shanghai', slug: 'china' },
  3: { name: 'Sakhir (Bahrain)', slug: 'bahrain' },
  4: { name: 'Catalunya (Barcelona)', slug: 'spain' },
  5: { name: 'Monaco', slug: 'monaco' },
  6: { name: 'Montreal (Canada)', slug: 'canada' },
  7: { name: 'Silverstone', slug: 'great-britain' },
  8: { name: 'Hockenheim', slug: 'germany' },
  9: { name: 'Hungaroring (Hungary)', slug: 'hungary' },
  10: { name: 'Spa-Francorchamps', slug: 'belgium' },
  11: { name: 'Monza', slug: 'italy' },
  12: { name: 'Singapore (Marina Bay)', slug: 'singapore' },
  13: { name: 'Suzuka (Japan)', slug: 'japan' },
  14: { name: 'Abu Dhabi (Yas Marina)', slug: 'abu-dhabi' },
  15: { name: 'Texas (COTA)', slug: 'usa' },
  16: { name: 'Brazil (Interlagos)', slug: 'brazil' },
  17: { name: 'Austria (Red Bull Ring)', slug: 'austria' },
  18: { name: 'Sochi', slug: 'sochi' },
  19: { name: 'Mexico', slug: 'mexico' },
  20: { name: 'Baku (Azerbaijan)', slug: 'azerbaijan' },
  21: { name: 'Sakhir Short', slug: 'bahrain-short' },
  22: { name: 'Silverstone Short', slug: 'silverstone-short' },
  23: { name: 'Texas Short', slug: 'usa-short' },
  24: { name: 'Suzuka Short', slug: 'japan-short' },
  25: { name: 'Hanoi', slug: 'vietnam' },
  26: { name: 'Zandvoort (Netherlands)', slug: 'netherlands' },
  27: { name: 'Imola', slug: 'imola' },
  28: { name: 'Portimão (Portugal)', slug: 'portugal' },
  29: { name: 'Jeddah (Saudi Arabia)', slug: 'saudi-arabia' },
  30: { name: 'Miami', slug: 'miami' },
  31: { name: 'Las Vegas', slug: 'las-vegas' },
  32: { name: 'Losail (Qatar)', slug: 'qatar' }
};

export const TEAM_MAP = {
  0: { id: 'mercedes', name: 'Mercedes', color: '#00A19B' },
  1: { id: 'ferrari', name: 'Ferrari', color: '#E80020' },
  2: { id: 'red-bull', name: 'Red Bull Racing', color: '#1E41FF' },
  3: { id: 'williams', name: 'Williams Racing', color: '#00A0DE' },
  4: { id: 'aston-martin', name: 'Aston Martin', color: '#006F62' },
  5: { id: 'alpine', name: 'Alpine', color: '#0090FF' },
  6: { id: 'alphatauri', name: 'AlphaTauri', color: '#4E7C9B' },
  7: { id: 'haas', name: 'Haas', color: '#B6BABD' },
  8: { id: 'mclaren', name: 'McLaren', color: '#FF8000' },
  9: { id: 'alfa-romeo', name: 'Alfa Romeo', color: '#C92D2D' }
};

export const SESSION_TYPE_MAP = {
  0: 'Unknown',
  1: 'Practice 1',
  2: 'Practice 2',
  3: 'Practice 3',
  4: 'Short Practice',
  5: 'Qualifying 1',
  6: 'Qualifying 2',
  7: 'Qualifying 3',
  8: 'Short Qualifying',
  9: 'One-Shot Qualifying',
  10: 'Race',
  11: 'Race 2',
  12: 'Race 3',
  13: 'Time Trial'
};

export const WEATHER_MAP = {
  0: 'Clear',
  1: 'Light Cloud',
  2: 'Overcast',
  3: 'Light Rain',
  4: 'Heavy Rain',
  5: 'Storm'
};

export const TYRE_VISUAL_MAP = {
  16: 'S',
  17: 'M',
  18: 'H',
  7: 'I',
  8: 'W'
};

export const LEAGUE_DRIVERS_BY_NUMBER = {
  69: { driverId: 'drv-1', name: 'Yurii ZAKHARCHUK', country: 'UA' },
  67: { driverId: 'drv-6', name: 'Mykola YAREMA', country: 'UA' },
  88: { driverId: 'drv-17', name: 'Denys KOVALENKO', country: 'UA' },
  95: { driverId: 'drv-11', name: 'Alexsandr PISARENKO', country: 'UA' },
  5: { driverId: 'drv-23', name: 'MANSTEIN', country: 'UA' }
};

export function parseHeader(buf) {
  if (!buf || buf.length < HEADER_SIZE) return null;
  const packetFormat = buf.readUInt16LE(0);
  if (packetFormat !== 2023) return null;

  return {
    packetFormat,
    gameYear: buf.readUInt8(2),
    gameMajorVersion: buf.readUInt8(3),
    gameMinorVersion: buf.readUInt8(4),
    packetVersion: buf.readUInt8(5),
    packetId: buf.readUInt8(6),
    sessionUID: buf.readBigUInt64LE(7).toString(),
    sessionTime: buf.readFloatLE(15),
    frameIdentifier: buf.readUInt32LE(19),
    overallFrameIdentifier: buf.readUInt32LE(23),
    playerCarIndex: buf.readUInt8(27),
    secondaryPlayerCarIndex: buf.readUInt8(28)
  };
}

export function parseMotion(buf) {
  if (buf.length < 1349) return null;
  const cars = new Array(MAX_CARS);
  for (let i = 0; i < MAX_CARS; i++) {
    const o = HEADER_SIZE + i * 60;
    cars[i] = {
      x: buf.readFloatLE(o),
      y: buf.readFloatLE(o + 4),
      z: buf.readFloatLE(o + 8)
    };
  }
  return cars;
}

export function parseSession(buf) {
  if (buf.length < 644) return null;
  return {
    weather: buf.readUInt8(29),
    trackTemperature: buf.readInt8(30),
    airTemperature: buf.readInt8(31),
    totalLaps: buf.readUInt8(32),
    trackLength: buf.readUInt16LE(33),
    sessionType: buf.readUInt8(35),
    trackId: buf.readInt8(36),
    formula: buf.readUInt8(37),
    sessionTimeLeft: buf.readUInt16LE(38),
    sessionDuration: buf.readUInt16LE(40),
    pitSpeedLimit: buf.readUInt8(42),
    gamePaused: buf.readUInt8(43),
    isSpectating: buf.readUInt8(44),
    spectatorCarIndex: buf.readUInt8(45),
    safetyCarStatus: buf.readUInt8(153),
    networkGame: buf.readUInt8(154),
    numSafetyCarPeriods: buf.readUInt8(641),
    numVirtualSafetyCarPeriods: buf.readUInt8(642),
    numRedFlagPeriods: buf.readUInt8(643)
  };
}

export function parseLapData(buf) {
  if (buf.length < 1131) return null;
  const cars = new Array(MAX_CARS);
  for (let i = 0; i < MAX_CARS; i++) {
    const o = HEADER_SIZE + i * 50;
    const s1Ms = buf.readUInt8(o + 10) * 60000 + buf.readUInt16LE(o + 8);
    const s2Ms = buf.readUInt8(o + 13) * 60000 + buf.readUInt16LE(o + 11);
    cars[i] = {
      lastLapTimeMs: buf.readUInt32LE(o),
      currentLapTimeMs: buf.readUInt32LE(o + 4),
      s1Ms,
      s2Ms,
      deltaToCarInFrontMs: buf.readUInt16LE(o + 14),
      deltaToRaceLeaderMs: buf.readUInt16LE(o + 16),
      lapDistance: buf.readFloatLE(o + 18),
      totalDistance: buf.readFloatLE(o + 22),
      safetyCarDelta: buf.readFloatLE(o + 26),
      carPosition: buf.readUInt8(o + 30),
      currentLapNum: buf.readUInt8(o + 31),
      pitStatus: buf.readUInt8(o + 32),
      numPitStops: buf.readUInt8(o + 33),
      sector: buf.readUInt8(o + 34),
      currentLapInvalid: buf.readUInt8(o + 35),
      penalties: buf.readUInt8(o + 36),
      totalWarnings: buf.readUInt8(o + 37),
      cornerCuttingWarnings: buf.readUInt8(o + 38),
      gridPosition: buf.readUInt8(o + 41),
      driverStatus: buf.readUInt8(o + 42),
      resultStatus: buf.readUInt8(o + 43),
      pitLaneTimerActive: buf.readUInt8(o + 44),
      pitLaneTimeInLaneMs: buf.readUInt16LE(o + 45),
      pitStopTimerMs: buf.readUInt16LE(o + 47),
      pitStopShouldServePen: buf.readUInt8(o + 49)
    };
  }
  return cars;
}

export function parseEvent(buf) {
  if (buf.length < 33) return null;
  const code = buf.toString('ascii', 29, 33);
  const details = {};

  if (code === 'FTLP' && buf.length >= 38) {
    details.vehicleIdx = buf.readUInt8(33);
    details.lapTime = buf.readFloatLE(34);
  } else if ((code === 'RTMT' || code === 'RCWN' || code === 'SGSV' || code === 'DTSV' || code === 'DRSE' || code === 'DRSD') && buf.length >= 34) {
    details.vehicleIdx = buf.readUInt8(33);
  } else if (code === 'PENA' && buf.length >= 40) {
    details.penaltyType = buf.readUInt8(33);
    details.infringementType = buf.readUInt8(34);
    details.vehicleIdx = buf.readUInt8(35);
    details.otherVehicleIdx = buf.readUInt8(36);
    details.time = buf.readUInt8(37);
    details.lapNum = buf.readUInt8(38);
    details.placesGained = buf.readUInt8(39);
  } else if (code === 'OVTK' && buf.length >= 35) {
    details.overtakingVehicleIdx = buf.readUInt8(33);
    details.beingOvertakenVehicleIdx = buf.readUInt8(34);
  } else if (code === 'SPTP' && buf.length >= 38) {
    details.vehicleIdx = buf.readUInt8(33);
    details.speed = buf.readFloatLE(34);
  }

  return { code, details };
}

export function parseParticipants(buf) {
  if (buf.length < 1306) return null;
  const numActiveCars = buf.readUInt8(29);
  const participants = new Array(MAX_CARS);
  for (let i = 0; i < MAX_CARS; i++) {
    const o = 30 + i * 58;
    const rawName = buf.subarray(o + 7, o + 55);
    const nullIdx = rawName.indexOf(0);
    const name = rawName.subarray(0, nullIdx === -1 ? 48 : nullIdx).toString('utf8').trim();
    participants[i] = {
      aiControlled: buf.readUInt8(o),
      driverId: buf.readUInt8(o + 1),
      networkId: buf.readUInt8(o + 2),
      teamId: buf.readUInt8(o + 3),
      myTeam: buf.readUInt8(o + 4),
      raceNumber: buf.readUInt8(o + 5),
      nationality: buf.readUInt8(o + 6),
      name,
      yourTelemetry: buf.readUInt8(o + 55),
      showOnlineNames: buf.readUInt8(o + 56),
      platform: buf.readUInt8(o + 57)
    };
  }
  return { numActiveCars, participants };
}

export function parseCarTelemetry(buf) {
  if (buf.length < 1352) return null;
  const cars = new Array(MAX_CARS);
  for (let i = 0; i < MAX_CARS; i++) {
    const o = HEADER_SIZE + i * 60;
    cars[i] = {
      speed: buf.readUInt16LE(o),
      throttle: buf.readFloatLE(o + 2),
      steer: buf.readFloatLE(o + 6),
      brake: buf.readFloatLE(o + 10),
      gear: buf.readInt8(o + 15),
      engineRPM: buf.readUInt16LE(o + 16),
      drs: buf.readUInt8(o + 18)
    };
  }
  return cars;
}

export function parseCarStatus(buf) {
  if (buf.length < 1239) return null;
  const cars = new Array(MAX_CARS);
  for (let i = 0; i < MAX_CARS; i++) {
    const o = HEADER_SIZE + i * 55;
    const ersStoreEnergy = buf.readFloatLE(o + 37);
    cars[i] = {
      fuelInTank: buf.readFloatLE(o + 5),
      fuelRemainingLaps: buf.readFloatLE(o + 13),
      drsAllowed: buf.readUInt8(o + 22),
      actualTyreCompound: buf.readUInt8(o + 25),
      visualTyreCompound: buf.readUInt8(o + 26),
      tyresAgeLaps: buf.readUInt8(o + 27),
      vehicleFiaFlags: buf.readInt8(o + 28),
      ersPercent: Math.max(0, Math.min(100, Math.round(ersStoreEnergy / 40000))),
      ersDeployMode: buf.readUInt8(o + 41)
    };
  }
  return cars;
}

export function parseFinalClassification(buf) {
  if (buf.length < 1020) return null;
  const numCars = buf.readUInt8(29);
  const rows = new Array(MAX_CARS);
  for (let i = 0; i < MAX_CARS; i++) {
    const o = 30 + i * 45;
    const numTyreStints = buf.readUInt8(o + 20);
    const tyreStintsVisual = [];
    const tyreStintsEndLaps = [];
    for (let s = 0; s < Math.min(8, numTyreStints); s++) {
      tyreStintsVisual.push(buf.readUInt8(o + 29 + s));
      tyreStintsEndLaps.push(buf.readUInt8(o + 37 + s));
    }
    rows[i] = {
      carIdx: i,
      position: buf.readUInt8(o),
      numLaps: buf.readUInt8(o + 1),
      gridPosition: buf.readUInt8(o + 2),
      points: buf.readUInt8(o + 3),
      numPitStops: buf.readUInt8(o + 4),
      resultStatus: buf.readUInt8(o + 5),
      bestLapTimeMs: buf.readUInt32LE(o + 6),
      totalRaceTimeSec: buf.readDoubleLE(o + 10),
      penaltiesTime: buf.readUInt8(o + 18),
      numPenalties: buf.readUInt8(o + 19),
      tyreStintsVisual,
      tyreStintsEndLaps
    };
  }
  return { numCars, rows };
}

export function parseCarDamage(buf) {
  if (buf.length < 953) return null;
  const cars = new Array(MAX_CARS);
  for (let i = 0; i < MAX_CARS; i++) {
    const o = HEADER_SIZE + i * 42;
    const w0 = buf.readFloatLE(o);
    const w1 = buf.readFloatLE(o + 4);
    const w2 = buf.readFloatLE(o + 8);
    const w3 = buf.readFloatLE(o + 12);
    const fl = buf.readUInt8(o + 24);
    const fr = buf.readUInt8(o + 25);
    cars[i] = {
      tyresWear: [w0, w1, w2, w3],
      maxTyreWear: Math.round(Math.max(w0, w1, w2, w3)),
      frontLeftWingDamage: fl,
      frontRightWingDamage: fr,
      maxWingDamage: Math.max(fl, fr),
      rearWingDamage: buf.readUInt8(o + 26),
      floorDamage: buf.readUInt8(o + 27),
      diffuserDamage: buf.readUInt8(o + 28),
      sidepodDamage: buf.readUInt8(o + 29),
      drsFault: buf.readUInt8(o + 30),
      ersFault: buf.readUInt8(o + 31)
    };
  }
  return cars;
}

export function parseSessionHistory(buf) {
  if (buf.length < 1460) return null;
  const carIdx = buf.readUInt8(29);
  const numLaps = Math.min(100, buf.readUInt8(30));
  const numTyreStints = Math.min(8, buf.readUInt8(31));
  const bestLapTimeLapNum = buf.readUInt8(32);

  const laps = [];
  for (let i = 0; i < numLaps; i++) {
    const o = 36 + i * 14;
    const lapMs = buf.readUInt32LE(o);
    const s1Ms = buf.readUInt8(o + 6) * 60000 + buf.readUInt16LE(o + 4);
    const s2Ms = buf.readUInt8(o + 9) * 60000 + buf.readUInt16LE(o + 7);
    const s3Ms = buf.readUInt8(o + 12) * 60000 + buf.readUInt16LE(o + 10);
    const validFlags = buf.readUInt8(o + 13);
    if (lapMs > 0 || i < numLaps - 1) {
      laps.push({
        lap: i + 1,
        lapMs,
        s1Ms,
        s2Ms,
        s3Ms,
        valid: (validFlags & 0x01) === 0x01
      });
    }
  }

  const tyreStints = [];
  for (let s = 0; s < numTyreStints; s++) {
    const o = 1436 + s * 3;
    tyreStints.push({
      endLap: buf.readUInt8(o),
      actual: buf.readUInt8(o + 1),
      visual: buf.readUInt8(o + 2)
    });
  }

  return {
    carIdx,
    numLaps,
    bestLapTimeLapNum,
    laps,
    tyreStints
  };
}
