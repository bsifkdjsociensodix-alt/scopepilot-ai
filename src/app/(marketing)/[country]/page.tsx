import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead } from "@/components/ui";
import { IconArrow, IconCheck } from "@/components/icons";
import {
  COUNTRY_LOCALES,
  copyFor,
  fill,
  getCountryLocale,
  getLanguage,
  hreflangCluster,
  localePath,
  localizedDescription,
  localizedTitle,
  localeVars,
} from "@/lib/international";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { getTemplate } from "@/lib/templates";

export function generateStaticParams() {
  return COUNTRY_LOCALES.map((c) => ({ country: c.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const c = getCountryLocale(country);
  if (!c) return { title: "Page not found" };
  return pageMeta({
    title: localizedTitle(c),
    description: localizedDescription(c),
    path: localePath(c),
    locale: c.ogLocale,
    languages: hreflangCluster(),
  });
}

export default async function CountryLocalePage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  const c = getCountryLocale(country);
  if (!c) notFound();

  const copy = copyFor(c);
  const vars = localeVars(c);
  const path = localePath(c);
  const lang = getLanguage(c.language);
  const templates = c.templateSlugs.map(getTemplate).filter(Boolean);
  const others = COUNTRY_LOCALES.filter((x) => x.code !== c.code).slice(0, 6);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: localizedTitle(c),
      description: localizedDescription(c),
      url: `${SITE.url}${path}`,
      inLanguage: c.locale,
      isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
      about: { "@type": "Country", name: c.name, identifier: c.iso },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: copy.home, item: SITE.url },
        { "@type": "ListItem", position: 2, name: c.localName, item: `${SITE.url}${path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: c.locale,
      mainEntity: copy.faqs.map((f) => ({
        "@type": "Question",
        name: fill(f.q, vars),
        acceptedAnswer: { "@type": "Answer", text: fill(f.a, vars) },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      {/* lang/dir on the content wrapper: the root document stays en for the
          canonical English pages; this page declares its own language. */}
      <div lang={c.locale} dir={c.dir}>
        <div className="border-b border-line bg-surface-sunken">
          <div className="shell py-12 sm:py-16">
            <Breadcrumbs
              items={[
                { href: "/", label: copy.home },
                { href: "/countries", label: c.name },
              ]}
            />
            <p className="eyebrow mt-5 text-accent">{c.currencyLabel}</p>
            <h1 className="display mt-2 max-w-3xl text-4xl leading-tight sm:text-5xl">
              {fill(copy.h1, vars)}
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
              {fill(copy.lead, vars)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/app/proposals/new">{fill(copy.ctaBuilder, vars)}</ButtonLink>
              <ButtonLink href="/tools" variant="ghost">
                {fill(copy.ctaTools, vars)}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="shell py-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <div className="min-w-0">
              <SectionHead
                eyebrow={c.localName}
                title={fill(copy.checklistTitle, vars)}
              />
              <ul className="mt-6 space-y-4">
                {copy.checklist.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 shrink-0 text-accent" aria-hidden="true">
                      <IconCheck className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold">{fill(item.title, vars)}</span>
                      <span className="mt-1 block text-[15px] leading-7 text-text-muted">
                        {fill(item.body, vars)}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-card border border-line bg-surface-sunken p-6">
                <h2 className="text-[18px] font-semibold">{copy.factsTax}</h2>
                <p className="mt-2 text-[15px] leading-7 text-text-muted">
                  {fill(copy.taxSentence, vars)}
                </p>
                <p className="mt-3 text-[15px] leading-7 text-text-muted">{c.localNote}</p>
              </div>

              <section className="mt-12" aria-labelledby="locale-templates">
                <SectionHead eyebrow={fill(copy.templatesTitle, vars)} title={fill(copy.templatesTitle, vars)} lead={fill(copy.templatesLead, vars)} />
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  {templates.map((t) =>
                    t ? (
                      <li key={t.slug} className="rounded-card border border-line p-4">
                        <Link href={`/templates/${t.slug}`} className="link-underline font-semibold">
                          {t.name}
                        </Link>
                        <p className="mt-1 text-sm leading-6 text-text-muted">{t.tagline}</p>
                      </li>
                    ) : null,
                  )}
                </ul>
                <p className="mt-4">
                  <Link href="/templates" className="link-underline text-sm font-medium">
                    {fill(copy.ctaTemplates, vars)} <IconArrow className="inline h-4 w-4" />
                  </Link>
                </p>
              </section>

              <section className="mt-12" aria-labelledby="locale-faq">
                <SectionHead title={fill(copy.faqTitle, vars)} />
                <div className="mt-5 space-y-6">
                  {copy.faqs.map((f) => (
                    <div key={f.q}>
                      <h3 className="font-semibold">{fill(f.q, vars)}</h3>
                      <p className="mt-1.5 text-[15px] leading-7 text-text-muted">{fill(f.a, vars)}</p>
                    </div>
                  ))}
                </div>
              </section>

              <p className="mt-12 text-sm leading-6 text-text-faint">{fill(copy.worldwideNote, vars)}</p>
            </div>

            <aside className="space-y-6">
              <div className="rounded-card border border-line p-5">
                <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-text-faint">
                  {c.name}
                </h2>
                <dl className="mt-3 space-y-3 text-sm">
                  <div>
                    <dt className="text-text-faint">{copy.factsCurrency}</dt>
                    <dd className="mt-0.5 font-medium">{c.currencyLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-text-faint">{copy.factsTax}</dt>
                    <dd className="mt-0.5 font-medium">{c.taxLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-text-faint">{copy.factsLanguage}</dt>
                    <dd className="mt-0.5 font-medium">
                      {lang ? `${lang.nativeName} (${c.locale})` : c.locale}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-text-faint">{copy.factsConventions}</dt>
                    <dd className="mt-0.5 leading-6 text-text-muted">{c.conventions}</dd>
                  </div>
                </dl>
              </div>

              {c.guideSlug ? (
                <div className="rounded-card border border-line bg-accent-soft p-5">
                  <h2 className="font-semibold">{fill(copy.guideTitle, vars)}</h2>
                  <p className="mt-1.5 text-sm leading-6 text-text-muted">{fill(copy.guideLead, vars)}</p>
                  <p className="mt-3">
                    <Link href={`/countries/${c.guideSlug}`} className="link-underline text-sm font-medium">
                      {c.name} <IconArrow className="inline h-4 w-4" />
                    </Link>
                  </p>
                </div>
              ) : null}

              <div className="rounded-card border border-line p-5">
                <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-text-faint">
                  {copy.switcherLabel}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {others.map((o) => (
                    <li key={o.code}>
                      <Link href={localePath(o)} className="link-underline text-text-muted hover:text-text">
                        {o.localName}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/countries" className="link-underline font-medium">
                      {c.name === "United States" ? "All countries" : "…"}
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
