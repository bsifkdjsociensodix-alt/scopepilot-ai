import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@/components/analytics";
import { ConsentBanner } from "@/components/consent-banner";
import { JsonLd } from "@/components/ui";
import { trackingConfigured } from "@/lib/consent";
import { SITE } from "@/lib/site";

/**
 * Self-hosted Inter (latin variable, ~48 KB woff2; OFL — see
 * src/assets/fonts/INTER-LICENSE.txt). Self-hosting keeps the build hermetic,
 * removes a third-party request, and matches the previous latin-only subset:
 * Arabic, CJK and Indic text fall back to system fonts as before.
 */
const inter = localFont({
  src: "../assets/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  alternates: {
    types: {
      "application/rss+xml": [{ url: `${SITE.url}/feed.xml`, title: `${SITE.name} guides` }],
    },
  },
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
  },
  category: "business software",
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
  // Search-engine verification, configured server-side via env. Values are
  // public verification tokens, never credentials. See .env.example.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#101312",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div
          style={
            {
              "--font-sans": "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
              "--font-display": "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
            } as React.CSSProperties
          }
        >
          {children}
        </div>
        {/* Site identity on every page. Google reads the search-result site
            name from this WebSite/Organization data (plus og:site_name), so
            "ScopePilot AI" must be declared consistently site-wide, not
            only on the home page. */}
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE.name,
              url: SITE.url,
              email: SITE.email,
              foundingDate: SITE.founded,
              description: SITE.description,
              logo: {
                "@type": "ImageObject",
                url: `${SITE.url}/icon.svg`,
                width: 64,
                height: 64,
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: SITE.name,
              url: SITE.url,
              description: SITE.description,
              inLanguage: "en",
              publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
            },
          ]}
        />
        <Analytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        <ConsentBanner
          trackingEnabled={trackingConfigured(
            process.env.NEXT_PUBLIC_GA_ID,
            process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
          )}
        />
      </body>
    </html>
  );
}
