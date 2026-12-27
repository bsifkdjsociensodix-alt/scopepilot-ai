import Link from "next/link";
import type { Metadata } from "next";
import { ProposalDocument } from "@/components/proposal-document";
import { Badge, ButtonLink, Eyebrow, JsonLd, SectionHead } from "@/components/ui";
import {
  IconArrow,
  IconCalc,
  IconCheck,
  IconClock,
  IconDoc,
  IconLayers,
  IconScope,
  IconShield,
  IconPen,
} from "@/components/icons";
import { SAMPLE_PROPOSAL } from "@/lib/sample";
import { hreflangCluster } from "@/lib/international";
import { GUIDES, type Guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";
import { categoryTone, TONE } from "@/lib/tones";

export const metadata: Metadata = pageMeta({
  title: "Freelance proposal software, templates & tools",
  description:
    "ScopePilot AI turns a client brief into a priced proposal with counted deliverables, milestones, revision limits and change-request rules. Free templates and tools — no account needed.",
  path: "/",
  ogTitle: `${SITE.name} — ${SITE.tagline}`,
  languages: hreflangCluster(),
});

const FAQS = [
  {
    q: "Is ScopePilot AI a chat bot that writes proposals?",
    a: "No. The proposal is a structured document: sections, deliverables, a priced table, milestones, revision limits and exclusions. Text generation is one part. The scope record is the product.",
  },
  {
    q: "Does it work without an AI provider key?",
    a: "Yes. The workspace runs in demo mode with a rules-based writer, and every demo output is labelled. If you add a provider key on the server, the same interface uses the live model.",
  },
  {
    q: "Where is my client data stored?",
    a: "In this build, proposals and clients are stored in your browser's local storage on your device. There is no shared server database. Export a PDF for your records before you clear browser data.",
  },
  {
    q: "Can I price a project with hourly rates?",
    a: "Yes. Choose fixed, hourly or milestone pricing. The calculator applies your discount and an estimated tax rate that you set. ScopePilot does not supply tax rates for you.",
  },
  {
    q: "Do you guarantee that clients will accept?",
    a: "No. We do not claim close rates, customer numbers or reviews. ScopePilot gives you a clearer document and a written change process. Results depend on your work and your client.",
  },
];

/**
 * Guides featured on the home page. Picked from Search Console's Pages tab
 * (27 Dec 2026): these already earn impressions, so they get the strongest
 * internal links while Google is still deciding on the other guides.
 */
const FEATURED_GUIDES: Guide[] = [
  "proposal-software-guide",
  "international-proposals",
  "fixed-vs-hourly-pricing",
]
  .map((slug) => GUIDES.find((g) => g.slug === slug))
  .filter((g): g is Guide => Boolean(g));

export default function HomePage() {
  return (
    <>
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
          },
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: SITE.name,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: SITE.description,
            url: SITE.url,
            featureList: [
              "Proposal scope generation",
              "Pricing calculator",
              "Proposal editor with live preview",
              "Milestones and revision policy",
              "PDF export",
            ],
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-900 text-text-inverse">
        <span className="hero-glow" aria-hidden="true" />
        <span className="hero-aurora" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="orb orb-violet float-slow -left-16 top-24 h-64 w-64" />
          <span className="orb orb-teal float-slower float-delay -right-10 bottom-24 h-72 w-72" />
          <span className="dot-grid float-slower right-8 top-24 hidden sm:block" />
          <span className="dot-grid float-slow bottom-16 left-6 hidden sm:block" />
          <span className="hairline-ring float-slow -right-24 top-40 h-72 w-72" />
          <span className="hairline-ring float-slower bottom-10 left-1/3 h-40 w-40" />
        </div>
        <div className="gradient-rule absolute inset-x-0 top-0" aria-hidden="true" />
        <div className="shell relative grid gap-12 py-16 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:py-24">
          <div className="hero-rise">
            <span className="eyebrow text-[#9fb8ac]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9fb8ac]" />
              For web designers, video editors and studios
            </span>
            <h1 className="display mt-5 text-[40px] text-balance sm:text-[54px] lg:text-[48px] xl:text-[62px]">
              Win better clients.
              <br />
              <span className="grad-text">Deliver with confidence.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-7 text-[#b7bdb9]">
              ScopePilot AI turns a client brief into a proposal that names the deliverables, the
              price, the milestones and the point where new work becomes paid work. One document.
              No ambiguity.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/app/proposals/new" className="btn btn-primary px-5">
                Build a proposal
                <IconArrow />
              </Link>
              <Link
                href="/templates"
                className="btn border-[#2b342f] bg-transparent text-text-inverse hover:bg-[#1e2622]"
              >
                See templates
              </Link>
            </div>
            <p className="mt-5 text-[13px] text-[#9aa39e]">
              No account needed. Demo mode uses a rules-based writer and says so.
            </p>
            <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-[#1f2422] pt-6 text-[13px] sm:grid-cols-3">
              <div>
                <dt className="text-[#9aa39e]">Scope guard</dt>
                <dd className="mt-1 font-medium">Includes and excludes</dd>
              </div>
              <div>
                <dt className="text-[#9aa39e]">Pricing</dt>
                <dd className="mt-1 font-medium">Fixed, hourly, milestone</dd>
              </div>
              <div>
                <dt className="text-[#9aa39e]">Output</dt>
                <dd className="mt-1 font-medium">Print-ready PDF</dd>
              </div>
            </dl>
          </div>

          <div className="hero-rise hero-rise-delay">
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-2xl border border-[#232826] bg-[#141917] sm:-inset-6"
                aria-hidden="true"
              />

              <div className="relative">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#9aa39e]">
                  Live document preview
                </span>
                <Badge tone="accent">Sample data</Badge>
              </div>
              <div className="max-h-[340px] overflow-hidden rounded-xl bg-white shadow-pop sm:max-h-[420px] lg:max-h-[520px]">
                <ProposalDocument proposal={SAMPLE_PROPOSAL} layout="editorial" compact embedded />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="rounded-lg border border-[#232826] bg-[#141917] p-3">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#9aa39e]">
                    Revision limit
                  </p>
                  <p className="mt-1 text-sm font-medium">2 rounds included</p>
                </div>
                <div className="rounded-lg border border-[#232826] bg-[#141917] p-3">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#9aa39e]">
                    Extra round
                  </p>
                  <p className="mt-1 text-sm font-medium">$300, quoted first</p>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
        <svg
          className="wave-edge"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M0 58C180 96 330 96 480 74C650 49 780 10 960 12C1120 14 1280 48 1440 62V96H0Z"
            fill="var(--surface)"
          />
        </svg>
      </section>

      {/* Problem */}
      <section className="shell py-16 sm:py-20">
        <SectionHead
          eyebrow="01 · The margin leak"
          title="Most proposal problems start before the work does"
          lead="Unbilled work rarely comes from a bad rate. It comes from a document that does not say what is included, how many revisions are covered, or what happens when the request changes."
        />
        <div className="reveal mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: <IconScope />,
              tone: "violet" as const,
              tag: "Scope",
              title: "The scope is a paragraph",
              body: "A paragraph cannot be checked. A counted list of deliverables can. ScopePilot makes every item a line with a name.",
            },
            {
              icon: <IconClock />,
              tone: "amber" as const,
              tag: "Revisions",
              title: "Revisions are unlimited in practice",
              body: "If the proposal does not set a round limit and a price, each new comment is free labour. The document sets the limit in writing.",
            },
            {
              icon: <IconShield />,
              tone: "teal" as const,
              tag: "Changes",
              title: "Change requests feel rude",
              body: "A change-request path in the proposal turns an awkward conversation into a normal, expected step in the process.",
            },
          ].map((card) => (
            <div key={card.title} className={`card-tone ${TONE[card.tone].tile} p-6`}>
              <div className="flex items-center justify-between">
                <span className={`icon-tile ${TONE[card.tone].tile}`}>{card.icon}</span>
                <span className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${TONE[card.tone].text}`}>
                  {card.tag}
                </span>
              </div>
              <h3 className="mt-4 text-[15px] font-semibold">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-text-muted">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product */}
      <section className="section-wash border-y border-line py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="orb orb-violet float-slower -right-20 top-10 h-72 w-72 opacity-30" />
          <span className="dot-grid dot-grid-dark float-slow bottom-10 left-4 hidden lg:block" />
        </div>
        <div className="shell relative">
          <SectionHead
            eyebrow="02 · How the workspace works"
            title="Brief in. Protected scope out."
            lead="The flow is short on purpose. You describe the project once, then edit the document that the client will read."
          />
          <div className="reveal mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                step: "01",
                tone: "violet" as const,
                icon: <IconDoc />,
                title: "Describe the project",
                body: "Client, services, deliverables, exclusions, timeline and budget. Pick a template for your niche to prefill the structure.",
                link: { href: "/app/proposals/new", label: "Open the builder" },
              },
              {
                step: "02",
                tone: "teal" as const,
                icon: <IconCalc />,
                title: "Price it in the open",
                body: "Fixed, hourly or milestone pricing. Add discounts and an estimated tax rate you control. See the effective hourly rate before you send.",
                link: { href: "/tools/pricing-calculator", label: "Try the calculator" },
              },
              {
                step: "03",
                tone: "amber" as const,
                icon: <IconLayers />,
                title: "Edit and export",
                body: "Reorder sections, rewrite any line, switch theme, autosave, then export a print-ready PDF that matches the preview.",
                link: { href: "/features", label: "See all features" },
              },
            ].map((s) => (
              <div key={s.step} className={`card-tone ${TONE[s.tone].tile} flex flex-col p-6`}>
                <div className="flex items-center justify-between">
                  <span className={`icon-tile !h-9 !w-9 ${TONE[s.tone].tile}`}>{s.icon}</span>
                  <span className={`tabular text-xs ${TONE[s.tone].text}`}>{s.step}</span>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-text-muted">{s.body}</p>
                <Link
                  href={s.link.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong hover:underline"
                >
                  {s.link.label}
                  <IconArrow />
                </Link>
              </div>
            ))}
          </div>

          <div
            data-dir="left"
            className="reveal mt-10 overflow-hidden rounded-card border border-line bg-surface shadow-raised"
          >
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="p-7 sm:p-9">
                <Eyebrow>Scope creep protection</Eyebrow>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                  Four lists that end the “one quick change” problem
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {[
                    ["Included work", "Named deliverables, counted in the proposal."],
                    ["Excluded work", "A written list, so silence is not agreement."],
                    ["Paid revisions", "A round limit and a price per extra round."],
                    ["Change requests", "New work is quoted before it starts."],
                  ].map(([title, body]) => (
                    <li key={title} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                        <IconCheck className="h-3 w-3" />
                      </span>
                      <div>
                        <p className="text-sm font-medium">{title}</p>
                        <p className="text-sm leading-6 text-text-muted">{body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="note-hand mt-6 text-[15px] leading-6 text-text-muted">
                  The awkward conversation, moved into the document.
                </p>
                <ButtonLink href="/how-it-works" variant="ghost" className="mt-4">
                  See the full flow
                </ButtonLink>
              </div>
              <div className="border-t border-line bg-surface-sunken p-5 sm:p-7 lg:border-l lg:border-t-0">
                <div className="grid gap-3">
                  <ScopeRow
                    tone="included"
                    label="Included"
                    items={["5 page designs", "Responsive build", "Basic SEO fields"]}
                  />
                  <ScopeRow
                    tone="excluded"
                    label="Not included"
                    items={["Copywriting", "Stock licences", "Extra pages"]}
                  />
                  <ScopeRow
                    tone="change"
                    label="Change request"
                    items={["New page +$450", "Extra revision +$300"]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="shell py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead
            eyebrow="03 · Templates"
            title="Structures, not colour swaps"
            lead="Each template has its own section order and default scope list, written for one kind of work. You edit every line."
          />
          <ButtonLink href="/templates" variant="ghost">
            All eight templates
          </ButtonLink>
        </div>
        <ul
          data-dir="right"
          className="reveal mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TEMPLATES.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/templates/${t.slug}`}
                className={`card-tone ${TONE[categoryTone(t.category)].tile} group flex h-full flex-col p-5`}
              >
                <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-text-faint">
                  <span className={`h-1.5 w-1.5 rounded-full ${TONE[categoryTone(t.category)].dot}`} />
                  {t.category}
                </span>
                <span className="mt-2 text-[15px] font-semibold leading-snug">{t.name}</span>
                <span className="mt-2 flex-1 text-[13px] leading-6 text-text-muted">
                  {t.tagline}
                </span>
                <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-accent-strong">
                  Preview
                  <IconArrow className="h-3.5 w-3.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>



      {/* Free tools */}
      <section className="border-t border-line bg-surface-sunken py-16 sm:py-20">
        <div className="shell">
          <SectionHead
            eyebrow="04 · Free tools"
            title="Useful before you sign up"
            lead="Each tool does one job and gives you the output on the page. No email wall."
          />
          <div className="reveal mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                href: "/tools/pricing-calculator",
                icon: <IconCalc />,
                tile: TONE.teal.tile,
                title: "Freelance pricing calculator",
                body: "Fixed or hourly price, discount, tax estimate and the effective hourly rate.",
              },
              {
                href: "/tools/scope-generator",
                icon: <IconScope />,
                tile: TONE.violet.tile,
                title: "Project scope generator",
                body: "Turn a short project note into an included and excluded work list.",
              },
              {
                href: "/tools/email-writer",
                icon: <IconPen />,
                tile: TONE.amber.tile,
                title: "Client email writer",
                body: "A short email that sends the proposal and asks for a clear reply.",
              },
            ].map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className={`card-tone ${tool.tile} group flex items-start gap-4 p-5`}
              >
                <span className={`icon-tile !h-9 !w-9 shrink-0 ${tool.tile}`}>{tool.icon}</span>
                <span>
                  <span className="block text-sm font-semibold">{tool.title}</span>
                  <span className="mt-1 block text-[13px] leading-6 text-text-muted">
                    {tool.body}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-accent-strong">
                    Open tool
                    <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New: proposal health check */}
      <section className="shell pb-2 pt-14 sm:pb-4 sm:pt-16">
        <div className="reveal-self overflow-hidden rounded-card border border-line bg-surface shadow-raised">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="p-7 sm:p-9">
              <Eyebrow>New · Proposal health check</Eyebrow>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-[30px] sm:leading-tight">
                Check your proposal before your client does.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-7 text-text-muted">
                Buyers compare more options, faster, and often with an AI assistant in the loop. Our
                new health check scores your draft on 12 scope, price and process signals, then lists
                what to fix first. It runs in your browser and sends nothing.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href="/tools/proposal-health-check">
                  Run the free check
                  <IconArrow />
                </ButtonLink>
                <ButtonLink href="/countries" variant="ghost">
                  Local guides for 8 markets
                </ButtonLink>
              </div>
              <p className="mt-4 text-[12px] text-text-faint">
                No account. No email. No data leaves your browser.
              </p>
            </div>
            <div className="border-t border-line bg-surface-sunken p-6 sm:p-8 lg:border-l lg:border-t-0">
              <div className="rounded-card border border-line bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                    12 checks
                  </span>
                  <Badge tone="accent">Free tool</Badge>
                </div>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {[
                    "Scope record",
                    "Counted deliverables",
                    "Exclusions",
                    "Price in a currency",
                    "Deposit or milestones",
                    "Timeline",
                    "Revision limit",
                    "Extra-round price",
                    "Change request path",
                    "Validity date",
                    "Client responsibilities",
                    "One next step",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[12px] leading-5 text-text-muted">
                      <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-positive" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-line pt-3 text-[11px] leading-5 text-text-faint">
                  Rule-based, not a model guess. Runs in the page after it loads.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="shell py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHead
              eyebrow="05 · Pricing"
              title="A free workspace that stays useful"
              lead="Start with the full proposal flow at no cost. Paid plans are planned for teams that need shared access and unlimited client delivery. Nothing is charged in this build."
            />
            <ButtonLink href="/pricing" variant="ghost" className="mt-6">
              Read the pricing page
            </ButtonLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="card p-6">
              <p className="text-sm font-semibold">Free workspace</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight">
                $0
                <span className="ml-1 text-sm font-normal text-text-muted">to start</span>
              </p>
              <ul className="mt-4 space-y-2 text-[13px] text-text-muted">
                <li className="flex gap-2"><IconCheck className="mt-1 h-3.5 w-3.5 text-positive" /> 3 active proposals</li>
                <li className="flex gap-2"><IconCheck className="mt-1 h-3.5 w-3.5 text-positive" /> All eight templates</li>
                <li className="flex gap-2"><IconCheck className="mt-1 h-3.5 w-3.5 text-positive" /> Pricing calculator</li>
                <li className="flex gap-2"><IconCheck className="mt-1 h-3.5 w-3.5 text-positive" /> PDF export</li>
              </ul>
            </div>
            <div
              className="card p-6"
              style={{
                borderColor: "color-mix(in srgb, var(--accent) 34%, white)",
                background:
                  "linear-gradient(160deg, #f6f5f1 0%, #ffffff 55%, #f1fbf8 100%)",
                boxShadow: "0 24px 50px -40px rgba(88, 68, 209, 0.9)",
              }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Studio</p>
                <Badge tone="accent">Planned</Badge>
              </div>
              <p className="mt-1 text-3xl font-semibold tracking-tight">
                $19
                <span className="ml-1 text-sm font-normal text-text-muted">/ month</span>
              </p>
              <ul className="mt-4 space-y-2 text-[13px] text-text-muted">
                <li>Unlimited proposals</li>
                <li>Custom brand and logo on documents</li>
                <li>Client history and shared templates</li>
                <li>Priority support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-surface-sunken py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="06 · Questions" title="Read this before you rely on it" />
          <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
            {FAQS.map((f) => (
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

      {/* Latest guides — direct links from the home page so the newest
          guides are discovered in one click, not only via /resources. */}
      <section className="shell py-16 sm:py-20">
        <SectionHead
          eyebrow="Guides"
          title="Latest guides, straight from the workshop"
          lead="Written and reviewed by the people who build the product. Start with the guides readers are finding first:"
        />
        <ul className="reveal mt-8 grid gap-4 md:grid-cols-3">
          {FEATURED_GUIDES.map((g) => (
              <li key={g.slug} className="card p-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-text-faint">
                  <span>{g.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{g.readingTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Updated {g.updated}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">
                  <Link href={`/resources/${g.slug}`} className="hover:text-accent-strong">
                    {g.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-text-muted">{g.description}</p>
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
        <Link
          href="/resources"
          className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent-strong hover:underline"
        >
          Browse all {GUIDES.length} guides
          <IconArrow />
        </Link>
      </section>

      {/* CTA */}
      <section className="shell py-16 sm:py-20">
        <div className="cta-band reveal-self px-6 py-14 text-center text-text-inverse sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <span className="dot-grid float-slower -left-4 top-6 opacity-50" />
            <span className="dot-grid float-slow bottom-4 right-2 opacity-50" />
            <span className="hairline-ring float-slow -right-16 -top-16 h-56 w-56" />
            <span className="orb orb-rose float-slower -bottom-24 -left-10 h-56 w-56 opacity-40" />
          </div>
          <h2 className="display relative mx-auto max-w-2xl text-3xl sm:text-4xl">
            Start with the next proposal, not a sales call
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[15px] leading-7 text-[#c9d3cc]">
            The builder takes about ten minutes. Your draft is saved in this browser as you type.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/app/proposals/new" className="btn btn-primary px-5">
              Build a proposal
              <IconArrow />
            </Link>
            <Link
              href="/tools/pricing-calculator"
              className="btn border-white/25 bg-white/5 text-text-inverse backdrop-blur-sm hover:bg-white/10"
            >
              Price a project first
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ScopeRow({
  tone,
  label,
  items,
}: {
  tone: "included" | "excluded" | "change";
  label: string;
  items: string[];
}) {
  const style = {
    included: "border-[#cfe9dd] bg-[#f4fbf8]",
    excluded: "border-line bg-white",
    change: "border-[#d5e0d9] bg-[#f7f8f4]",
  }[tone];
  return (
    <div className={`rounded-lg border p-4 ${style}`}>
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
          {label}
        </p>
        <span className="tabular text-[11px] text-text-faint">{items.length}</span>
      </div>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {items.map((i) => (
          <li
            key={i}
            className="rounded-md border border-line bg-white px-2 py-1 text-[12px] text-text-muted"
          >
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
