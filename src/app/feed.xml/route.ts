import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

function esc(v: string): string {
  return v
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** RSS 2.0 feed of the guides, newest first. Discovery aid for readers and Bing. */
export function GET() {
  const items = [...GUIDES]
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .map((g) => {
      const link = `${SITE.url}/resources/${g.slug}`;
      return [
        "    <item>",
        `      <title>${esc(g.title)}</title>`,
        `      <link>${esc(link)}</link>`,
        `      <guid>${esc(link)}</guid>`,
        `      <description>${esc(g.description)}</description>`,
        `      <pubDate>${new Date(`${g.updated}T12:00:00Z`).toUTCString()}</pubDate>`,
        `      <author>${esc(SITE.email)} (${esc(g.author)})</author>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    `    <title>${esc(SITE.name)} — Guides</title>`,
    `    <link>${SITE.url}/resources</link>`,
    "    <description>Human-written guides on proposals, pricing, scope creep and international clients.</description>",
    "    <language>en</language>",
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
