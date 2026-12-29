/* Cache per l'uso senza connessione. Cambia VERSIONE a ogni rilascio. */
const VERSIONE = 'impianti-v17';
const APP = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.svg', 'icons/logo-scuro.svg', 'icons/logo-studio.png'];
const ESTERNI = ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSIONE);
    await c.addAll(APP);
    for (const u of ESTERNI) { try { await c.add(new Request(u, { mode: 'cors' })); } catch (x) {} }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSIONE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // l'app: prima la rete (per avere sempre l'ultima versione), poi la cache
    e.respondWith((async () => {
      const c = await caches.open(VERSIONE);
      try {
        // no-cache: chiede sempre al server se il file è cambiato (risposta 304 leggera se è uguale)
        const r = await fetch(req, { cache: 'no-cache' });
        if (r.ok) c.put(req, r.clone());
        return r;
      } catch (x) {
        return (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? c.match('index.html') : Response.error());
      }
    })());
    return;
  }
  if (/cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(url.hostname)) {
    // librerie e caratteri: prima la cache
    e.respondWith((async () => {
      const c = await caches.open(VERSIONE);
      const hit = await c.match(req);
      if (hit) return hit;
      try {
        const r = await fetch(req);
        if (r.ok || r.type === 'opaque') c.put(req, r.clone());
        return r;
      } catch (x) { return Response.error(); }
    })());
  }
});
