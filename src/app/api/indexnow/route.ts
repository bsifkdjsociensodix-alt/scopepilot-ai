import { SITE } from "@/lib/site";
import { indexablePages } from "@/lib/seo-registry";

/**
 * IndexNow submission endpoint (Bing and partners).
 * POST { "urls": ["/templates/...", ...] } with site-relative paths or
 * absolute URLs on this host. Requires INDEXNOW_KEY (server-only env).
 * GET returns configuration status without exposing the key.
 */
export const dynamic = "force-dynamic";

function configured(): boolean {
  return /^[A-Za-z0-9-]{8,128}$/.test(process.env.INDEXNOW_KEY ?? "");
}

export async function GET() {
  return Response.json({
    configured: configured(),
    keyLocation: `${SITE.url}/indexnow.txt`,
    indexablePages: indexablePages().length,
  });
}

export async function POST(req: Request) {
  if (!configured()) {
    return Response.json(
      { error: "IndexNow is not configured. Set INDEXNOW_KEY on the server." },
      { status: 503 },
    );
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  const raw = (body as { urls?: unknown })?.urls;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 500) {
    return Response.json({ error: "urls must be an array of 1-500 paths." }, { status: 400 });
  }
  const host = new URL(SITE.url).host;
  const known = new Set(indexablePages().map((p) => (p.path === "" ? "/" : p.path)));
  const urlList: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") continue;
    let path = item;
    if (item.startsWith("http")) {
      try {
        const u = new URL(item);
        if (u.host !== host) continue;
        path = u.pathname;
      } catch {
        continue;
      }
    }
    if (!path.startsWith("/")) path = `/${path}`;
    if (known.has(path)) urlList.push(`${SITE.url}${path === "/" ? "" : path}`);
  }
  if (urlList.length === 0) {
    return Response.json({ error: "No known indexable URLs in the request." }, { status: 400 });
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: process.env.INDEXNOW_KEY,
      keyLocation: `${SITE.url}/indexnow.txt`,
      urlList,
    }),
  });
  return Response.json(
    { submitted: urlList.length, indexnowStatus: res.status },
    { status: res.ok ? 202 : 502 },
  );
}
