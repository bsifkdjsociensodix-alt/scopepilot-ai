import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead, breadcrumbLd } from "@/components/ui";
import { IconArrow } from "@/components/icons";
import { SITE } from "@/lib/site";
import { TONE, type Tone } from "@/lib/tones";
import { USE_CASES } from "@/lib/use-cases";

export const metadata: Metadata = {
  title: "Use cases: proposals for freelancers, agencies and studios",
  description:
    "See how ScopePilot fits the work you sell: freelancers, small agencies, marketing agencies, SEO consultants, branding studios, social media managers, WordPress agencies and video production companies.",
  alternates: { canonical: "/use-cases" },
};

const TONES: Tone[] = ["violet", "teal", "amber", "coral", "sky", "rose"];

export default function UseCasesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Use cases",
          url: `${SITE.url}/use-cases`,
          hasPart: USE_CASES.map((u) => ({
            "@type": "WebPage",
            name: u.metaTitle,
            url: `${SITE.url}/use-cases/${u.slug}`,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "Use cases", path: "/use-cases" },
        ])}
      />

      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Use cases" }]} />
          <p className="eyebrow mt-4 text-accent">Use cases</p>
          <h1 className="display mt-3 max-w-3xl text-4xl sm:text-5xl">
            Built around how your work is sold
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            A retainer, a brand project and a website build need different scope lists. Pick the
            closest match to see the common leaks, the lines every proposal should name and a
            starter scope you can edit.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/tools/proposal-health-check">
              Check a proposal
              <IconArrow />
            </ButtonLink>
            <ButtonLink href="/for/web-designers" variant="ghost">
              Browse by role
            </ButtonLink>
          </div>
        </div>
      </div>

      <section className="shell py-14 sm:py-16">
        <SectionHead
          eyebrow={`${USE_CASES.length} ways to work`}
          title="Find your work"
          lead="Each page names three common scope leaks, five things the proposal must say, a sample scope list and the templates and tools that fit."
        />
        <ul className="reveal mt-9 grid gap-4 sm:grid-cols-2">
          {USE_CASES.map((u, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <li key={u.slug}>
                <Link
                  href={`/use-cases/${u.slug}`}
                  className={`card-tone ${TONE[tone].tile} group flex h-full flex-col p-6`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${TONE[tone].text}`}>
                      {u.audience}
                    </span>
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${TONE[tone].dot}`} />
                  </span>
                  <span className="mt-3 block text-[18px] font-semibold leading-snug">{u.label}</span>
                  <span className="mt-2 flex-1 text-[13px] leading-6 text-text-muted">{u.h1}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-strong">
                    Open the use case
                    <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line bg-surface-sunken py-14 sm:py-16">
        <div className="shell grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <SectionHead
              eyebrow="Not sure where to start?"
              title="Run the free proposal health check"
              lead="Paste a draft you already have. The check scores 12 signals across scope, price, process and next steps, then lists what to fix first. It runs in your browser."
            />
          </div>
          <ButtonLink href="/tools/proposal-health-check" className="justify-self-start lg:justify-self-end">
            Check my draft
            <IconArrow />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
