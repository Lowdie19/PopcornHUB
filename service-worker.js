/* PopcornHUB service worker — resilient, same-origin app caching. */
const APP_VERSION = "2.2";
const CACHE_NAME = `PopcornHUB-v${APP_VERSION}`;
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./tailwind.css",
  "./focus-mirror.css",
  "./focus-triggers.js",
  "./app.js",
  "./manifest.json",
  "./icon.png",
  "./favicon.ico",
  "./favicon-48.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache each shell asset independently so one missing asset won't abort install.
    await Promise.all(APP_SHELL.map(async (asset) => {
      try { await cache.add(new Request(asset, { cache: "reload" })); }
      catch (error) { console.warn("PopcornHUB: app-shell asset not cached:", asset, error); }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("PopcornHUB-") && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Never intercept third-party APIs, images, fonts, or player frames.
  if (url.origin !== self.location.origin) return;

  // Navigation: use network first, then cached app entry for offline launch.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        // v2.2: on a very slow connection show the saved copy after 3.5 s instead of a blank wait.
        const cachedPage = await caches.match("./index.html");
        const network = fetch(request).then(async (response) => {
          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put("./index.html", response.clone()).catch(() => {});
          }
          return response;
        });
        if (!cachedPage) return await network;
        network.catch(() => {});
        return await Promise.race([
          network,
          new Promise((resolve) => setTimeout(() => resolve(cachedPage), 3500))
        ]);
      } catch (_) {
        return (await caches.match(request)) || (await caches.match("./index.html")) ||
          new Response("<h1>PopcornHUB is offline</h1><p>Reconnect to the internet and try again.</p>", {
            status: 503, headers: { "Content-Type": "text/html; charset=utf-8" }
          });
      }
    })());
    return;
  }

  // App files (v2.2): stale-while-revalidate. The saved copy is shown at once and refreshed in the
  // background; a new version number (?v=) or a new cache name always fetches the new files.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    const refresh = fetch(request).then((response) => {
      if (response && response.ok && response.type === "basic") cache.put(request, response.clone()).catch(() => {});
      return response;
    });
    if (cached) { refresh.catch(() => {}); return cached; }
    try {
      return await refresh;
    } catch (_) {
      const fallback = await caches.match(request);
      if (fallback) return fallback;
      return new Response("Offline - this PopcornHUB resource is not cached yet.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});

