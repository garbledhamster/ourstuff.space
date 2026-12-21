const PREFIX = "our-stuff-downloads-";
const CACHE = PREFIX + "v1";
const assets = ["index.html", "mbsl-weeksheet-color-v1.pdf", "mbsl-weeksheet-black-and-white-v1.pdf"]
  .map((file) => new URL(file, self.location.href).href);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) =>
    cache.addAll(assets.map((url) => new Request(url, { cache: "reload" })))
  ));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const retired = (await caches.keys()).filter((name) => name.startsWith(PREFIX) && name !== CACHE);
    await Promise.all(retired.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !assets.includes(request.url)) return;
  event.respondWith((async () => {
    const cached = await caches.match(request, { cacheName: CACHE }).catch(() => undefined);
    return cached || fetch(request);
  })());
});
