import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Activity,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Upload,
  Radio,
  AlertTriangle,
  ShieldCheck,
  Copy,
  Check,
  TrendingUp,
  Timer,
  Brain,
  Gauge,
  Wrench,
  Flag
} from 'lucide-react';
import {
  COMPOUND_META,
  COMPOUND_BY_CODE,
  WEATHER_LABELS,
  SC_LABELS,
  formatLapMs,
  formatGapMs,
  formatSessionTime,
  interpolateFrames,
  computeRaceInsights,
  buildRaceProtocolExport
} from '../utils/telemetryAnalytics';

function TrackMap2D({ trackOutline = [], drivers = [], selectedCarIdx, onSelectCar }) {
  const bounds = useMemo(() => {
    const pts = [...trackOutline, ...drivers.filter((d) => d.x || d.z).map((d) => [d.x, d.z])];
    if (pts.length === 0) return null;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const [x, z] of pts) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    const pad = Math.max(40, Math.max(maxX - minX, maxZ - minZ) * 0.12);
    return {
      minX: minX - pad,
      minZ: minZ - pad,
      width: Math.max(100, maxX - minX + pad * 2),
      height: Math.max(100, maxZ - minZ + pad * 2)
    };
  }, [trackOutline, drivers]);

  if (!bounds) {
    return (
      <div style={{ padding: '42px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        Координаты трассы появятся после начала движения машин на первом круге
      </div>
    );
  }

  const strokeW = Math.max(bounds.width, bounds.height) * 0.014;
  const dotR = Math.max(bounds.width, bounds.height) * 0.022;
  const pathPoints = trackOutline.map(([x, z]) => `${x},${z}`).join(' ');

  return (
    <svg
      viewBox={`${bounds.minX} ${bounds.minZ} ${bounds.width} ${bounds.height}`}
      style={{ width: '100%', height: '270px', display: 'block', background: 'rgba(6, 8, 14, 0.75)', borderRadius: '10px' }}
    >
      {trackOutline.length > 2 && (
        <>
          <polygon
            points={pathPoints}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={strokeW * 2.1}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <polygon
            points={pathPoints}
            fill="none"
            stroke="#475569"
            strokeWidth={strokeW}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </>
      )}

      {drivers
        .slice()
        .reverse()
        .map((d) => {
          const isHuman = !d.isAi;
          const isSelected = selectedCarIdx === d.carIdx;
          const r = isSelected ? dotR * 1.45 : isHuman ? dotR * 1.2 : dotR * 0.85;
          return (
            <g
              key={d.carIdx}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectCar(isSelected ? null : d.carIdx)}
            >
              {(isHuman || isSelected) && (
                <circle
                  cx={d.x}
                  cy={d.z}
                  r={r * 1.5}
                  fill="none"
                  stroke={isSelected ? '#FFFFFF' : d.teamColor || '#38BDF8'}
                  strokeWidth={strokeW * 0.45}
                  opacity={0.85}
                />
              )}
              <circle
                cx={d.x}
                cy={d.z}
                r={r}
                fill={d.teamColor || '#94A3B8'}
                stroke="#0B0D12"
                strokeWidth={strokeW * 0.35}
              />
              {(isHuman || isSelected || d.position <= 3) && (
                <text
                  x={d.x}
                  y={d.z - r * 1.45}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize={dotR * 1.65}
                  fontWeight="800"
                  style={{ paintOrder: 'stroke', stroke: '#0B0D12', strokeWidth: strokeW * 0.7 }}
                >
                  #{d.raceNumber || d.position}
                </text>
              )}
            </g>
          );
        })}
    </svg>
  );
}

function LapPositionChart({ insights, selectedCarIdx }) {
  if (!insights || !insights.driverSummaries.length || insights.maxLap < 1) {
    return <div style={{ padding: '24px', color: 'var(--text-muted)' }}>Недостаточно данных по кругам</div>;
  }

  const width = 760;
  const height = 300;
  const padL = 38;
  const padR = 135;
  const padT = 18;
  const padB = 28;
  const maxLap = Math.max(2, insights.maxLap);
  const maxPos = Math.max(10, insights.driverSummaries.length);

  const xOf = (lap) => padL + ((lap - 1) / Math.max(1, maxLap - 1)) * (width - padL - padR);
  const yOf = (pos) => padT + ((pos - 1) / Math.max(1, maxPos - 1)) * (height - padT - padB);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {[1, 5, 10, 15, 20].filter((p) => p <= maxPos).map((pos) => (
        <g key={pos}>
          <line x1={padL} y1={yOf(pos)} x2={width - padR} y2={yOf(pos)} stroke="rgba(255,255,255,0.07)" />
          <text x={padL - 8} y={yOf(pos) + 4} textAnchor="end" fill="#64748B" fontSize="11">
            P{pos}
          </text>
        </g>
      ))}

      {Array.from({ length: maxLap }, (_, i) => i + 1)
        .filter((l) => l === 1 || l === maxLap || l % Math.max(1, Math.ceil(maxLap / 8)) === 0)
        .map((lap) => (
          <text key={lap} x={xOf(lap)} y={height - 6} textAnchor="middle" fill="#64748B" fontSize="11">
            L{lap}
          </text>
        ))}

      {insights.driverSummaries.map((d) => {
        const isHuman = !d.isAi;
        const isSelected = selectedCarIdx === d.carIdx;
        const pts = [];
        for (let lap = 1; lap <= maxLap; lap++) {
          const p = lap === 1 ? d.startPos : d.lapPositions.get(lap);
          if (p) pts.push(`${xOf(lap).toFixed(1)},${yOf(p).toFixed(1)}`);
        }
        if (pts.length === 0) return null;
        const lastCoord = pts[pts.length - 1].split(',');
        return (
          <g key={d.carIdx} opacity={isHuman || isSelected ? 1 : 0.25}>
            <polyline
              fill="none"
              stroke={d.teamColor || '#94A3B8'}
              strokeWidth={isSelected ? 3.5 : isHuman ? 2.4 : 1.2}
              points={pts.join(' ')}
            />
            {(isHuman || isSelected) && (
              <text
                x={Number(lastCoord[0]) + 6}
                y={Number(lastCoord[1]) + 4}
                fill={d.teamColor || '#FFF'}
                fontSize="11"
                fontWeight="700"
              >
                P{d.finishPos} #{d.raceNumber} {d.name.split(' ')[0]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function GapEvolutionChart({ insights }) {
  const humans = (insights?.humanDrivers?.length ? insights.humanDrivers : insights?.driverSummaries?.slice(0, 6)) || [];
  if (!insights || humans.length === 0) return null;

  const width = 760;
  const height = 240;
  const padL = 48;
  const padR = 135;
  const padT = 16;
  const padB = 26;
  const maxLap = Math.max(2, insights.maxLap);

  let maxGapSec = 10;
  for (const d of humans) {
    for (const ms of d.lapGaps.values()) {
      const s = ms / 1000;
      if (s > maxGapSec && s < 300) maxGapSec = s;
    }
  }
  maxGapSec = Math.ceil(maxGapSec / 5) * 5;

  const xOf = (lap) => padL + ((lap - 1) / Math.max(1, maxLap - 1)) * (width - padL - padR);
  const yOf = (sec) => padT + (Math.min(sec, maxGapSec) / maxGapSec) * (height - padT - padB);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {[0, 0.25, 0.5, 0.75, 1].map((f) => {
        const sec = Math.round(maxGapSec * f);
        return (
          <g key={f}>
            <line x1={padL} y1={yOf(sec)} x2={width - padR} y2={yOf(sec)} stroke="rgba(255,255,255,0.07)" />
            <text x={padL - 8} y={yOf(sec) + 4} textAnchor="end" fill="#64748B" fontSize="11">
              +{sec}s
            </text>
          </g>
        );
      })}

      {humans.map((d) => {
        const pts = [];
        let lastSec = 0;
        for (let lap = 1; lap <= maxLap; lap++) {
          const ms = d.lapGaps.get(lap);
          if (ms !== undefined) {
            lastSec = ms / 1000;
            pts.push(`${xOf(lap).toFixed(1)},${yOf(lastSec).toFixed(1)}`);
          }
        }
        if (!pts.length) return null;
        const lastCoord = pts[pts.length - 1].split(',');
        return (
          <g key={d.carIdx}>
            <polyline fill="none" stroke={d.teamColor || '#38BDF8'} strokeWidth={2.4} points={pts.join(' ')} />
            <text x={Number(lastCoord[0]) + 6} y={Number(lastCoord[1]) + 4} fill={d.teamColor || '#FFF'} fontSize="11" fontWeight="700">
              {d.name.split(' ')[0]} (+{lastSec.toFixed(1)}s)
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function TelemetryLiveReplayView({ embedded = false, race = null }) {
  const [liveStatus, setLiveStatus] = useState({ active: false, data: null });
  const [sessionsIndex, setSessionsIndex] = useState([]);
  const [selectedSessionId, setSelectedSessionId] = useState('');
  const [loadedArchive, setLoadedArchive] = useState(null);
  const [mode, setMode] = useState('auto'); // 'auto' | 'live' | 'replay'
  const [subTab, setSubTab] = useState('timeline'); // 'timeline' | 'strategy' | 'insights'
  const [frameIndex, setFrameIndex] = useState(0);
  const [subProgress, setSubProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(4);
  const [selectedCarIdx, setSelectedCarIdx] = useState(null);
  const [eventFilter, setEventFilter] = useState('ALL');
  const [loadingArchive, setLoadingArchive] = useState(false);
  const [copiedProtocol, setCopiedProtocol] = useState(false);
  const fileInputRef = useRef(null);
  const localLoadedIdRef = useRef(null);

  // Poll live endpoint
  useEffect(() => {
    let cancelled = false;
    let timerId = null;

    async function pollLive() {
      try {
        const res = await fetch('/api/telemetry/live', { cache: 'no-store' });
        if (!res.ok) return;
        const json = await res.json();
        if (!cancelled) {
          setLiveStatus({ active: Boolean(json.active), data: json.data || null });
        }
        timerId = setTimeout(pollLive, json.active ? 1400 : 10000);
      } catch {
        if (!cancelled) timerId = setTimeout(pollLive, 12000);
      }
    }

    pollLive();
    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  // Load archive list
  useEffect(() => {
    let cancelled = false;
    const raceTitle = race?.title?.toLowerCase() || '';
    fetch('/api/telemetry/sessions')
      .then((r) => (r.ok ? r.json() : { sessions: [] }))
      .then((json) => {
        if (cancelled) return;
        const list = json.sessions || [];
        setSessionsIndex(list);
        if (list.length > 0) {
          setSelectedSessionId((prev) => {
            if (prev) return prev;
            const matched = raceTitle
              ? list.find((s) => (s.trackName || '').toLowerCase().includes(raceTitle.split(' ')[0]))
              : null;
            return (matched || list[0]).id;
          });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [race?.id, race?.title]);

  // Fetch selected archive JSON
  useEffect(() => {
    if (!selectedSessionId) return;
    if (localLoadedIdRef.current === selectedSessionId) return;
    let cancelled = false;
    setLoadingArchive(true);
    fetch(`/api/telemetry/sessions?id=${encodeURIComponent(selectedSessionId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        setLoadedArchive(data);
        setFrameIndex(0);
        setSubProgress(0);
        setIsPlaying(false);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoadingArchive(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedSessionId]);

  const effectiveMode = mode === 'auto' ? (liveStatus.active ? 'live' : 'replay') : mode;
  const activeArchive = effectiveMode === 'replay' ? loadedArchive : null;
  const totalFrames = activeArchive?.frames?.length || 0;

  // Replay playback loop with sub-frame interpolation
  useEffect(() => {
    if (effectiveMode !== 'replay' || !isPlaying || totalFrames < 2) return;
    let rafId = null;
    let lastTs = performance.now();

    const tick = (now) => {
      const dtSec = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      const advance = dtSec * playbackSpeed;

      setSubProgress((prevSub) => {
        const nextTotal = prevSub + advance;
        const stepFrames = Math.floor(nextTotal);
        if (stepFrames >= 1) {
          setFrameIndex((prevIdx) => {
            const target = prevIdx + stepFrames;
            if (target >= totalFrames - 1) {
              setIsPlaying(false);
              return totalFrames - 1;
            }
            return target;
          });
          return nextTotal - stepFrames;
        }
        return nextTotal;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [effectiveMode, isPlaying, playbackSpeed, totalFrames]);

  const activeDrivers = useMemo(() => {
    if (effectiveMode === 'live' && liveStatus.data?.drivers) {
      return liveStatus.data.drivers;
    }
    if (activeArchive?.frames?.length) {
      const fA = activeArchive.frames[Math.min(frameIndex, totalFrames - 1)];
      const fB = activeArchive.frames[Math.min(frameIndex + 1, totalFrames - 1)];
      return interpolateFrames(fA, fB, isPlaying ? subProgress : 0, activeArchive.participants);
    }
    return [];
  }, [effectiveMode, liveStatus.data, activeArchive, frameIndex, subProgress, isPlaying, totalFrames]);

  const currentFrameMeta = useMemo(() => {
    if (effectiveMode === 'live' && liveStatus.data?.session) {
      return liveStatus.data.session;
    }
    if (activeArchive) {
      const fr = activeArchive.frames?.[Math.min(frameIndex, totalFrames - 1)];
      return {
        trackName: activeArchive.meta?.trackName || 'Unknown Track',
        sessionType: activeArchive.meta?.sessionType ?? 10,
        sessionTypeName: activeArchive.meta?.sessionTypeName || 'Race',
        totalLaps: activeArchive.meta?.totalLaps || 0,
        currentLap: fr?.l || 1,
        weather: fr?.w ?? activeArchive.meta?.weather ?? 0,
        trackTemp: activeArchive.meta?.trackTemp ?? 0,
        airTemp: activeArchive.meta?.airTemp ?? 0,
        safetyCarStatus: fr?.sc ?? 0,
        sessionTime: fr?.t ?? 0
      };
    }
    return null;
  }, [effectiveMode, liveStatus.data, activeArchive, frameIndex, totalFrames]);

  const isQualiOrPractice = useMemo(() => {
    const st = currentFrameMeta?.sessionType;
    if (typeof st === 'number') return (st >= 1 && st <= 9) || st === 13;
    return /qualifying|practice|time trial/i.test(currentFrameMeta?.sessionTypeName || '');
  }, [currentFrameMeta]);

  const displayedDrivers = useMemo(() => {
    if (!isQualiOrPractice || activeDrivers.length === 0) return activeDrivers;
    const bestByCar = new Map();
    const hist = activeArchive?.lapHistory || {};
    for (const [carKey, h] of Object.entries(hist)) {
      const validLaps = (h?.laps || []).filter((l) => l.lapMs > 0 && l.valid !== false).map((l) => l.lapMs);
      if (validLaps.length > 0) bestByCar.set(Number(carKey), Math.min(...validLaps));
    }
    const leaderBest = bestByCar.get(activeDrivers[0].carIdx) || activeDrivers[0].bestLapMs || activeDrivers[0].lastLapMs || 0;
    let prevBest = 0;
    return activeDrivers.map((d, idx) => {
      const lapMs = bestByCar.get(d.carIdx) || d.bestLapMs || d.lastLapMs || 0;
      const deltaLeaderMs = idx === 0 || lapMs <= 0 || leaderBest <= 0 ? 0 : Math.max(0, lapMs - leaderBest);
      const deltaFrontMs = idx === 0 || lapMs <= 0 || prevBest <= 0 ? 0 : Math.max(0, lapMs - prevBest);
      if (lapMs > 0) prevBest = lapMs;
      return { ...d, lastLapMs: lapMs, deltaLeaderMs, deltaFrontMs };
    });
  }, [activeDrivers, isQualiOrPractice, activeArchive]);

  const activeEvents = useMemo(() => {
    const raw = effectiveMode === 'live' ? liveStatus.data?.events || [] : activeArchive?.events || [];
    const cleaned = isQualiOrPractice ? raw.filter((e) => e.type !== 'OVERTAKE') : raw;
    const filtered = eventFilter === 'ALL' ? cleaned : cleaned.filter((e) => e.type === eventFilter);
    return [...filtered].reverse();
  }, [effectiveMode, liveStatus.data, activeArchive, eventFilter, isQualiOrPractice]);

  const trackOutline = useMemo(() => {
    if (effectiveMode === 'live') return liveStatus.data?.trackOutline || [];
    return activeArchive?.trackOutline || [];
  }, [effectiveMode, liveStatus.data, activeArchive]);

  const insights = useMemo(() => {
    if (effectiveMode === 'replay' && activeArchive) {
      return computeRaceInsights(activeArchive);
    }
    if (effectiveMode === 'live' && liveStatus.data) {
      return computeRaceInsights({
        meta: liveStatus.data.session,
        participants: liveStatus.data.drivers,
        frames: [],
        events: liveStatus.data.events || []
      });
    }
    return null;
  }, [effectiveMode, activeArchive, liveStatus.data]);

  const handleLocalUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed?.frames) throw new Error('Invalid telemetry JSON');
      const localId = parsed.id || file.name;
      localLoadedIdRef.current = localId;
      setLoadedArchive(parsed);
      setSelectedSessionId(localId);
      setMode('replay');
      setFrameIndex(0);
      setSubProgress(0);
      setIsPlaying(false);
    } catch {
      alert('Не удалось прочитать файл телеметрии (.json)');
    }
  };

  const jumpToTimestamp = (tSec) => {
    if (!activeArchive?.frames?.length) return;
    let bestIdx = 0;
    let bestDiff = Infinity;
    for (let i = 0; i < activeArchive.frames.length; i++) {
      const diff = Math.abs(activeArchive.frames[i].t - tSec);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    setIsPlaying(false);
    setFrameIndex(bestIdx);
    setSubProgress(0);
  };

  const jumpToLap = (lapNum) => {
    if (!activeArchive?.frames?.length) return;
    const idx = activeArchive.frames.findIndex((f) => f.l >= lapNum);
    if (idx !== -1) {
      setIsPlaying(false);
      setFrameIndex(idx);
      setSubProgress(0);
    }
  };

  const handleCopyProtocol = () => {
    if (!activeArchive) return;
    const protocol = buildRaceProtocolExport(activeArchive);
    navigator.clipboard.writeText(JSON.stringify(protocol, null, 2));
    setCopiedProtocol(true);
    setTimeout(() => setCopiedProtocol(false), 2500);
  };

  const scBadge = SC_LABELS[currentFrameMeta?.safetyCarStatus ?? 0] || SC_LABELS[0];
  const hasAnyData = activeDrivers.length > 0 || Boolean(activeArchive);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Top Control & Session Selector Bar */}
      <div
        className="card"
        style={{
          padding: '16px 20px',
          background: 'linear-gradient(135deg, #141824 0%, #0E111A 100%)',
          border: liveStatus.active ? '1px solid rgba(225, 6, 0, 0.55)' : '1px solid var(--border-color)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setMode(effectiveMode === 'live' ? 'replay' : 'live')}
            style={{
              background: liveStatus.active ? 'rgba(225, 6, 0, 0.2)' : 'rgba(100, 116, 139, 0.16)',
              border: liveStatus.active ? '1px solid #E10600' : '1px solid rgba(255,255,255,0.14)',
              color: liveStatus.active ? '#FF6B6B' : '#94A3B8',
              fontWeight: '800',
              padding: '7px 12px',
              display: 'flex',
              alignItems: 'center',
              gap: '7px'
            }}
          >
            <Radio size={14} />
            {liveStatus.active ? 'LIVE • ГОНКА В ЭФИРЕ' : 'LIVE ОФФЛАЙН'}
          </button>

          {sessionsIndex.length > 0 && (
            <select
              value={selectedSessionId}
              onChange={(e) => {
                setSelectedSessionId(e.target.value);
                setMode('replay');
              }}
              style={{
                background: '#0B0E17',
                color: '#F8FAFC',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '7px 12px',
                fontSize: '0.84rem',
                fontWeight: '600',
                maxWidth: '340px'
              }}
            >
              {sessionsIndex.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.trackName} • {s.sessionTypeName} ({new Date(s.recordedAt).toLocaleDateString('ru-RU')}) — {s.winnerName}
                </option>
              ))}
            </select>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleLocalUpload}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => fileInputRef.current?.click()}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Upload size={14} /> Загрузить .json
          </button>
        </div>

        {/* Sub-tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${subTab === 'timeline' ? 'btn-primary' : ''}`}
            onClick={() => setSubTab('timeline')}
          >
            <Timer size={14} /> Тайминг и Таймлайн
          </button>
          <button
            type="button"
            className={`btn btn-sm ${subTab === 'strategy' ? 'btn-primary' : ''}`}
            onClick={() => setSubTab('strategy')}
          >
            <TrendingUp size={14} /> Стратегия и Графики
          </button>
          <button
            type="button"
            className={`btn btn-sm ${subTab === 'insights' ? 'btn-primary' : ''}`}
            onClick={() => setSubTab('insights')}
          >
            <Brain size={14} /> Выводы и Разбор
          </button>
        </div>
      </div>

      {!hasAnyData && !loadingArchive ? (
        <div className="card" style={{ padding: '36px 28px', textAlign: 'center', background: '#111521' }}>
          <Activity size={40} style={{ color: 'var(--f1-red)', margin: '0 auto 14px auto' }} />
          <h3 style={{ fontSize: '1.35rem', fontWeight: '900', marginBottom: '8px' }}>
            Телеметрия F1 23 готова к приёму гонки
          </h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto 20px auto', fontSize: '0.92rem' }}>
            Локальный сборщик автоматически включается при запуске <code>F1_23.exe</code> и транслирует живую таблицу сюда, а после финиша сохраняет полный перематываемый повтор в Vercel Blob.
          </p>
          <div
            style={{
              maxWidth: '520px',
              margin: '0 auto',
              textAlign: 'left',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '16px 20px',
              fontSize: '0.86rem',
              lineHeight: 1.7
            }}
          >
            <div style={{ fontWeight: '800', color: '#FFF', marginBottom: '6px' }}>Настройки в F1 23 (Settings → Telemetry Settings):</div>
            <div>1. <strong>UDP Telemetry:</strong> On</div>
            <div>2. <strong>UDP IP Address:</strong> 127.0.0.1 • <strong>Port:</strong> 20777</div>
            <div>3. <strong>UDP Format:</strong> 2023 • <strong>Send Rate:</strong> 20Hz или 60Hz</div>
            <div>4. <strong>Your Telemetry:</strong> <span style={{ color: '#22C55E', fontWeight: '700' }}>Public</span> (нужно включить каждому игроку для износа шин и крыльев)</div>
          </div>
        </div>
      ) : loadingArchive ? (
        <div className="card" style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
          Загрузка телеметрии гонки из Vercel Blob...
        </div>
      ) : (
        <>
          {/* Session HUD Strip */}
          {currentFrameMeta && (
            <div
              className="card"
              style={{
                padding: '12px 18px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                background: '#121622'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: '900', fontSize: '1.05rem', color: '#FFF' }}>
                  <Flag size={15} style={{ display: 'inline', marginRight: '6px', color: 'var(--f1-red)' }} />
                  {currentFrameMeta.trackName}
                </span>
                <span style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: '700' }}>
                  {currentFrameMeta.sessionTypeName}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: '#F8FAFC', background: 'rgba(255,255,255,0.06)', padding: '3px 10px', borderRadius: '6px' }}>
                  КРУГ {currentFrameMeta.currentLap} / {currentFrameMeta.totalLaps || '?'}
                </span>
                <span style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>
                  {WEATHER_LABELS[currentFrameMeta.weather] || 'Ясно'} • Трасса {currentFrameMeta.trackTemp}°C / Воздух {currentFrameMeta.airTemp}°C
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: '900',
                    color: scBadge.color,
                    background: scBadge.bg,
                    border: `1px solid ${scBadge.color}`,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    letterSpacing: '0.5px'
                  }}
                >
                  {scBadge.text}
                </span>
                <span style={{ fontFamily: 'monospace', fontSize: '0.88rem', fontWeight: '800', color: '#E2E8F0' }}>
                  {formatSessionTime(currentFrameMeta.sessionTime)}
                </span>
              </div>
            </div>
          )}

          {/* Scrubber Timeline Controls (Replay Mode) */}
          {effectiveMode === 'replay' && totalFrames > 1 && (
            <div className="card" style={{ padding: '14px 18px', background: '#12151F' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => {
                    if (frameIndex >= totalFrames - 1) setFrameIndex(0);
                    setIsPlaying((p) => !p);
                  }}
                  style={{ minWidth: '96px' }}
                >
                  {isPlaying ? <><Pause size={14} /> Пауза</> : <><Play size={14} /> Старт</>}
                </button>

                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIndex((i) => Math.max(0, i - 10));
                  }}
                >
                  <SkipBack size={14} /> -10с
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setIsPlaying(false);
                    setFrameIndex((i) => Math.min(totalFrames - 1, i + 10));
                  }}
                >
                  +10с <SkipForward size={14} />
                </button>

                <div style={{ display: 'flex', gap: '4px' }}>
                  {[1, 2, 4, 10, 20].map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      className={`btn btn-sm ${playbackSpeed === spd ? 'btn-primary' : ''}`}
                      onClick={() => setPlaybackSpeed(spd)}
                      style={{ padding: '4px 9px', fontSize: '0.75rem' }}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>

                {insights?.maxLap > 1 && (
                  <select
                    value={currentFrameMeta?.currentLap || 1}
                    onChange={(e) => jumpToLap(Number(e.target.value))}
                    style={{
                      background: '#0B0D12',
                      color: '#E2E8F0',
                      border: '1px solid var(--border-color)',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      fontSize: '0.78rem',
                      marginLeft: 'auto'
                    }}
                  >
                    {Array.from({ length: insights.maxLap }, (_, i) => i + 1).map((lap) => (
                      <option key={lap} value={lap}>
                        Перейти на круг {lap}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Scrubber slider with event markers */}
              <div style={{ position: 'relative', paddingTop: '8px', paddingBottom: '4px' }}>
                <div style={{ position: 'relative', height: '8px', marginBottom: '2px' }}>
                  {(activeArchive?.events || []).map((ev) => {
                    const maxT = activeArchive.frames[totalFrames - 1]?.t || 1;
                    const pct = Math.max(0, Math.min(100, (ev.t / maxT) * 100));
                    const color =
                      ev.type === 'SC' ? '#FACC15' :
                      ev.type === 'PIT' ? '#38BDF8' :
                      ev.type === 'DAMAGE' || ev.type === 'DNF' ? '#EF4444' :
                      ev.type === 'PENALTY' ? '#F97316' :
                      ev.type === 'FL' ? '#A855F7' : '#64748B';
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        title={`L${ev.lap} • ${ev.label}`}
                        onClick={() => jumpToTimestamp(ev.t)}
                        style={{
                          position: 'absolute',
                          left: `${pct}%`,
                          top: 0,
                          width: '6px',
                          height: '8px',
                          transform: 'translateX(-50%)',
                          background: color,
                          border: 'none',
                          borderRadius: '2px',
                          cursor: 'pointer'
                        }}
                      />
                    );
                  })}
                </div>
                <input
                  type="range"
                  min={0}
                  max={totalFrames - 1}
                  value={frameIndex}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setSubProgress(0);
                    setFrameIndex(Number(e.target.value));
                  }}
                  style={{ width: '100%', accentColor: '#E10600', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                  <span>Кадр {frameIndex + 1} / {totalFrames}</span>
                  <span>{formatSessionTime(currentFrameMeta?.sessionTime || 0)}</span>
                </div>
              </div>
            </div>
          )}

          {/* SUBTAB 1: TIMING + 2D MAP + RACE CONTROL */}
          {subTab === 'timeline' && (
            <div style={{ display: 'grid', gridTemplateColumns: embedded ? '1fr' : 'minmax(0, 1.75fr) minmax(300px, 1fr)', gap: '18px', alignItems: 'start' }}>
              {/* Live/Replay Timing Tower */}
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-color)', background: '#12151F', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '800', fontSize: '0.92rem' }}>
                    ТАБЛИЦА ГОНКИ ({activeDrivers.length} МАШИН)
                  </span>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    Клик по пилоту подсветит его на карте
                  </span>
                </div>
                <div className="f1-table-wrapper">
                  <table className="f1-table" style={{ fontSize: '0.82rem' }}>
                    <thead>
                      <tr>
                        <th style={{ width: '44px', textAlign: 'center' }}>ПОЗ</th>
                        <th>ПИЛОТ</th>
                        <th style={{ textAlign: 'right' }}>ИНТ</th>
                        <th style={{ textAlign: 'right' }}>ЛИДЕР</th>
                        <th style={{ textAlign: 'center' }}>{isQualiOrPractice ? 'ЛУЧШИЙ КРУГ' : 'ПОСЛ. КРУГ'}</th>
                        <th style={{ textAlign: 'center' }}>ШИНЫ</th>
                        <th style={{ textAlign: 'center' }}>ПИТ</th>
                        <th style={{ textAlign: 'center' }}>ШТРАФ</th>
                        <th style={{ textAlign: 'center' }}>ERS</th>
                        <th style={{ textAlign: 'center' }}>КРЫЛО</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayedDrivers.map((d) => {
                        const isHuman = !d.isAi;
                        const isSelected = selectedCarIdx === d.carIdx;
                        const tyreMeta = COMPOUND_BY_CODE[d.tyre] || COMPOUND_META[17];
                        return (
                          <tr
                            key={d.carIdx}
                            onClick={() => setSelectedCarIdx(isSelected ? null : d.carIdx)}
                            className={isHuman ? 'real-player-row' : ''}
                            style={{
                              cursor: 'pointer',
                              outline: isSelected ? '1px solid #38BDF8' : 'none',
                              opacity: d.resultStatus >= 4 ? 0.55 : 1
                            }}
                          >
                            <td style={{ textAlign: 'center', fontWeight: '900' }}>{d.position}</td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ width: '4px', height: '20px', borderRadius: '2px', background: d.teamColor || '#64748B', flexShrink: 0 }} />
                                <span style={{ fontWeight: isHuman ? '800' : '600', color: isHuman ? '#FFF' : '#CBD5E1' }}>
                                  {d.name}
                                </span>
                                <span style={{ fontSize: '0.7rem', color: d.teamColor || '#94A3B8', fontWeight: '800' }}>
                                  #{d.raceNumber}
                                </span>
                                {isHuman && <span className="player-badge">Player</span>}
                                {d.pitStatus > 0 && (
                                  <span style={{ fontSize: '0.65rem', fontWeight: '900', background: '#0284C7', color: '#FFF', padding: '1px 5px', borderRadius: '4px' }}>
                                    PIT
                                  </span>
                                )}
                                {d.resultStatus >= 4 && (
                                  <span style={{ fontSize: '0.65rem', fontWeight: '900', background: '#991B1B', color: '#FFF', padding: '1px 5px', borderRadius: '4px' }}>
                                    OUT
                                  </span>
                                )}
                              </div>
                            </td>
                            <td style={{ textAlign: 'right', fontFamily: 'monospace', color: '#CBD5E1' }}>
                              {d.position === 1 ? '—' : formatGapMs(d.deltaFrontMs, false)}
                            </td>
                            <td style={{ textAlign: 'right', fontFamily: 'monospace', fontWeight: '700' }}>
                              {formatGapMs(d.deltaLeaderMs, d.position === 1)}
                            </td>
                            <td style={{ textAlign: 'center', fontFamily: 'monospace' }}>{formatLapMs(d.lastLapMs)}</td>
                            <td style={{ textAlign: 'center' }}>
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  background: tyreMeta.bg,
                                  border: `1px solid ${tyreMeta.border}`,
                                  color: tyreMeta.color,
                                  fontWeight: '800',
                                  fontSize: '0.74rem',
                                  padding: '2px 7px',
                                  borderRadius: '999px'
                                }}
                              >
                                {d.tyre} {d.tyreAge}L
                                {d.yourTelemetry === 1 && d.maxTyreWear > 0 ? ` (${d.maxTyreWear}%)` : ''}
                              </span>
                            </td>
                            <td style={{ textAlign: 'center', fontWeight: '700' }}>{d.numPitStops}</td>
                            <td style={{ textAlign: 'center' }}>
                              {d.penaltiesSec > 0 ? (
                                <span className="penalty-tag">+{d.penaltiesSec}s</span>
                              ) : '—'}
                            </td>
                            <td style={{ textAlign: 'center', fontFamily: 'monospace', fontSize: '0.76rem' }}>
                              {d.yourTelemetry === 0 && !d.isAi ? (
                                <span title="У игрока в игре стоит Telemetry: Restricted" style={{ color: '#64748B' }}>🔒</span>
                              ) : (
                                <span style={{ color: d.drs ? '#22C55E' : '#94A3B8', fontWeight: d.drs ? '800' : '600' }}>
                                  {d.ersPercent}% {d.drs ? 'DRS' : ''}
                                </span>
                              )}
                            </td>
                            <td style={{ textAlign: 'center', fontSize: '0.76rem' }}>
                              {d.yourTelemetry === 0 && !d.isAi ? (
                                <span style={{ color: '#64748B' }}>🔒</span>
                              ) : d.maxWingDamage > 0 ? (
                                <span style={{ color: d.maxWingDamage >= 15 ? '#EF4444' : '#FACC15', fontWeight: '800' }}>
                                  {d.maxWingDamage}%
                                </span>
                              ) : '0%'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: 2D Map + Event Feed */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="card" style={{ padding: '14px' }}>
                  <div style={{ fontWeight: '800', fontSize: '0.88rem', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                    <span>2D КАРТА ТРАССЫ</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Топ-3 + все игроки подписаны</span>
                  </div>
                  <TrackMap2D
                    trackOutline={trackOutline}
                    drivers={activeDrivers}
                    selectedCarIdx={selectedCarIdx}
                    onSelectCar={setSelectedCarIdx}
                  />
                </div>

                <div className="card" style={{ padding: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: '800', fontSize: '0.88rem' }}>ЛЕНТА СОБЫТИЙ ({activeEvents.length})</span>
                    <select
                      value={eventFilter}
                      onChange={(e) => setEventFilter(e.target.value)}
                      style={{
                        background: '#0B0D12',
                        color: '#CBD5E1',
                        border: '1px solid var(--border-color)',
                        borderRadius: '6px',
                        padding: '3px 8px',
                        fontSize: '0.75rem'
                      }}
                    >
                      <option value="ALL">Все события</option>
                      <option value="PIT">Пит-стопы</option>
                      <option value="SC">Safety Car</option>
                      <option value="DAMAGE">Повреждения</option>
                      <option value="PENALTY">Штрафы</option>
                      <option value="OVERTAKE">Обгоны</option>
                      <option value="FL">Быстрые круги</option>
                    </select>
                  </div>

                  <div style={{ maxHeight: '290px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {activeEvents.length === 0 ? (
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', padding: '12px 0' }}>
                        События гонки пока не зафиксированы
                      </div>
                    ) : (
                      activeEvents.map((ev) => (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => effectiveMode === 'replay' && jumpToTimestamp(ev.t)}
                          style={{
                            textAlign: 'left',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            borderRadius: '8px',
                            padding: '7px 10px',
                            color: '#E2E8F0',
                            fontSize: '0.78rem',
                            cursor: effectiveMode === 'replay' ? 'pointer' : 'default',
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '8px'
                          }}
                        >
                          <span>
                            <strong style={{ color: '#94A3B8', marginRight: '6px' }}>L{ev.lap}</strong>
                            {ev.label}
                          </span>
                          <span style={{ fontFamily: 'monospace', color: '#64748B', flexShrink: 0 }}>
                            {formatSessionTime(ev.t)}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUBTAB 2: STRATEGY & CHARTS */}
          {subTab === 'strategy' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div className="card" style={{ padding: '18px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '12px' }}>
                  Эволюция позиций по кругам (Lap Chart)
                </h3>
                <LapPositionChart insights={insights} selectedCarIdx={selectedCarIdx} />
              </div>

              <div className="card" style={{ padding: '18px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '12px' }}>
                  Шинная стратегия и стинты
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(insights?.driverSummaries || []).map((d) => (
                    <div key={d.carIdx} style={{ display: 'grid', gridTemplateColumns: '175px 1fr', alignItems: 'center', gap: '12px' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: d.isAi ? '600' : '800', color: d.isAi ? '#94A3B8' : '#FFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        P{d.finishPos} {d.name}
                      </div>
                      <div style={{ display: 'flex', gap: '3px', height: '24px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '2px' }}>
                        {d.stints.map((s, idx) => {
                          const widthPct = Math.max(8, (s.laps / Math.max(1, insights.maxLap)) * 100);
                          return (
                            <div
                              key={idx}
                              title={`${s.compound}: круги ${s.startLap}-${s.endLap} (${s.laps} кр.)${s.degSecPerLap !== null ? ` • износ темпа ${s.degSecPerLap}s/кр` : ''}`}
                              style={{
                                width: `${widthPct}%`,
                                background: s.color,
                                color: s.compound === 'H' || s.compound === 'M' ? '#0B0D12' : '#FFF',
                                borderRadius: '4px',
                                fontSize: '0.72rem',
                                fontWeight: '900',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              {s.compound} ({s.laps})
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: '18px' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '12px' }}>
                  Динамика отрыва от лидера (игроки)
                </h3>
                <GapEvolutionChart insights={insights} />
              </div>
            </div>
          )}

          {/* SUBTAB 3: AUTOMATED INSIGHTS & DEBRIEF */}
          {subTab === 'insights' && insights && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {insights.restrictedHumans.length > 0 && (
                <div
                  className="card"
                  style={{
                    padding: '14px 18px',
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(245, 158, 11, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <AlertTriangle size={20} color="#F59E0B" />
                  <div style={{ fontSize: '0.85rem', color: '#FDE68A' }}>
                    <strong>Ограниченная телеметрия (Restricted):</strong> у{' '}
                    {insights.restrictedHumans.map((d) => `${d.name} (#${d.raceNumber})`).join(', ')} в F1 23 закрыт параметр{' '}
                    <code>Your Telemetry</code>. Включите <strong>Public</strong> в настройках игры, чтобы видеть износ шин %, ERS и поломки крыльев.
                  </div>
                </div>
              )}

              {/* KPI Summary Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                <div className="card" style={{ padding: '16px' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Gauge size={14} color="#E10600" /> ЛУЧШИЙ ЧИСТЫЙ ТЕМП
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '900', marginTop: '6px' }}>
                    {insights.fastestMedian ? insights.fastestMedian.name : '—'}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#38BDF8', fontFamily: 'monospace' }}>
                    {insights.fastestMedian ? `Медиана: ${formatLapMs(insights.fastestMedian.medianPaceMs)}` : 'Нужен архив полного круга'}
                  </div>
                </div>

                <div className="card" style={{ padding: '16px' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={14} color="#22C55E" /> СТАБИЛЬНОСТЬ
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '900', marginTop: '6px' }}>
                    {insights.mostConsistent ? insights.mostConsistent.name : '—'}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#22C55E', fontFamily: 'monospace' }}>
                    {insights.mostConsistent ? `Разброс ±${(insights.mostConsistent.consistencyMs / 1000).toFixed(3)}s` : 'Недостаточно чистых кругов'}
                  </div>
                </div>

                <div className="card" style={{ padding: '16px' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <TrendingUp size={14} color="#FACC15" /> ПРОРЫВ ГОНКИ
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '900', marginTop: '6px' }}>
                    {insights.bestClimber ? insights.bestClimber.name : '—'}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#FACC15' }}>
                    {insights.bestClimber ? `P${insights.bestClimber.startPos} → P${insights.bestClimber.finishPos} (${insights.bestClimber.posGain >= 0 ? '+' : ''}${insights.bestClimber.posGain})` : '—'}
                  </div>
                </div>

                <div className="card" style={{ padding: '16px' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Wrench size={14} color="#A855F7" /> СОБЫТИЯ И ДЕГРАДАЦИЯ
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: '900', marginTop: '6px' }}>
                    SC: {insights.scCount} • Питы: {insights.pitCount}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>
                    {insights.bestTyreSaver
                      ? `Бережнее к шинам: ${insights.bestTyreSaver.driver.name.split(' ')[0]} (${insights.bestTyreSaver.avgDeg}s/кр)`
                      : `Повреждений крыльев: ${insights.damageIncidents.length}`}
                  </div>
                </div>
              </div>

              {/* Driver-by-Driver Debrief Table */}
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '800' }}>Сводка и разбор по каждому пилоту</h3>
                  {activeArchive && (
                    <button type="button" className="btn btn-sm btn-primary" onClick={handleCopyProtocol}>
                      {copiedProtocol ? <><Check size={14} /> Скопировано</> : <><Copy size={14} /> Скопировать протокол JSON</>}
                    </button>
                  )}
                </div>

                <div className="f1-table-wrapper">
                  <table className="f1-table" style={{ fontSize: '0.82rem' }}>
                    <thead>
                      <tr>
                        <th>ПОЗ</th>
                        <th>ПИЛОТ</th>
                        <th style={{ textAlign: 'center' }}>СТАРТ → ФИНИШ</th>
                        <th style={{ textAlign: 'center' }}>ЛУЧШИЙ КРУГ</th>
                        <th style={{ textAlign: 'center' }}>ЧИСТЫЙ ТЕМП</th>
                        <th style={{ textAlign: 'center' }}>РАЗБРОС</th>
                        <th style={{ textAlign: 'center' }}>СТИНТЫ</th>
                        <th style={{ textAlign: 'center' }}>МАКС. КРЫЛО</th>
                        <th style={{ textAlign: 'center' }}>ШТРАФЫ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {insights.driverSummaries.map((d) => (
                        <tr key={d.carIdx} className={!d.isAi ? 'real-player-row' : ''}>
                          <td style={{ fontWeight: '900' }}>{d.finishPos}</td>
                          <td>
                            <span style={{ fontWeight: d.isAi ? '600' : '800' }}>{d.name}</span>{' '}
                            {!d.isAi && <span className="player-badge">Player</span>}
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            P{d.startPos} → P{d.finishPos}{' '}
                            <span style={{ color: d.posGain > 0 ? '#22C55E' : d.posGain < 0 ? '#EF4444' : '#94A3B8', fontWeight: '800' }}>
                              ({d.posGain > 0 ? `+${d.posGain}` : d.posGain})
                            </span>
                          </td>
                          <td style={{ textAlign: 'center', fontFamily: 'monospace' }}>{formatLapMs(d.bestLapMs)}</td>
                          <td style={{ textAlign: 'center', fontFamily: 'monospace' }}>{formatLapMs(d.medianPaceMs)}</td>
                          <td style={{ textAlign: 'center', fontFamily: 'monospace' }}>
                            {d.consistencyMs ? `±${(d.consistencyMs / 1000).toFixed(3)}s` : '—'}
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            {d.stints.map((s, idx) => (
                              <span key={idx} style={{ color: s.color, fontWeight: '900', marginRight: '5px' }}>
                                {s.compound}{s.laps}
                              </span>
                            ))}
                          </td>
                          <td style={{ textAlign: 'center', color: d.maxWingDamage > 10 ? '#EF4444' : '#CBD5E1', fontWeight: '700' }}>
                            {d.maxWingDamage}%
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            {d.penaltiesSec > 0 ? <span className="penalty-tag">+{d.penaltiesSec}s</span> : '0s'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
