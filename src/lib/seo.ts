import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE.name} — ${SITE.tagline}`,
};

/**
 * Builds page metadata with its own canonical, Open Graph and Twitter tags.
 * Next.js does not merge nested metadata, so a page without this would
 * inherit the home page's share URL and title.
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
}): Metadata {
  const ogTitle = input.ogTitle ?? `${input.title} — ${SITE.name}`;
  const ogDescription = input.ogDescription ?? input.description;
  const url = input.path && input.path !== "/" ? `${SITE.url}${input.path}` : SITE.url;
  const isArticle = input.type === "article";
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: input.path || "/" },
    openGraph: {
      type: input.type ?? "website",
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: SITE.name,
      locale: "en_US",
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
