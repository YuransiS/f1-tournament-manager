import crypto from 'node:crypto';
import { put, list, del } from '@vercel/blob';

const INDEX_PATH = 'telemetry/index.json';
const SESSION_PREFIX = 'telemetry/sessions/';
const ID_REGEX = /^[a-zA-Z0-9_-]{3,80}$/;

function isAuthorized(request) {
  const expected = process.env.TELEMETRY_INGEST_KEY || '';
  if (!expected) return false;
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) return false;
  const provided = header.slice(7).trim();
  const a = Buffer.from(provided, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function corsHeaders(extra = {}) {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    ...extra
  };
}

async function readIndex() {
  const { blobs } = await list({ prefix: INDEX_PATH, limit: 5 });
  const exact = blobs.find((b) => b.pathname === INDEX_PATH);
  if (!exact) return [];
  const res = await fetch(`${exact.url}?t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) return [];
  const parsed = await res.json();
  return Array.isArray(parsed?.sessions) ? parsed.sessions : [];
}

async function writeIndex(sessions) {
  await put(INDEX_PATH, JSON.stringify({ sessions, updatedAt: Date.now() }), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 5
  });
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (id) {
      if (!ID_REGEX.test(id)) {
        return Response.json({ error: 'Invalid session id' }, { status: 400, headers: corsHeaders() });
      }
      const pathname = `${SESSION_PREFIX}${id}.json`;
      const { blobs } = await list({ prefix: pathname, limit: 5 });
      const match = blobs.find((b) => b.pathname === pathname);
      if (!match) {
        return Response.json({ error: 'Session not found' }, { status: 404, headers: corsHeaders() });
      }
      const res = await fetch(match.url);
      if (!res.ok) {
        return Response.json({ error: 'Failed to load session blob' }, { status: 502, headers: corsHeaders() });
      }
      const body = await res.text();
      return new Response(body, {
        status: 200,
        headers: corsHeaders({
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=300'
        })
      });
    }

    const sessions = await readIndex();
    sessions.sort((a, b) => new Date(b.recordedAt || 0).getTime() - new Date(a.recordedAt || 0).getTime());

    return Response.json(
      { sessions },
      {
        headers: corsHeaders({
          'Cache-Control': 'public, max-age=5'
        })
      }
    );
  } catch (err) {
    console.error('GET /api/telemetry/sessions error:', err);
    return Response.json(
      { error: 'Failed to list telemetry sessions', sessions: [] },
      { status: 500, headers: corsHeaders() }
    );
  }
}

export async function POST(request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401, headers: corsHeaders() });
  }

  try {
    const payload = await request.json();
    const id = String(payload?.id || '').trim();
    if (!ID_REGEX.test(id)) {
      return Response.json({ error: 'Invalid or missing session id' }, { status: 400, headers: corsHeaders() });
    }

    const pathname = `${SESSION_PREFIX}${id}.json`;
    const blob = await put(pathname, JSON.stringify(payload), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 3600
    });

    const meta = payload.meta || {};
    const participants = Array.isArray(payload.participants) ? payload.participants : [];
    const humanDrivers = participants
      .filter((p) => !p.isAi)
      .map((p) => ({
        name: p.name,
        raceNumber: p.raceNumber,
        teamId: p.teamId,
        yourTelemetry: p.yourTelemetry
      }));

    const summary = {
      id,
      recordedAt: meta.recordedAt || new Date().toISOString(),
      trackId: meta.trackId ?? null,
      trackName: meta.trackName || 'Unknown Track',
      sessionType: meta.sessionType ?? null,
      sessionTypeName: meta.sessionTypeName || 'Race',
      totalLaps: meta.totalLaps ?? 0,
      durationSec: meta.durationSec ?? 0,
      winnerName: meta.winnerName || '—',
      humanDrivers,
      frameCount: Array.isArray(payload.frames) ? payload.frames.length : 0,
      eventCount: Array.isArray(payload.events) ? payload.events.length : 0,
      matchedRaceId: meta.matchedRaceId || null,
      blobUrl: blob.url,
      isTest: Boolean(meta.isTest)
    };

    const existing = await readIndex();
    const filtered = existing.filter((s) => s.id !== id);
    filtered.unshift(summary);
    filtered.sort((a, b) => new Date(b.recordedAt || 0).getTime() - new Date(a.recordedAt || 0).getTime());
    const trimmed = filtered.slice(0, 100);

    await writeIndex(trimmed);

    return Response.json({ ok: true, id, blobUrl: blob.url }, { headers: corsHeaders() });
  } catch (err) {
    console.error('POST /api/telemetry/sessions error:', err);
    return Response.json({ error: 'Failed to save telemetry session' }, { status: 500, headers: corsHeaders() });
  }
}

export async function DELETE(request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401, headers: corsHeaders() });
  }

  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id') || '';
    if (!ID_REGEX.test(id)) {
      return Response.json({ error: 'Invalid session id' }, { status: 400, headers: corsHeaders() });
    }

    const pathname = `${SESSION_PREFIX}${id}.json`;
    const { blobs } = await list({ prefix: pathname, limit: 5 });
    const match = blobs.find((b) => b.pathname === pathname);
    if (match) {
      await del(match.url);
    }

    const existing = await readIndex();
    const next = existing.filter((s) => s.id !== id);
    await writeIndex(next);

    return Response.json({ ok: true, deleted: id }, { headers: corsHeaders() });
  } catch (err) {
    console.error('DELETE /api/telemetry/sessions error:', err);
    return Response.json({ error: 'Failed to delete session' }, { status: 500, headers: corsHeaders() });
  }
}
