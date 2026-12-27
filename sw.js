// Lykaon para iPhone: guarda la app para que abra rápido y sin señal.
// Solo se guardan los archivos de la app; las consultas a las IA y al notebook nunca se guardan.
const CACHE = "ainexus-mobile-v9";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./lobo.svg", "./fonts/chakra-petch-latin-600-normal.woff2", "./fonts/chakra-petch-latin-700-normal.woff2", "./fonts/ibm-plex-mono-latin-400-normal.woff2", "./fonts/ibm-plex-mono-latin-500-normal.woff2", "./fonts/ibm-plex-mono-latin-600-normal.woff2", "./jsQR.js", "./pdfjs/pdf.min.mjs", "./pdfjs/pdf.worker.min.mjs"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return; // APIs y notebook: directo a la red
  // Primero la red, revalidando con GitHub (no-cache) para recibir actualizaciones al tiro;
  // si no hay señal, la copia guardada.
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(res => {
    const copy = res.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});

// Alertas en vivo: el notebook las envía por Web Push (servidores de Apple) y llegan aunque la app esté cerrada.
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { title: "Lykaon", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Lykaon // ALERTA", {
    body: d.body || "Revisa la pestaña Notebook.", tag: d.tag || "nexus-alerta", renotify: true,
    icon: "icon-192.png", badge: "icon-192.png", data: { url: "./#notebook" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) { if ("focus" in c) { c.postMessage({ type: "open-notebook" }); return c.focus(); } }
    return self.clients.openWindow("./#notebook");
  }));
});
