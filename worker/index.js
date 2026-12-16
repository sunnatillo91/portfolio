// Ko'rishlar hisoblagichi uchun kichik API. Qolgan barcha so'rovlarni statik sayt (ASSETS) qaytaradi.
//
//   GET  /api/views?keys=site,blog:foo,project:bar  -> { "site": 12, "blog:foo": 3, ... }
//   POST /api/views/<key>                          -> { "key": "...", "count": 13 }
//
// Ma'lumotlar D1 bazasida: views(key TEXT PRIMARY KEY, count INTEGER, updated_at TEXT)
// Takroriy hisobni brauzer o'zi oldini oladi (localStorage), server faqat qo'shadi.

const KEY_RE = /^(site|blog:[a-z0-9-]{1,80}|project:[a-z0-9-]{1,80})$/;
const BOT_RE = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|curl|wget|python-requests/i;

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });

async function handleApi(request, env, url) {
  if (!env.VIEWS) return json({ error: 'db not configured' }, 503);

  if (request.method === 'GET' && url.pathname === '/api/views') {
    const keys = (url.searchParams.get('keys') || '')
      .split(',')
      .map((k) => k.trim())
      .filter((k) => KEY_RE.test(k))
      .slice(0, 50);
    if (!keys.length) return json({});
    const placeholders = keys.map(() => '?').join(',');
    const { results } = await env.VIEWS.prepare(`SELECT key, count FROM views WHERE key IN (${placeholders})`)
      .bind(...keys)
      .all();
    const out = Object.fromEntries(keys.map((k) => [k, 0]));
    for (const r of results || []) out[r.key] = r.count;
    return json(out, 200, { 'cache-control': 'public, max-age=30' });
  }

  const m = url.pathname.match(/^\/api\/views\/(.+)$/);
  if (request.method === 'POST' && m) {
    const key = decodeURIComponent(m[1]);
    if (!KEY_RE.test(key)) return json({ error: 'bad key' }, 400);
    // Faqat o'z saytimizdan kelgan so'rovlarni sanaymiz, botlarni sanamaymiz
    const origin = request.headers.get('origin') || '';
    const sameOrigin = !origin || new URL(origin).host === url.host;
    const ua = request.headers.get('user-agent') || '';
    if (!sameOrigin || BOT_RE.test(ua)) {
      const row = await env.VIEWS.prepare('SELECT count FROM views WHERE key = ?').bind(key).first();
      return json({ key, count: row ? row.count : 0, counted: false });
    }
    const row = await env.VIEWS.prepare(
      `INSERT INTO views (key, count, updated_at) VALUES (?, 1, datetime('now'))
       ON CONFLICT(key) DO UPDATE SET count = count + 1, updated_at = datetime('now')
       RETURNING count`,
    )
      .bind(key)
      .first();
    return json({ key, count: row ? row.count : 1, counted: true });
  }

  return json({ error: 'not found' }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      try {
        return await handleApi(request, env, url);
      } catch (e) {
        return json({ error: 'server error' }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
