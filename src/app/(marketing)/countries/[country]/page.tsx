import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead } from "@/components/ui";
import { IconArrow, IconCheck } from "@/components/icons";
import { COUNTRIES, getCountry } from "@/lib/countries";
import { COUNTRY_LOCALES } from "@/lib/international";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { getTemplate } from "@/lib/templates";
import { TONE } from "@/lib/tones";

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry(country);
  if (!c) return { title: "Page not found" };
  return pageMeta({
    title: c.metaTitle,
    description: c.metaDescription,
    path: `/countries/${c.slug}`,
    ogTitle: `${c.metaTitle} — ${SITE.name}`,
  });
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getCountry(country);
  if (!c) notFound();

  const path = `/countries/${c.slug}`;
  const templates = c.templateSlugs.map(getTemplate).filter(Boolean);
  const others = COUNTRIES.filter((x) => x.slug !== c.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: c.metaTitle,
            description: c.metaDescription,
            url: `${SITE.url}${path}`,
            isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
            about: { "@type": "Country", name: c.name },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "Countries", item: `${SITE.url}/countries` },
              { "@type": "ListItem", position: 3, name: c.name, item: `${SITE.url}${path}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: c.faqs.map((f) => ({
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
              { href: "/countries", label: "Countries" },
              { label: c.name },
            ]}
          />
          <p className="eyebrow mt-4 text-accent">For teams working with {c.name} clients</p>
          <h1 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">{c.h1}</h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">{c.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/app/proposals/new">
              Build a {c.shortName} proposal
              <IconArrow />
            </ButtonLink>
            <ButtonLink href="/tools/proposal-health-check" variant="ghost">
              Check a draft
            </ButtonLink>
          </div>
          {(() => {
            const loc = COUNTRY_LOCALES.find((x) => x.guideSlug === c.slug);
            return loc ? (
              <p className="mt-5 text-[13px] text-text-muted">
                <Link href={`/${loc.code}`} lang={loc.locale} dir={loc.dir} className="link-underline font-medium">
                  Localized entry page for {loc.localName} ({loc.locale})
                </Link>{" "}
                — currency, tax wording and FAQs in the local language.
              </p>
            ) : null;
          })()}
          <dl className="mt-9 grid gap-3 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.quickFacts.map((fact) => (
              <div key={fact.label} className="rounded-card border border-line bg-white px-4 py-3">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-[13px] font-medium leading-5">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="shell py-14 sm:py-16">
        <SectionHead
          eyebrow="Local details"
          title={`Three things to get right in ${c.name}`}
          lead="These are writing and payment details, not extra paperwork. Each one removes a question the client would otherwise ask after the proposal arrives."
        />
        <div className="reveal mt-8 grid gap-5 md:grid-cols-3">
          {c.localMoves.map((m) => (
            <div key={m.title} className={`card-tone ${TONE[m.tone].tile} flex flex-col p-6`}>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${TONE[m.tone].text}`}>
                  {m.tag}
                </span>
                <span className={`h-1.5 w-1.5 rounded-full ${TONE[m.tone].dot}`} />
              </div>
              <h2 className="mt-4 text-[15px] font-semibold">{m.title}</h2>
              <p className="mt-2 text-sm leading-6 text-text-muted">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface-sunken py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <SectionHead
              eyebrow="The document"
              title={`Put this in a proposal for ${c.name} clients`}
              lead="The section order is the same as every ScopePilot template. The currency, tax and timing notes are what change."
            />
            <ul className="mt-7 space-y-4">
              {c.documentChecklist.map((m) => (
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

            <div className="mt-8 rounded-card border border-line bg-white p-5">
              <h2 className="text-[15px] font-semibold">Payment notes for {c.name}</h2>
              <ul className="mt-3 space-y-2.5">
                {c.paymentNotes.map((note) => (
                  <li key={note} className="flex gap-2.5 text-[13px] leading-6 text-text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-4 self-start">
            <div className="rounded-card border border-line bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[15px] font-semibold">Example starting prices</h2>
                <span className="rounded-pill border border-line bg-surface-sunken px-2 py-0.5 text-[10px] font-medium text-text-muted">
                  {c.currencyCode}
                </span>
              </div>
              <ul className="mt-3 divide-y divide-line">
                {c.pricingExamples.map((p) => (
                  <li key={p.service} className="py-3 first:pt-1 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[13px] font-medium">{p.service}</span>
                      <span className="tabular shrink-0 text-[13px] font-semibold text-accent-strong">
                        {p.range}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-text-faint">{p.note}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] leading-5 text-text-faint">
                Example ranges only, not a price list or an average. Set your own price from your
                scope and hours.
              </p>
            </div>

            <div className="rounded-card border border-[#e6dfcf] bg-[#fbf8f2] p-5">
              <h2 className="text-[13px] font-semibold">Tax note</h2>
              <p className="mt-1.5 text-[12px] leading-5 text-text-muted">{c.taxNote}</p>
            </div>

            <div className="rounded-card border border-line bg-white p-5">
              <h2 className="text-[13px] font-semibold">Contract note</h2>
              <p className="mt-1.5 text-[12px] leading-5 text-text-muted">{c.contractNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-14 sm:py-16">
        <SectionHead
          eyebrow="Templates"
          title={`Start with a template, then localise the details`}
          lead="Open the template in the builder, set the currency and add the tax note. The scope and revision structure stay in place."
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

        <div className="mt-10">
          <h2 className="text-[15px] font-semibold">Other markets</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/countries/${o.slug}`}
                className="rounded-pill border border-line bg-white px-3.5 py-1.5 text-[13px] text-text-muted transition-colors hover:border-[var(--line-strong)] hover:text-text"
              >
                {o.name} <span className="text-text-faint">· {o.currencyCode}</span>
              </Link>
            ))}
            <Link
              href="/countries"
              className="rounded-pill border border-[#d5e0d9] bg-accent-soft px-3.5 py-1.5 text-[13px] font-medium text-accent-strong"
            >
              All countries
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface-sunken py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Questions" title={`${c.shortName} questions`} />
          <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
            {c.faqs.map((f) => (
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
            Send a proposal that fits the market
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[15px] leading-7 text-[#c9d3cc]">
            Pick a template, set the currency and add the local note. Then check the draft before it goes out.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/app/proposals/new" className="btn btn-primary px-5">
              Build a proposal
              <IconArrow />
            </Link>
            <Link href="/resources/international-proposals" className="btn border-white/25 bg-white/5 text-text-inverse hover:bg-white/10">
              Read the cross-border guide
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
