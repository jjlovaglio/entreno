// Cache para que la app abra sin señal en el gimnasio.
// Al cambiar index.html, subir la versión para que el teléfono baje la nueva.
const V = "entreno-v28"; // misma versión que VERSION en index.html
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg",
  // GIFs de explicación, para verlos sin señal en el gimnasio
  "gif/apertura-maquina.gif",
  "gif/camilla-femorales.gif",
  "gif/curl-inclinado.gif",
  "gif/curl-martillo.gif",
  "gif/curl-polea.gif",
  "gif/curl-scott.gif",
  "gif/estocadas.gif",
  "gif/extension-polea.gif",
  "gif/extension-sobre-cabeza.gif",
  "gif/flexiones.gif",
  "gif/jalon.gif",
  "gif/prensa.gif",
  "gif/press-banca-barra.gif",
  "gif/press-banca-mancuernas.gif",
  "gif/press-hombro.gif",
  "gif/remo-polea-baja.gif",
  "gif/sentadilla-mancuernas.gif",
  "gif/vuelos-laterales.gif"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Red primero (para recibir cambios), cache si no hay señal.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache:"no-cache" }).then(r => {
    const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request)));
});
