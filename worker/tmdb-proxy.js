/**
 * Cloudflare Worker: keeps the TMDB API key on the server.
 *
 * Setup (free tier is enough):
 *   1. Cloudflare dashboard -> Workers & Pages -> Create -> Worker -> paste this file.
 *   2. Settings -> Variables and Secrets -> add secret  TMDB_KEY  = your (new) TMDB API key.
 *   3. (Optional) add variable ALLOWED_ORIGIN = https://popcornhub.site
 *   4. Copy the worker URL (https://xxxx.workers.dev) into TMDB_PROXY_URL at the top of app.js.
 *   5. Rotate the old key in your TMDB account, then delete TMDB_KEY from app.js.
 */
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "*";
    const cors = {
      "Access-Control-Allow-Origin": allowed === "*" ? "*" : (origin === allowed ? origin : allowed),
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "GET") return new Response("Method not allowed", { status: 405, headers: cors });

    const url = new URL(request.url);
    // Only forward TMDB v3 GET endpoints; never let the caller supply their own key.
    if (!url.pathname.startsWith("/3/") || url.pathname.includes("..")) {
      return new Response("Not found", { status: 404, headers: cors });
    }
    const target = new URL("https://api.themoviedb.org" + url.pathname);
    url.searchParams.forEach((value, key) => { if (key !== "api_key") target.searchParams.set(key, value); });
    target.searchParams.set("api_key", env.TMDB_KEY);

    const upstream = await fetch(target.toString(), { cf: { cacheTtl: 300, cacheEverything: true } });
    const headers = new Headers(cors);
    headers.set("Content-Type", upstream.headers.get("Content-Type") || "application/json");
    headers.set("Cache-Control", "public, max-age=300");
    return new Response(upstream.body, { status: upstream.status, headers });
  }
};
