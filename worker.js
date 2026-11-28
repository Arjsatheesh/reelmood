/**
 * Reelmood API proxy (Cloudflare Worker)
 *
 * The browser calls this Worker instead of TMDB, and the Worker adds the secret
 * TMDB key on the server side, so the key never appears in the page source.
 *
 * Setup:
 *   wrangler secret put TMDB_KEY        (your TMDB v3 API key)
 *   edit ALLOWED_ORIGINS in wrangler.toml, then:  wrangler deploy
 */

// Only these read-only TMDB endpoints can be reached through the proxy.
const ALLOWED_PATHS = [
  /^\/search\/movie$/,
  /^\/discover\/movie$/,
  /^\/movie\/(popular|top_rated)$/,
  /^\/trending\/movie\/week$/,
  /^\/movie\/\d+$/,
  /^\/movie\/\d+\/(reviews|watch\/providers)$/,
];

const json = (body, status, headers) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const originOk = allowed.includes(origin);
    const cors = originOk
      ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" }
      : { Vary: "Origin" };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...cors,
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
        },
      });
    }
    if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, cors);
    if (!originOk) return json({ error: "Origin not allowed" }, 403, cors);
    if (!env.TMDB_KEY) return json({ error: "Server is missing TMDB_KEY" }, 500, cors);

    const url = new URL(request.url);
    if (url.search.length > 600) return json({ error: "Query too long" }, 414, cors);
    if (!ALLOWED_PATHS.some((re) => re.test(url.pathname))) {
      return json({ error: "Not found" }, 404, cors);
    }

    const target = new URL("https://api.themoviedb.org/3" + url.pathname);
    for (const [k, v] of url.searchParams) if (k !== "api_key") target.searchParams.set(k, v);
    target.searchParams.set("api_key", env.TMDB_KEY);

    // Cache at Cloudflare's edge for 10 minutes: faster for visitors, fewer calls to TMDB.
    const res = await fetch(target, { cf: { cacheTtl: 600, cacheEverything: true } });
    return new Response(res.body, {
      status: res.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=300", ...cors },
    });
  },
};
