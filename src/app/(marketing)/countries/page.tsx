import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead, breadcrumbLd } from "@/components/ui";
import { IconArrow, IconCheck, IconDoc, IconScope } from "@/components/icons";
import { COUNTRIES } from "@/lib/countries";
import { COUNTRY_LOCALES, getLanguage, localePath } from "@/lib/international";
import { SITE } from "@/lib/site";
import { TONE, type Tone } from "@/lib/tones";

export const metadata: Metadata = pageMeta({
  title: "Proposal software by country: 8 local guides",
  description:
    "Local proposal guides for the US, UK, Canada, Australia, Ireland, Singapore, New Zealand and the UAE: currency, tax notes, payment habits and templates.",
  path: "/countries",
});

const REGION_TONE: Record<string, Tone> = {
  "North America": "teal",
  Europe: "violet",
  "Asia-Pacific": "amber",
  "Middle East": "coral",
};

export default function CountriesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Proposal software by country",
          url: `${SITE.url}/countries`,
          hasPart: COUNTRIES.map((c) => ({
            "@type": "WebPage",
            name: `Proposals for ${c.name} clients`,
            url: `${SITE.url}/countries/${c.slug}`,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "Countries", path: "/countries" },
        ])}
      />

      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Countries" }]} />
          <p className="eyebrow mt-4 text-accent">Local proposal guides</p>
          <h1 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
            Proposal rules change at the border. Your document should too.
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            A proposal for a buyer in New York is not the same as one for a buyer in Manchester,
            Toronto or Sydney. Pick a market to see the currency, tax note, payment habit and
            contract details that make a local proposal easier to approve.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/tools/proposal-health-check">
              Check a draft
              <IconArrow />
            </ButtonLink>
            <ButtonLink href="/templates" variant="ghost">
              Browse templates
            </ButtonLink>
          </div>
          <p className="mt-4 text-[12px] leading-5 text-text-faint">
            General business guidance, not legal or tax advice. Rules change. Confirm your position
            with a qualified adviser in your market.
          </p>
        </div>
      </div>

      <section className="shell py-14 sm:py-16">
        <SectionHead
          eyebrow={`${COUNTRIES.length} markets`}
          title="Choose a market"
          lead="Each market page uses the same template as the rest of the site, with a local currency, tax note, example price ranges and four local questions."
        />
        <ul className="reveal mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTRIES.map((c) => {
            const tone = REGION_TONE[c.region] ?? "violet";
            return (
              <li key={c.slug}>
                <Link
                  href={`/countries/${c.slug}`}
                  className={`card-tone ${TONE[tone].tile} group flex h-full flex-col p-5`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className={`rounded-pill border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${TONE[tone].badge}`}>
                      {c.region}
                    </span>
                    <span className="tabular text-[13px] font-semibold text-text-faint">
                      {c.currencyCode}
                    </span>
                  </span>
                  <span className="mt-4 block text-[17px] font-semibold leading-snug">{c.name}</span>
                  <span className="mt-1.5 block text-[13px] leading-6 text-text-muted">
                    {c.currency}. Local tax note, payment habits and three example price ranges.
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-strong">
                    Open {c.shortName} guide
                    <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-line bg-surface-sunken py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow="How to use a local page"
            title="Three steps from market to proposal"
          />
          <div className="reveal mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <IconScope />,
                tone: "teal" as Tone,
                title: "1. Pick the client's market",
                body: "Use the currency and tax note for the client's country, not your own. Ask for the state or province when it changes the tax treatment.",
              },
              {
                icon: <IconDoc />,
                tone: "violet" as Tone,
                title: "2. Start from a matching template",
                body: "Open the template that fits the work, then change the currency and the local notes. The scope list and section order stay the same.",
              },
              {
                icon: <IconCheck />,
                tone: "amber" as Tone,
                title: "3. Check before you send",
                body: "Run the proposal through the free health check. Fix the missing scope, price or process signals, then send the PDF with a clear next step.",
              },
            ].map((step) => (
              <div key={step.title} className={`card-tone ${TONE[step.tone].tile} p-6`}>
                <span className={`icon-tile ${TONE[step.tone].tile}`}>{step.icon}</span>
                <h2 className="mt-4 text-[15px] font-semibold">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-text-muted">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/use-cases" variant="ghost">
              Browse use cases
              <IconArrow />
            </ButtonLink>
            <ButtonLink href="/resources/international-proposals" variant="ghost">
              Read the cross-border guide
              <IconArrow />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-14 sm:py-16">
        <div className="shell">
          <SectionHead
            eyebrow={`${COUNTRY_LOCALES.length} country & language entry points`}
            title="Country and language pages"
            lead="Localized entry pages for each market: local currency, tax wording, conventions and FAQs in the local language. Pick a country — nothing redirects you automatically."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRY_LOCALES.map((c) => (
              <li key={c.code} className="rounded-card border border-line p-4">
                <Link href={localePath(c)} lang={c.locale} dir={c.dir} className="link-underline font-semibold">
                  {c.localName}
                </Link>
                <span className="mt-1 block text-[13px] text-text-faint">
                  {c.locale} · {c.currencyCode} · {c.taxLabel}
                  {getLanguage(c.language) ? ` · ${getLanguage(c.language)!.nativeName}` : ""}
                </span>
                {c.guideSlug ? (
                  <Link href={`/countries/${c.guideSlug}`} className="link-underline mt-1 block text-[13px] text-accent-strong">
                    Deep guide: {c.name}
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-14 sm:py-16">
        <div className="cta-band px-6 py-12 text-center text-text-inverse sm:px-12">
          <h2 className="display relative mx-auto max-w-2xl text-3xl sm:text-4xl">
            One structure. Local details.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[15px] leading-7 text-[#c9d3cc]">
            Build a proposal for any market in about ten minutes. No account is needed.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/app/proposals/new" className="btn btn-primary px-5">
              Build a proposal
              <IconArrow />
            </Link>
            <Link href="/tools/proposal-health-check" className="btn border-white/25 bg-white/5 text-text-inverse hover:bg-white/10">
              Check a draft first
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
