import type { Context } from "@netlify/server";
import { felixRoute, envelopeMeta } from "./lib/felix.ts";
import { landingPage, organizerPage, envelopePage, messagePage, FAVICON } from "./lib/pages.ts";
import { backendName } from "./lib/store.ts";
import { HttpError, b64url, json, clientIp, secHeaders } from "./lib/util.ts";

const csp = (nonce: string) =>
  `default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; script-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`;

function page(html: string, nonce: string, status = 200) {
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "content-security-policy": csp(nonce), ...secHeaders() } });
}

async function route(req: Request, context: Context): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";
  const method = req.method === "HEAD" ? "GET" : req.method;
  const ip = clientIp(req, context);
  const nonce = b64url(16);
  let m: RegExpMatchArray | null;

  if (path === "/favicon.svg") return new Response(FAVICON, { headers: { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" } });
  if (path === "/robots.txt") return new Response("User-agent: *\nDisallow: /e/\nDisallow: /o/\n", { headers: { "content-type": "text/plain" } });
  if (path === "/api/health") return json({ ok: true, server: "netlify-server", store: await backendName() });

  const r = await felixRoute(req, path, method, ip);
  if (r) return r;

  if (method === "GET" && path === "/") return page(landingPage(nonce), nonce);
  if (method === "GET" && (m = path.match(/^\/o\/([A-Za-z0-9_-]{8,20})$/))) return page(organizerPage(nonce, m[1]), nonce);
  if (method === "GET" && (m = path.match(/^\/e\/([A-Za-z0-9_-]{16,40})$/))) {
    try {
      const e = await envelopeMeta(m[1], ip);
      return page(envelopePage(nonce, m[1], e.name, e.title), nonce);
    } catch (err: any) {
      return page(messagePage(nonce, err.status === 429 ? "Too many tries" : "This envelope got lost", err.message), nonce, err.status || 404);
    }
  }
  if (path.startsWith("/api/")) throw new HttpError(404, "Not found.");
  return page(messagePage(nonce, "Nothing here", "This page doesn't exist."), nonce, 404);
}

export default async (req: Request, context: Context): Promise<Response> => {
  try {
    return await route(req, context);
  } catch (e) {
    if (e instanceof HttpError) return json({ error: e.message }, e.status);
    console.error("felix error", e);
    return json({ error: "Something went wrong on our side. Try again in a moment." }, 500);
  }
};
