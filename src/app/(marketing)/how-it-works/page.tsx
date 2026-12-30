import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead } from "@/components/ui";
import { IconArrow, IconCalc, IconCheck, IconDoc, IconScope, IconShield } from "@/components/icons";
import { SITE } from "@/lib/site";
import Link from "next/link";

export const metadata: Metadata = pageMeta({
  title: "How to write a proposal: brief to signed scope",
  description:
    "Five steps from brief to proposal: pick a template, describe the project, set scope and exclusions, price it, then export a PDF.",
  path: "/how-it-works",
});

const STEPS = [
  {
    n: "01",
    icon: <IconDoc />,
    title: "Pick a structure",
    time: "1 minute",
    body: "Choose the template that matches the work. Website design, WordPress, video editing, graphic design, logo, social media, SEO or branding. The section order and a starter scope list load with it.",
    detail: "You can change the template later. Nothing is locked to a niche.",
  },
  {
    n: "02",
    icon: <IconScope />,
    title: "Describe the project",
    time: "3 minutes",
    body: "Client name and company, project title, the client's own words about the job, industry, services and a timeline. Short notes work. The writer turns them into full sentences you can correct.",
    detail: "Required: a client and a project title. Everything else improves the draft.",
  },
  {
    n: "03",
    icon: <IconShield />,
    title: "Set the boundary",
    time: "4 minutes",
    body: "Add deliverables as separate lines, then exclusions. Set how many revision rounds are included, what an extra round costs and how many days of support follow handover.",
    detail: "This step is the reason the tool exists. Do not skip it.",
  },
  {
    n: "04",
    icon: <IconCalc />,
    title: "Price it",
    time: "2 minutes",
    body: "Fixed, hourly or milestone. Add discounts and an estimated tax rate you choose. ScopePilot shows the total, the deposit and the effective hourly rate against your hour estimate.",
    detail: "No tax rates are supplied for you. The field is an estimate, not tax advice.",
  },
  {
    n: "05",
    icon: <IconCheck />,
    title: "Edit and export",
    time: "5 minutes",
    body: "Read the live preview. Rewrite any paragraph, remove a section you do not need, switch the theme. Autosave keeps the draft. Print / PDF writes a file that matches the preview.",
    detail: "Saved in this browser. Export a PDF as your permanent copy.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to write a scoped, priced freelance proposal with ScopePilot AI",
          totalTime: "PT15M",
          step: STEPS.map((s) => ({
            "@type": "HowToStep",
            position: Number(s.n),
            name: s.title,
            text: s.body,
          })),
        }}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "How it works" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
            Fifteen minutes from brief to a proposal you can defend
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            No onboarding call and no blank page. The builder asks for the parts of a project that
            cause disputes, then writes a document around them.
          </p>
          <ButtonLink href="/app/proposals/new" className="mt-6">
            Start the builder
            <IconArrow />
          </ButtonLink>
        </div>
      </div>

      <section className="shell py-14">
        <ol className="space-y-4">
          {STEPS.map((s) => (
            <li key={s.n} className="card grid gap-5 p-6 sm:grid-cols-[auto_1fr_170px] sm:items-start">
              <div className="flex items-center gap-3 sm:block">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
                  {s.icon}
                </span>
                <span className="tabular mt-0 text-[12px] text-text-faint sm:mt-2 sm:block">{s.n}</span>
              </div>
              <div>
                <h2 className="text-[16px] font-semibold">{s.title}</h2>
                <p className="mt-1.5 text-sm leading-7 text-text-muted">{s.body}</p>
                <p className="mt-2 rounded-md bg-surface-sunken px-3 py-2 text-[12px] leading-5 text-text-muted">
                  {s.detail}
                </p>
              </div>
              <p className="text-[12px] uppercase tracking-[0.12em] text-text-faint sm:text-right">
                About {s.time}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-surface-sunken py-14">
        <div className="shell grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="What the client receives"
              title="A document that answers the four questions clients ask"
            />
            <ul className="mt-6 space-y-4">
              {[
                ["What exactly do I get?", "A counted deliverables list, plus the files and handover items."],
                ["What does it cost?", "A priced table with the total, the deposit and the payment points."],
                ["How long does it take?", "A week-by-week milestone plan with a finish line per milestone."],
                ["What if I want changes?", "A named revision allowance, a price per extra round and a change-request path."],
              ].map(([q, a]) => (
                <li key={q} className="border-l-2 border-accent pl-4">
                  <p className="text-sm font-medium">{q}</p>
                  <p className="mt-1 text-[13px] leading-6 text-text-muted">{a}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="text-[15px] font-semibold">A real scope boundary, in plain words</h2>
            <p className="mt-2 text-[13px] leading-6 text-text-muted">
              This is the sentence that most proposals leave out. ScopePilot builds it into the
              revision policy section by default.
            </p>
            <blockquote className="mt-4 rounded-lg border-l-2 border-accent bg-surface-sunken p-4 text-[13px] leading-6 text-text-muted">
              “Two rounds of revisions are included per deliverable. A round means one consolidated
              set of feedback from the client. Further rounds are priced at the stated amount and
              quoted before the work starts. New requirements are not revisions and are handled as
              change requests.”
            </blockquote>
            <p className="mt-4 text-[12px] text-text-faint">
              Edit the wording to match your contract. This text is a starting point, not legal
              advice.
            </p>
            <Link href="/resources/scope-creep" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-strong hover:underline">
              Read the scope creep guide
              <IconArrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="shell py-14">
        <div className="rounded-card border border-[#1f2422] bg-ink-900 px-6 py-10 text-center text-text-inverse sm:px-10">
          <h2 className="display text-3xl">Try it with example data</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#b7bdb9]">
            The builder has a “fill with example data” button. You can walk the whole flow and delete
            the draft in one click.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/app/proposals/new" className="btn btn-primary px-5">
              Open the builder
            </Link>
            <Link
              href="/tools/pricing-calculator"
              className="btn border-[#2b3348] bg-transparent text-text-inverse hover:bg-[#1e2622]"
            >
              Price a project
            </Link>
            <Link
              href="/tools/scope-generator"
              className="btn border-[#2b3348] bg-transparent text-text-inverse hover:bg-[#1e2622]"
            >
              Write a scope
            </Link>
          </div>
          <p className="mt-4 text-[11px] text-[#9aa39e]">
            {SITE.name} stores drafts in your browser for this build.
          </p>
        </div>
      </section>
    </>
  );
}
