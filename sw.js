/* Leo Paso a Paso · © 2026 Aula TIC · CC BY-NC-SA 4.0
   Guarda los archivos de la web para que funcione sin conexión.
   Cambia VERSION cada vez que publiques cambios. */
const VERSION = "leo-v8";
const ARCHIVOS = [
  "./", "index.html", "privacidad.html", "aviso-legal.html",
  "css/estilos.css", "js/idiomas.js", "js/fichas-es.js", "js/fichas-ca.js", "js/fichas-eu.js", "js/fichas-gl.js", "js/fichas-en.js", "js/app.js", "img/icono.svg", "manifest.webmanifest",
  "fonts/andika-400.woff2", "fonts/andika-700.woff2", "fonts/playwrite-es-400.woff2"
];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
