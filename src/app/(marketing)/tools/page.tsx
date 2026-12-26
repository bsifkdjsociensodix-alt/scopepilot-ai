import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, ButtonLink, JsonLd, breadcrumbLd } from "@/components/ui";
import { IconArrow, IconCalc, IconClock, IconDoc, IconScope, IconPen, IconShield } from "@/components/icons";
import { SITE } from "@/lib/site";
import { TONE, type Tone } from "@/lib/tones";

export const metadata: Metadata = pageMeta({
  title: "Free tools for freelancers: pricing & quotes",
  description:
    "Eight free tools for freelancers: proposal health check, scope creep and pricing calculators, quote, scope, timeline and email writers.",
  path: "/tools",
});

const TOOLS: {
  href: string;
  icon: ReactNode;
  tone: Tone;
  name: string;
  body: string;
  note: string;
}[] = [
  {
    href: "/tools/proposal-health-check",
    icon: <IconShield />,
    tone: "teal",
    name: "Proposal health check",
    body: "Paste a proposal and score 12 scope, price, process and next-step signals. See what to fix first.",
    note: "No AI",
  },
  {
    href: "/tools/pricing-calculator",
    icon: <IconCalc />,
    tone: "teal",
    name: "Freelance pricing calculator",
    body: "Fixed or hourly price with discount, tax estimate, deposit and the effective hourly rate. Works offline.",
    note: "No AI",
  },
  {
    href: "/tools/scope-creep-calculator",
    icon: <IconCalc />,
    tone: "coral",
    name: "Scope creep cost calculator",
    body: "Add the extra hours and revision rounds you worked for free, and see the amount per project.",
    note: "No AI",
  },
  {
    href: "/tools/quote-generator",
    icon: <IconDoc />,
    tone: "sky",
    name: "Professional quote generator",
    body: "Itemised quote with client detail, currency, validity date and a printable layout.",
    note: "No AI",
  },
  {
    href: "/tools/scope-generator",
    icon: <IconScope />,
    tone: "violet",
    name: "Project scope generator",
    body: "Turn a project title and deliverable list into a scope statement with an out-of-scope clause.",
    note: "Demo writer",
  },
  {
    href: "/tools/timeline-generator",
    icon: <IconClock />,
    tone: "amber",
    name: "Project timeline generator",
    body: "A four-phase plan with week ranges, based on your timeline and deliverables.",
    note: "Demo writer",
  },
  {
    href: "/tools/service-description",
    icon: <IconPen />,
    tone: "coral",
    name: "Service description writer",
    body: "A short, plain service description for a website or proposal section.",
    note: "Demo writer",
  },
  {
    href: "/tools/email-writer",
    icon: <IconDoc />,
    tone: "rose",
    name: "Client email and follow-up writer",
    body: "A proposal email or a polite follow-up, with a clear ask and no pressure tactics.",
    note: "Demo writer",
  },
];

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Free tools",
          url: `${SITE.url}/tools`,
          hasPart: TOOLS.map((t) => ({ "@type": "WebPage", name: t.name, url: `${SITE.url}${t.href}` })),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "Free tools", path: "/tools" },
        ])}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Free tools" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl">Eight tools, no email wall</h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-7 text-text-muted">
            Each tool does one job and shows the result on the page. The three calculators and the
            proposal health check run fully in your browser. The four writing tools use a rules-based
            demo writer, or a live provider if the site owner adds a server key.
          </p>
        </div>
      </div>

      <section className="shell py-12">
        <ul className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className={`card-tone ${TONE[t.tone].tile} group flex h-full flex-col p-5`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="icon-tile !h-11 !w-11 shrink-0">{t.icon}</span>
                  <span
                    className={`shrink-0 rounded-pill border px-2 py-0.5 text-[10px] font-medium ${TONE[t.tone].badge}`}
                  >
                    {t.note}
                  </span>
                </span>
                <span className="mt-4 block text-[15px] font-semibold leading-snug">{t.name}</span>
                <span className="mt-1.5 flex-1 text-[13px] leading-6 text-text-muted">
                  {t.body}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-strong">
                  Open tool
                  <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 rounded-card border border-line bg-white p-5">
          <p className="text-[13px] leading-6 text-text-muted">
            Need the whole document? The workspace combines these outputs into a proposal with
            milestones, revision limits and a print-ready layout.
          </p>
          <ButtonLink href="/app/proposals/new" className="mt-3">
            Build a full proposal
          </ButtonLink>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl items-center gap-6 sm:grid-cols-2">
          <figure>
            <Image
              src="/images/human-sticky-notes.jpg"
              alt="Hands writing on green sticky notes placed on a laptop"
              width={500}
              height={333}
              sizes="(max-width: 640px) 100vw, 440px"
              className="h-auto w-full rounded-card border border-line"
            />
            <figcaption className="mt-2 text-[12px] leading-5 text-text-faint">
              Where tool ideas start: sticky notes. Photo via Pexels.
            </figcaption>
          </figure>
          <p className="note-hand text-[16px] leading-7 text-text-muted">
            Built by hand, tested by hand. If a tool gives you a silly answer, tell us — a person
            will look at it and fix the rule behind it.
          </p>
        </div>
      </section>
    </>
  );
}
