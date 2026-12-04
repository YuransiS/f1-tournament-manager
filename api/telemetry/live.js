import crypto from 'node:crypto';
import { getCache } from '@vercel/functions';

const CACHE_KEY = 'current';
const LIVE_STALE_MS = 20000;

function getLiveStore() {
  try {
    return getCache({ namespace: 'f1-live' });
  } catch (err) {
    console.error('Vercel Runtime Cache unavailable, using process fallback:', err?.message);
    if (!globalThis.__f1LiveStore) {
      const mem = new Map();
      globalThis.__f1LiveStore = {
        async get(key) {
          const entry = mem.get(key);
          if (!entry) return null;
          if (entry.expiresAt && Date.now() > entry.expiresAt) {
            mem.delete(key);
            return null;
          }
          return entry.value;
        },
        async set(key, value, opts = {}) {
          const ttl = Number(opts.ttl || 120);
          mem.set(key, { value, expiresAt: Date.now() + ttl * 1000 });
        }
      };
    }
    return globalThis.__f1LiveStore;
  }
}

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
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    ...extra
  };
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

export async function GET() {
  try {
    const store = getLiveStore();
    const data = await store.get(CACHE_KEY);
    const receivedAt = data?.serverReceivedAt || data?.updatedAt || 0;
    const active = Boolean(data && !data.ended && Date.now() - receivedAt < LIVE_STALE_MS);

    return Response.json(
      {
        active,
        data: data || null,
        serverTime: Date.now()
      },
      {
        headers: corsHeaders({
          'Cache-Control': 'no-store, max-age=0'
        })
      }
    );
  } catch (err) {
    console.error('GET /api/telemetry/live error:', err);
    return Response.json(
      { active: false, data: null, error: 'Failed to read live telemetry' },
      { status: 500, headers: corsHeaders({ 'Cache-Control': 'no-store' }) }
    );
  }
}

export async function POST(request) {
  if (!isAuthorized(request)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401, headers: corsHeaders() });
  }

  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return Response.json({ error: 'Invalid JSON payload' }, { status: 400, headers: corsHeaders() });
    }

    const now = Date.now();
    const ended = Boolean(body.ended);
    const payload = {
      ...body,
      ended,
      serverReceivedAt: now
    };

    const store = getLiveStore();
    await store.set(CACHE_KEY, payload, {
      ttl: ended ? 30 : 120,
      name: 'f1-live-current'
    });

    return Response.json({ ok: true, ts: now }, { headers: corsHeaders() });
  } catch (err) {
    console.error('POST /api/telemetry/live error:', err);
    return Response.json({ error: 'Failed to store live telemetry' }, { status: 500, headers: corsHeaders() });
  }
}
