// Shell: from cache, refreshed when SHELL changes. Stories: network first, so a new day shows at once.
const SHELL = 'shell-1', PICS = 'pics-1', FEED = 'feed-1', MAX_PICS = 40;
const FILES = ['./', 'index.html', 'app.css', 'theme.js', 'learn.js', 'mine.js', 'art.js', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'fonts/gabarito.woff2', 'fonts/figtree.woff2'];
addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => ![SHELL, PICS, FEED].includes(k)).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET') return;
  if (q.destination === 'image' && u.origin !== location.origin) return e.respondWith(pic(q));
  if (u.origin !== location.origin) return;
  if (/\/(feed|topics)\.json$/.test(u.pathname)) return e.respondWith(fresh(q));
  e.respondWith(caches.match(q, { ignoreSearch: true, cacheName: SHELL }).then(r => r || fetch(q)));
});
async function fresh(q) {
  const c = await caches.open(FEED);
  try { const r = await fetch(q); if (r.ok) await c.put(q, r.clone()); return r; }
  catch (err) { const r = await c.match(q); if (r) return r; throw err; }
}
async function pic(q) {
  const c = await caches.open(PICS), hit = await c.match(q); if (hit) return hit;
  const r = await fetch(q);
  if (r.ok || r.type === 'opaque') { await c.put(q, r.clone()); const ks = await c.keys(); for (const k of ks.slice(0, Math.max(0, ks.length - MAX_PICS))) await c.delete(k); }
  return r;
}
