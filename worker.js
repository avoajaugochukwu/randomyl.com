// Cloudflare Worker entry: one 301 from any non-canonical host (www, *.workers.dev)
// to DOMAIN, 301s for removed pages (lib/redirects.ts), then hand off to the OpenNext handler (.open-next/ is made by `npm run cf:build`).
// Security headers and draft-mode noindex are set here, so one place covers every route.
// Not in proxy.ts: Node middleware is experimental on OpenNext and next.config host redirects misfire.
import handler from "./.open-next/worker.js";
import { DOMAIN } from "./lib/site";
import { redirectTarget } from "./lib/redirects";

// Nothing calls this since the AI tools went. It stays so its timer can clear the last day's network addresses.
// To delete it and its storage for good, remove it here with its binding and add a deleted-class migration in wrangler.jsonc.
export { AiCounter } from "./lib/aiCounter";

const LOCAL = new Set(["localhost", "127.0.0.1"]);

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests",
};

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname !== DOMAIN && !LOCAL.has(url.hostname)) {
      url.protocol = "https:";
      url.hostname = DOMAIN;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    const moved = redirectTarget(url.pathname);
    if (moved) return Response.redirect(new URL(moved, url).toString(), 301);
    const upstream = await handler.fetch(request, env, ctx);
    const response = new Response(upstream.body, upstream);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
    if ((request.headers.get("cookie") ?? "").includes("__prerender_bypass=")) {
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      response.headers.set("Cache-Control", "private, no-store");
    }
    return response;
  },
};

export default worker;
