import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Crawl policy.
 *
 * Search and AI-search crawlers are welcome on public pages so the site can
 * be indexed and cited by Google AI Overviews, ChatGPT Search, Perplexity
 * and Copilot. Training-only crawlers are disallowed by default — indexing
 * permission is not training permission. The site owner can flip the lists
 * below; robots.txt is a request to crawlers, not a security boundary.
 * The workspace (/app) and API (/api) stay closed to everyone.
 */
const PUBLIC_BLOCK = ["/app/", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PUBLIC_BLOCK,
      },
      // AI search and answer engines: allowed to crawl public content.
      {
        userAgent: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "bingbot"],
        allow: "/",
        disallow: PUBLIC_BLOCK,
      },
      // Training-only crawlers: not allowed by default (owner preference).
      {
        userAgent: ["GPTBot", "CCBot", "Google-Extended", "anthropic-ai"],
        disallow: "/",
      },
    ],
    sitemap: [
      `${SITE.url}/sitemap.xml`,
      `${SITE.url}/sitemap1.xml`,
      `${SITE.url}/sitemap2.xml`,
    ],
    host: new URL(SITE.url).host,
  };
}
