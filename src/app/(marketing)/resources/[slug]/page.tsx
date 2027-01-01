import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot, Badge, Breadcrumbs, ButtonLink, JsonLd } from "@/components/ui";
import { GUIDES, getGuide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  const title = guide.seoTitle ?? guide.title;
  return pageMeta({
    title,
    description: guide.description,
    path: `/resources/${guide.slug}`,
    ogTitle: `${title} — ${SITE.name}`,
    type: "article",
    publishedTime: guide.updated,
    modifiedTime: guide.updated,
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const related = guide.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            datePublished: guide.updated,
            dateModified: guide.updated,
            author: { "@type": "Organization", name: SITE.name, url: SITE.url },
            publisher: {
              "@type": "Organization",
              name: SITE.name,
              url: SITE.url,
              logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
            },
            mainEntityOfPage: `${SITE.url}/resources/${guide.slug}`,
            articleSection: guide.category,
            image: [`${SITE.url}/opengraph-image`],
            inLanguage: "en",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "Resources", item: `${SITE.url}/resources` },
              { "@type": "ListItem", position: 3, name: guide.title, item: `${SITE.url}/resources/${guide.slug}` },
            ],
          },
        ]}
      />

      <div className="shell max-w-4xl py-8">
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/resources", label: "Resources" },
            { label: guide.title },
          ]}
        />
      </div>

      <article className="shell max-w-4xl pb-12">
        <header>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">{guide.category}</Badge>
            <Badge>{guide.readingTime} read</Badge>
          </div>
          <h1 className="display mt-4 text-4xl sm:text-5xl">{guide.title}</h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">{guide.intro}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 border-y border-line py-3 text-[12px] text-text-faint">
            <span aria-hidden="true" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-bold tracking-wide text-accent-strong">
              SP
            </span>
            <span className="leading-5">
              <span className="block text-[13px] font-medium text-text">By {guide.author}</span>
              <span className="block">Written and reviewed by humans · Last updated {guide.updated}</span>
            </span>
            <span aria-hidden="true">·</span>
            <Link href="/editorial" className="underline hover:text-text">
              Editorial policy
            </Link>
          </div>
        </header>

        <div className="mt-8 doc-prose max-w-prose text-[15px] leading-7">
          {guide.blocks.map((block, i) => {
            switch (block.type) {
              case "h2":
                return <h2 key={i}>{block.text}</h2>;
              case "h3":
                return <h3 key={i}>{block.text}</h3>;
              case "list":
                return (
                  <ul key={i}>
                    {block.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                );
              case "quote":
                return (
                  <blockquote
                    key={i}
                    className="my-4 rounded-r-lg border-l-2 border-accent bg-surface-sunken px-4 py-3 text-[14px] leading-7 text-text"
                  >
                    {block.text}
                  </blockquote>
                );
              case "callout":
                return (
                  <div key={i} className="my-5 rounded-card border border-[#d5e0d9] bg-accent-soft/50 p-4 not-prose">
                    <p className="text-[13px] font-semibold text-accent-strong">{block.title}</p>
                    <p className="mt-1 text-[13px] leading-6 text-text-muted">{block.text}</p>
                    <ButtonLink href="/app/proposals/new" className="mt-3 !min-h-9 !py-1.5 text-[12px]">
                      Open the builder
                    </ButtonLink>
                  </div>
                );
              default:
                return <p key={i}>{block.text}</p>;
            }
          })}
        </div>

        <AdSlot />

        <div className="mt-6 rounded-card border border-line bg-surface-sunken p-5 text-[12px] leading-6 text-text-muted">
          <p>
            <strong className="font-semibold text-text">Note on scope.</strong> This guide covers
            commercial proposal practice. It is not legal or tax advice. Have contracts and tax
            positions reviewed by a qualified professional in your country.
          </p>
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold tracking-tight">Try the free tools</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/tools/proposal-health-check", name: "Proposal health check", body: "Score a draft against 12 scope and pricing signals." },
              { href: "/tools/pricing-calculator", name: "Pricing calculator", body: "Turn hours and rate into a defensible price." },
              { href: "/tools/scope-creep-calculator", name: "Scope creep calculator", body: "Count what extra requests would really cost." },
              { href: "/tools/scope-generator", name: "Scope generator", body: "Turn a deliverables list into a written scope statement." },
            ].map((t) => (
              <li key={t.href} className="card p-4">
                <Link href={t.href} className="text-sm font-semibold hover:text-accent-strong">
                  {t.name}
                </Link>
                <p className="mt-1 text-[12px] leading-5 text-text-muted">{t.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {related.length ? (
          <section className="mt-10">
            <h2 className="text-lg font-semibold tracking-tight">Read next</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {related.map((g) =>
                g ? (
                  <li key={g.slug} className="card p-4">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-text-faint">{g.category}</p>
                    <Link href={`/resources/${g.slug}`} className="mt-1 block text-sm font-semibold hover:text-accent-strong">
                      {g.title}
                    </Link>
                    <p className="mt-1 text-[12px] leading-5 text-text-muted">{g.description}</p>
                  </li>
                ) : null,
              )}
            </ul>
          </section>
        ) : null}
      </article>
    </>
  );
}
