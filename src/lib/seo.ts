import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE.name} — ${SITE.tagline}`,
};

/** Absolute URL for a site-relative path. */
export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE.url;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Builds page metadata with its own canonical, Open Graph and Twitter tags.
 * Next.js does not merge nested metadata, so a page without this would
 * inherit the home page's share URL and title.
 *
 * International options (all optional, existing calls unchanged):
 * - `languages`: hreflang map (BCP 47 -> path). Should include the page's own
 *   locale (self-referencing) and `x-default` where a true equivalent exists.
 * - `locale`: og:locale for this page, e.g. "de_DE".
 * - `robots`: pass { index: false } for pages that must stay out of indexes.
 */
export function pageMeta(input: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  languages?: Record<string, string>;
  locale?: string;
  robots?: { index: boolean; follow?: boolean };
}): Metadata {
  const ogTitle = input.ogTitle ?? `${input.title} — ${SITE.name}`;
  const ogDescription = input.ogDescription ?? input.description;
  const url = absoluteUrl(input.path || "/");
  const isArticle = input.type === "article";
  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: input.path || "/",
      ...(input.languages ? { languages: input.languages } : {}),
      types: {
        "application/rss+xml": [
          { url: absoluteUrl("/feed.xml"), title: `${SITE.name} guides` },
        ],
      },
    },
    ...(input.robots
      ? { robots: { index: input.robots.index, follow: input.robots.follow ?? input.robots.index } }
      : {}),
    openGraph: {
      type: input.type ?? "website",
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: SITE.name,
      locale: input.locale ?? "en_US",
      images: [OG_IMAGE],
      ...(isArticle
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE.url],
    },
  };
}
