// Permite usar la app sin conexión. Primero intenta la red (así siempre ves la versión nueva) y,
// si no hay internet, usa la copia guardada. El chatbot con IA (opción 2) necesita internet;
// sin conexión responde la opción 1.
var CACHE = "resq-v2";
var ARCHIVOS = [
  "./", "./index.html", "./css/estilos.css",
  "./js/config.js", "./js/datos.js", "./js/utiles.js", "./js/cuentas.js", "./js/ubicacion.js", "./js/chatbot.js", "./js/juegos.js", "./js/app.js",
  "./manifest.webmanifest", "./img/logo.png", "./img/icono-192.png", "./img/icono-512.png", "./img/icono-maskable-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (claves) {
    return Promise.all(claves.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copia = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copia); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (r) { return r || caches.match("./index.html"); });
    })
  );
});
