import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot, Breadcrumbs, JsonLd, SectionHead, breadcrumbLd } from "@/components/ui";
import { IconArrow } from "@/components/icons";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources: proposal, pricing and AI-era client guides",
  description:
    "Practical guides for freelancers and studios: proposal writing, scope creep, pricing websites and video, AI proposal writing, cross-border proposals, change requests and follow-ups.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "ScopePilot resources",
          url: `${SITE.url}/resources`,
          blogPost: GUIDES.map((g) => ({
            "@type": "BlogPosting",
            headline: g.title,
            url: `${SITE.url}/resources/${g.slug}`,
            datePublished: g.updated,
            dateModified: g.updated,
            author: { "@type": "Organization", name: SITE.name },
          })),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "Resources", path: "/resources" },
        ])}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Resources" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
            Working notes for freelance business
          </h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-7 text-text-muted">
            {GUIDES.length} long guides, written from the mechanics of proposals, pricing, AI use and
            cross-border client work. No listicles and no invented statistics. Each guide states what
            it does not cover.
          </p>
        </div>
      </div>

      <section className="shell py-12">
        <ul className="reveal grid gap-4">
          {GUIDES.map((g) => (
            <li key={g.slug} className="card p-6">
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-text-faint">
                <span>{g.category}</span>
                <span aria-hidden="true">·</span>
                <span>{g.readingTime}</span>
                <span aria-hidden="true">·</span>
                <span>Updated {g.updated}</span>
              </div>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                <Link href={`/resources/${g.slug}`} className="hover:text-accent-strong">
                  {g.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-3xl text-[14px] leading-7 text-text-muted">{g.description}</p>
              <Link
                href={`/resources/${g.slug}`}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-strong hover:underline"
              >
                Read the guide
                <IconArrow />
              </Link>
            </li>
          ))}
        </ul>

        <AdSlot />

        <div className="mt-8 rounded-card border border-line bg-surface-sunken p-6">
          <SectionHead
            eyebrow="Editorial standard"
            title="How these guides are written"
            lead="Each guide is written and reviewed by the team that builds the product. We state the date of the last edit, link to the product where it is relevant, and avoid numbers we cannot source."
          />
          <Link href="/editorial" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-strong hover:underline">
            Read the editorial policy
            <IconArrow />
          </Link>
        </div>
      </section>
    </>
  );
}
