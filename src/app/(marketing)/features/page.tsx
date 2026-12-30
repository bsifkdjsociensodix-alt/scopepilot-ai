import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead } from "@/components/ui";
import { IconCalc, IconCheck, IconDoc, IconLayers, IconScope, IconShield, IconPen, IconUsers } from "@/components/icons";
import { SITE } from "@/lib/site";
import { TONE, type Tone } from "@/lib/tones";

export const metadata: Metadata = pageMeta({
  title: "Proposal software features: scope, pricing, milestones",
  description:
    "How ScopePilot AI builds a priced proposal: counted deliverables, exclusions, revision limits, pricing calculator, milestones and a print-ready PDF.",
  path: "/features",
});

const GROUPS = [
  {
    icon: <IconDoc />,
    tone: "violet" as Tone,
    title: "Proposal builder",
    lead: "A short brief becomes a full document with a fixed section order.",
    points: [
      "Executive summary, objectives, understanding and scope",
      "Deliverables, milestones, timeline and payment schedule",
      "Revision policy, exclusions and next steps",
      "Every section and bullet is editable",
      "Reorder or remove sections without losing text",
      "Autosave to this browser while you type",
    ],
  },
  {
    icon: <IconCalc />,
    tone: "teal" as Tone,
    title: "Pricing calculator",
    lead: "Price the work before you write a word of the cover.",
    points: [
      "Fixed, hourly or milestone models",
      "Item prices, quantities and optional discounts",
      "A tax rate that you set, shown as an estimate",
      "Effective hourly rate check against your hours",
      "Eleven currencies with clear formatting",
      "Milestone amounts rebalanced in one click",
    ],
  },
  {
    icon: <IconShield />,
    tone: "amber" as Tone,
    title: "Scope creep protection",
    lead: "The part most proposal tools treat as a footnote.",
    points: [
      "Included work is a counted list",
      "Excluded work is a written list",
      "Revision rounds have a number and a price",
      "Extra work is a change request, quoted first",
      "Support window stated in days",
      "Late feedback and late assets are covered in the terms",
    ],
  },
  {
    icon: <IconLayers />,
    tone: "coral" as Tone,
    title: "Templates by niche",
    lead: "Different structures for different work, not one layout recoloured.",
    points: [
      "Website and WordPress builds",
      "Video editing and post-production",
      "Graphic design and logo design",
      "Social media retainers and SEO programmes",
      "Full branding engagements",
      "Each template carries a starter scope and exclusion list",
    ],
  },
  {
    icon: <IconUsers />,
    tone: "sky" as Tone,
    title: "Clients and history",
    lead: "One place for the contact and every proposal sent to them.",
    points: [
      "Client records with private notes",
      "Proposal history per client",
      "Draft, sent, accepted and declined states",
      "Search and filter across proposals",
      "Local storage, with PDF export for your records",
    ],
  },
  {
    icon: <IconPen />,
    tone: "rose" as Tone,
    title: "Writing tools",
    lead: "Short text tasks next to the proposal, not a chat window.",
    points: [
      "Client email and follow-up writer",
      "Project scope and timeline generator",
      "Service description writer",
      "Rules-based demo mode that is labelled",
      "Optional server-side provider with no key in the browser",
      "Input and output validation on every request",
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "Features", item: `${SITE.url}/features` },
          ],
        }}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Features" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
            The features that protect your scope
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            ScopePilot is built around one idea: a proposal is a record of what is included, what is
            not, what it costs and what happens when the client asks for more.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/app/proposals/new">Build a proposal</ButtonLink>
            <ButtonLink href="/templates" variant="ghost">
              See templates
            </ButtonLink>
          </div>
        </div>
      </div>

      <section className="shell py-14">
        <div className="reveal grid gap-5 md:grid-cols-2">
          {GROUPS.map((g) => (
            <div key={g.title} className={`card-tone ${TONE[g.tone].tile} p-6`}>
              <span className={`icon-tile ${TONE[g.tone].tile}`}>{g.icon}</span>
              <h2 className="mt-4 text-[16px] font-semibold">{g.title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-text-muted">{g.lead}</p>
              <ul className="mt-4 space-y-2">
                {g.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[13px] leading-6 text-text-muted">
                    <IconCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-positive" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface-sunken py-14">
        <div className="shell">
          <SectionHead
            eyebrow="What this build does not do"
            title="Limits, stated up front"
            lead="A short list is better than a surprise later. These are the current limits of the release in this repository."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              ["No shared server database", "Proposals live in your browser storage. A team database and accounts are the next milestone."],
              ["No e-signature", "You export a PDF and your client signs through your own agreement process."],
              ["No email sending", "Proposal delivery is a download or a link you copy yourself."],
              ["No logo upload yet", "File storage needs a private bucket and an approved provider. Theme colours work now."],
              ["No payment collection", "Milestones are a schedule in the document, not a checkout."],
              ["No close-rate claims", "We do not publish conversion numbers we cannot verify."],
            ].map(([title, body]) => (
              <li key={title} className="rounded-card border border-line bg-white p-4">
                <p className="text-[13px] font-semibold">{title}</p>
                <p className="mt-1 text-[13px] leading-6 text-text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-14">
        <div className="rounded-card border border-line bg-white p-6 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">See the whole flow in one page</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-text-muted">
                Brief, scope, pricing, edit, export. No step is hidden behind a demo call.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/how-it-works" className="btn btn-ghost">
                How it works
              </Link>
              <Link href="/app/proposals/new" className="btn btn-primary">
                Try the builder
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
