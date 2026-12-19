// خدمة العمل بدون إنترنت لتطبيق «معًا في الجنة»
const SHELL = "maan-shell-v3";
const QURAN = "maan-quran";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== QURAN).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// نسخة محفوظة أولًا، ولو مش موجودة نجيبها من النت ونحفظها
const cacheFirst = (req, name) => caches.open(name).then(async c => {
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.status === 200 || res.type === "opaque") c.put(req, res.clone());
  return res;
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const u = new URL(req.url);

  // نص المصحف
  if (u.hostname === "cdn.jsdelivr.net" && u.pathname.includes("/quran-json@")) {
    e.respondWith(cacheFirst(req, QURAN));
    return;
  }
  // الخطوط
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(cacheFirst(req, SHELL));
    return;
  }
  // ملفات التطبيق: من النت الأول عشان التحديثات توصل، ولو مفيش نت من المحفوظ
  if (u.origin === location.origin && !u.pathname.endsWith(".mp3")) {
    e.respondWith(
      fetch(req).then(res => {
        if (res.status === 200) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
    );
  }
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true })
      .then(list => list.length ? list[0].focus() : self.clients.openWindow("./"))
  );
});
