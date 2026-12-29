// Behält Dateien, deren Adresse eine Kennung ihres Inhalts trägt. Beim nächsten Besuch kommen sie vom eigenen Rechner. Alles andere, auch die Seite selbst, kommt immer frisch aus dem Netz.
const LAGER = 'freeski26-dateien', fest = (u) => u.origin === location.origin && (/\/assets\/.+-[\w-]{8}\.\w+$/.test(u.pathname) || u.searchParams.has('v')), stamm = (u) => u.pathname.replace(/-[\w-]{8}(\.\w+)$/, '$1');
self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !fest(u)) return;
  e.respondWith((async () => {
    const L = await caches.open(LAGER), da = await L.match(u.href); if (da) return da; const a = await fetch(e.request);
    if (a.ok && a.status === 200) { const k = a.clone(); e.waitUntil((async () => { for (const r of await L.keys()) { const q = new URL(r.url); if (q.href !== u.href && stamm(q) === stamm(u)) await L.delete(r); } await L.put(u.href, k); })().catch(() => {})); } return a;
  })());
});
