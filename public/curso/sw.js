// Service worker del curso: abre al instante y funciona sin conexión.
const CACHE = 'curso-v17';
const SHELL = [
  './', 'index.html', 'style.css', 'app.js', 'lib.js', 'icons.js', 'docs.js', 'casos.js', 'glosario.js', 'apariencia.js', 'practicum.js', 'practicum-data.js', 'practicum-motor.js', 'hoja.js', 'escenarios/hojas.js', 'escenarios/index.js', 'escenarios/taller.js', 'escenarios/comercio.js', 'escenarios/servicios.js', 'sync.js', 'config.js', 'manifest.webmanifest',
  'modulos/index.js', 'modulos/m1.js', 'modulos/m2.js', 'modulos/m3.js', 'modulos/m4.js',
  'modulos/m5.js', 'modulos/m6.js', 'modulos/m7.js', 'modulos/m8.js',
];

self.addEventListener('install', (e) => {
  // Si algún archivo opcional falta (p. ej. sync.js), no se cancela la instalación.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('curso-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // las llamadas a la nube no se guardan
  // Primero la red (siempre la versión más nueva); sin conexión, la copia guardada.
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req)),
  );
});
