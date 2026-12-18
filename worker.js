export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/lead") {
      try { return await collect(request, env.DB) }
      catch { return Response.json({saved:false}, {status:503}) }
    }
    if (url.pathname === "/baidu_verify_codeva-eOcnR8SlEX.html") {
      return new Response("a0d28ad40601b5258a00444689d9b6b1", {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=0, must-revalidate"
        }
      });
    }
    return env.ASSETS.fetch(request);
  }
};

async function collect(req, db) {
  const reject = status => Response.json({saved:false}, {status});
  if (req.method !== 'POST') return reject(405);
  if (req.headers.get('origin') !== new URL(req.url).origin) return reject(403);
  if (!(Number(req.headers.get('content-length')) <= 12000)) return reject(413);
  if (!req.headers.get('content-type')?.startsWith('multipart/form-data')) return reject(415);
  const form = await req.formData();
  const field = key => String(form.get(key) || '').trim();
  const name = field('联系人'), phone = field('联系方式'), note = field('需求说明');
  if (field('_honey') || !/^[一-龥a-zA-Z]{1,50}$/.test(name) ||
      !/^1[3-9]\d{9}$/.test(phone) || note.length > 500) return reject(400);
  const now = Date.now();
  const ip = req.headers.get('cf-connecting-ip') || 'local';
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip + Math.floor(now/86400000)));
  const iphash = Array.from(new Uint8Array(hash)).join('.');
  const res = await db.prepare(`INSERT INTO leads(id,phone,name,note,created,iphash)
    SELECT ?,?,?,?,?,? WHERE
    (SELECT count(*) FROM leads WHERE iphash=? AND created>?) < 10
    AND NOT EXISTS(SELECT 1 FROM leads WHERE phone=? AND name=? AND note=? AND created>?)`)
    .bind(crypto.randomUUID(),phone,name,note,now,iphash,iphash,now-3600000,phone,name,note,now-300000).run();
  if (!res.meta.changes && !await db.prepare(
    'SELECT 1 FROM leads WHERE phone=? AND name=? AND note=? AND created>?'
  ).bind(phone,name,note,now-300000).first()) return reject(429);
  return Response.json({saved:true});
}
