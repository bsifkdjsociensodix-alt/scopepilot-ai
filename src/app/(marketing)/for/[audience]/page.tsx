import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead } from "@/components/ui";
import { IconArrow, IconCheck } from "@/components/icons";
import { AUDIENCES, getAudience } from "@/lib/audiences";
import { SITE } from "@/lib/site";
import { getTemplate } from "@/lib/templates";
import { TONE } from "@/lib/tones";

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ audience: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ audience: string }>;
}): Promise<Metadata> {
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) return { title: "Page not found" };
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: `/for/${a.slug}` },
    openGraph: {
      title: `${a.metaTitle} — ${SITE.name}`,
      description: a.metaDescription,
      url: `${SITE.url}/for/${a.slug}`,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${a.metaTitle} — ${SITE.name}` }],
    },
  };
}

export default async function AudiencePage({ params }: { params: Promise<{ audience: string }> }) {
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) notFound();

  const templates = a.templateSlugs.map(getTemplate).filter(Boolean);
  const path = `/for/${a.slug}`;

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: a.metaTitle,
            description: a.metaDescription,
            url: `${SITE.url}${path}`,
            isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: `For ${a.label}`, item: `${SITE.url}${path}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: a.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { label: `For ${a.label}` },
            ]}
          />
          <p className="eyebrow mt-4 text-accent">For {a.label}</p>
          <h1 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">{a.h1}</h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">{a.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/app/proposals/new">
              Build a proposal
              <IconArrow />
            </ButtonLink>
            <ButtonLink href="/templates" variant="ghost">
              See templates
            </ButtonLink>
          </div>
        </div>
      </div>

      <section className="shell py-14 sm:py-16">
        <SectionHead
          eyebrow="What goes wrong"
          title={`Three problems on ${a.label} work`}
          lead="Each one starts as a small request and ends as unpaid hours. The fix is the same in every case: name the boundary in the document."
        />
        <div className="reveal mt-8 grid gap-5 md:grid-cols-3">
          {a.problems.map((p) => (
            <div key={p.title} className={`card-tone ${TONE[p.tone].tile} flex flex-col p-6`}>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${TONE[p.tone].text}`}>
                  {p.tag}
                </span>
                <span className={`h-1.5 w-1.5 rounded-full ${TONE[p.tone].dot}`} />
              </div>
              <h2 className="mt-4 text-[15px] font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm leading-6 text-text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface-sunken py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHead
              eyebrow="The document"
              title="Six things the proposal must name"
              lead="Leave one out and the client fills the gap with an assumption."
            />
            <ul className="mt-7 space-y-4">
              {a.mustName.map((m) => (
                <li key={m.title} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                    <IconCheck className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">{m.title}</p>
                    <p className="text-sm leading-6 text-text-muted">{m.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 self-start">
            <div className="rounded-card border border-line bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                Included
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {a.scopeSample.included.map((i) => (
                  <li key={i} className="rounded-md border border-line bg-white px-2 py-1 text-[12px] text-text-muted">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border border-line bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                Not included
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {a.scopeSample.excluded.map((i) => (
                  <li key={i} className="rounded-md border border-line bg-surface-sunken px-2 py-1 text-[12px] text-text-muted">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border border-line bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                Change requests
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {a.scopeSample.changes.map((i) => (
                  <li key={i} className="rounded-md border border-[#ded6fb] bg-accent-soft px-2 py-1 text-[12px] text-accent-strong">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <p className="px-1 text-[12px] leading-5 text-text-faint">
              Example numbers. Set your own before you send a document.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-16">
        <SectionHead
          eyebrow="Start here"
          title="A template for this work"
          lead="Each template carries a section order, a starter deliverable list and an exclusion list written for one kind of project."
        />
        <div className="reveal mt-8 grid gap-4 sm:grid-cols-2">
          {templates.map((t) =>
            t ? (
              <Link
                key={t.slug}
                href={`/templates/${t.slug}`}
                className="card-tone tile-violet group flex h-full flex-col p-5"
              >
                <span className="text-[11px] uppercase tracking-[0.12em] text-text-faint">
                  {t.category}
                </span>
                <span className="mt-2 text-[15px] font-semibold leading-snug">{t.name}</span>
                <span className="mt-1.5 flex-1 text-[13px] leading-6 text-text-muted">{t.tagline}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-accent-strong">
                  Preview the template
                  <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ) : null,
          )}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-[15px] font-semibold">Free tools for this work</h2>
            <ul className="mt-3 space-y-2">
              {a.toolLinks.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="group flex items-start gap-3 rounded-lg border border-line bg-white p-4 hover:border-[var(--line-strong)]"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>
                      <span className="block text-[13px] font-medium">{t.label}</span>
                      <span className="mt-0.5 block text-[12px] leading-5 text-text-muted">{t.body}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[15px] font-semibold">Guides to read first</h2>
            <ul className="mt-3 space-y-2">
              {a.guideLinks.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="group flex items-start gap-3 rounded-lg border border-line bg-white p-4 hover:border-[var(--line-strong)]"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span>
                      <span className="block text-[13px] font-medium">{g.label}</span>
                      <span className="mt-0.5 block text-[12px] leading-5 text-text-muted">{g.body}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface-sunken py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Questions" title={`${a.label[0].toUpperCase()}${a.label.slice(1)} questions`} />
          <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
            {a.faqs.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                  {f.q}
                  <span className="text-text-faint transition-transform group-open:rotate-45">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-2 pr-8 text-sm leading-6 text-text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-16">
        <div className="cta-band px-6 py-12 text-center text-text-inverse sm:px-12">
          <h2 className="display relative mx-auto max-w-2xl text-3xl sm:text-4xl">
            Start with the next proposal
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[15px] leading-7 text-[#c8c6e4]">
            Pick a template, set the scope and price it. No account is needed in this build.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/app/proposals/new" className="btn btn-primary px-5">
              Build a proposal
              <IconArrow />
            </Link>
            <Link href="/faq" className="btn border-white/25 bg-white/5 text-text-inverse hover:bg-white/10">
              Read the FAQ
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
