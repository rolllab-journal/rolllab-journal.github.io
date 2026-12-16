// Service worker de RollLab : l'app fonctionne hors ligne. Aucune donnée personnelle ici (elles
// restent dans le stockage privé de l'app) ; les demandes à /api ne sont jamais mises en cache.
// Mises à jour : la nouvelle version attend l'accord de l'utilisateur.
const PREFIXE = "rolllab-";
const CACHE = PREFIXE + "bb1eba5cb0c1";
const ACTIFS = ["./","./assets/index-CE1kAslT.css","./assets/index-DQoVgCd7.js","./assets/sql-wasm-Bu87Kycj.wasm","./icon-180.png","./icon-192.png","./icon-512-maskable.png","./icon-512.png","./icon-64.png","./index.html","./manifest.webmanifest"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ACTIFS))); });
self.addEventListener("message", (e) => { if (e.data && e.data.type === "ACTIVER") self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith(PREFIXE) && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.includes("/api/")) return;
  if (req.mode === "navigate") { e.respondWith(caches.open(CACHE).then((c) => c.match("./index.html")).then((r) => r || fetch(req))); return; }
  e.respondWith(caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((r) => r || fetch(req)));
});
