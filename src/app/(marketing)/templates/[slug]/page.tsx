import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProposalDocument } from "@/components/proposal-document";
import { AdSlot, Badge, Breadcrumbs, ButtonLink, JsonLd } from "@/components/ui";
import { IconArrow, IconCheck } from "@/components/icons";
import { createProposal, emptyBrief } from "@/lib/generator";
import { SITE } from "@/lib/site";
import { TEMPLATES, getTemplate } from "@/lib/templates";
import { categoryTone, TONE } from "@/lib/tones";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) return { title: "Template not found" };
  return {
    title: `${t.name} — free template and preview`,
    description: `${t.summary} Includes a section outline, ${t.deliverables.length} deliverables, ${t.exclusions.length} exclusions and ${t.revisionRounds} revision rounds.`,
    alternates: { canonical: `/templates/${t.slug}` },
    openGraph: {
      title: `${t.name} — ScopePilot AI`,
      description: t.tagline,
      url: `${SITE.url}/templates/${t.slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: t.name }],
    },
  };
}

const FAQ = (name: string, rounds: number, deliverables: number) => [
  {
    q: `Is the ${name.toLowerCase()} free to use?`,
    a: "Yes. Open it in the builder, edit it and export a PDF at no cost. The free workspace allows three active proposals.",
  },
  {
    q: "Can I change the sections?",
    a: "Yes. Every section, paragraph and bullet is editable. You can also reorder or delete sections.",
  },
  {
    q: `How many deliverables and revisions does it include?`,
    a: `The template starts with ${deliverables} deliverables and ${rounds} revision rounds. Both are placeholders for your own scope, so set the numbers that match your work.`,
  },
  {
    q: "Is this legal advice?",
    a: "No. The text is a starting point for a commercial proposal. It is not a contract and not legal advice. Have your own terms reviewed.",
  },
];

export default async function TemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTemplate(slug);
  if (!t) notFound();

  const preview = createProposal(
    emptyBrief({
      clientName: "Mara Ellison",
      clientCompany: "Northwind Studio",
      projectTitle: t.projectTitleExample,
      projectDescription: `A sample brief for ${t.name.toLowerCase()}. Replace it with your client's own words.`,
      industry: t.industry,
      services: t.services,
      deliverables: t.deliverables,
      exclusions: t.exclusions,
      timelineWeeks: t.timelineWeeks,
      budget: t.defaultPrice,
      estimatedHours: t.estimatedHours,
      revisionRounds: t.revisionRounds,
      currency: "USD",
    }),
    t.slug,
  );
  const faqs = FAQ(t.name, t.revisionRounds, t.deliverables.length);
  const others = TEMPLATES.filter((x) => x.slug !== t.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "Templates", item: `${SITE.url}/templates` },
              { "@type": "ListItem", position: 3, name: t.name, item: `${SITE.url}/templates/${t.slug}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      <div className="relative border-b border-line bg-surface-sunken">
        <div className={`absolute inset-x-0 top-0 h-1 ${TONE[categoryTone(t.category)].dot}`} aria-hidden="true" />
        <div className="shell py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/templates", label: "Templates" },
              { label: t.name },
            ]}
          />
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-pill border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] ${TONE[categoryTone(t.category)].badge}`}
                >
                  {t.category}
                </span>
                <Badge>{t.layout} layout</Badge>
                <Badge>Updated {t.updated}</Badge>
              </div>
              <h1 className="display mt-4 text-4xl">{t.name}</h1>
              <p className="mt-3 text-[16px] leading-7 text-text-muted">{t.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/app/proposals/new?template=${t.slug}`} className="btn btn-primary">
                  Use this template
                  <IconArrow />
                </Link>
                <a href="#preview" className="btn btn-ghost">
                  Jump to preview
                </a>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-3 border-t border-line pt-5 text-[13px] sm:grid-cols-4">
                {(
                  [
                    ["Sections", String(t.sectionPlan.length), TONE.violet.text],
                    ["Deliverables", String(t.deliverables.length), TONE.teal.text],
                    ["Exclusions", String(t.exclusions.length), TONE.amber.text],
                    ["Starter price", `$${t.defaultPrice.toLocaleString("en-US")}`, TONE.sky.text],
                  ] as [string, string, string][]
                ).map(([label, value, tone]) => (
                  <div key={label} className="rounded-lg border border-line bg-white px-3 py-2">
                    <dt className="text-[11px] uppercase tracking-[0.08em] text-text-faint">{label}</dt>
                    <dd className={`tabular mt-0.5 text-[15px] font-semibold ${tone}`}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-card border border-line bg-white p-4">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                Who it is for
              </p>
              <p className="text-[13px] leading-6 text-text-muted">{t.audience}.</p>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                Section order
              </p>
              <ol className="mt-2 space-y-1 text-[13px] text-text-muted">
                {t.sectionPlan.map((s, i) => (
                  <li key={s} className="flex gap-2">
                    <span className="tabular text-[11px] text-text-faint">{String(i + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <section className="shell py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">What the template includes</h2>
            <ul className="mt-4 space-y-2">
              {t.deliverables.map((d) => (
                <li key={d} className="flex gap-2.5 text-[13px] leading-6 text-text-muted">
                  <IconCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-positive" />
                  {d}
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-xl font-semibold tracking-tight">What it leaves out</h2>
            <p className="mt-1 text-[13px] leading-6 text-text-muted">
              Exclusions are the cheapest protection you can put in a proposal.
            </p>
            <ul className="mt-3 space-y-1.5">
              {t.exclusions.map((e) => (
                <li key={e} className="rounded-md border border-line bg-surface-sunken px-3 py-2 text-[13px] text-text-muted">
                  {e}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg border border-[#f2e2bf] bg-[#fdf6e7] p-4 text-[12px] leading-5 text-[#7a5306]">
              This template is a writing aid. Prices, timelines and clauses are placeholders. Check
              the scope against your own contract before you send it.
            </div>
          </div>

          <div id="preview" className="scroll-mt-20">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Preview</h2>
              <span className="text-[11px] text-text-faint">Sample data · USD</span>
            </div>
            <div className="rounded-card border border-line bg-surface-sunken p-2 sm:p-3">
              <ProposalDocument proposal={preview} layout={t.layout} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface-sunken py-12">
        <div className="shell grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Questions about this template</h2>
            <div className="mt-4 divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
              {faqs.map((f) => (
                <details key={f.q} className="px-5 py-4">
                  <summary className="cursor-pointer text-sm font-medium">{f.q}</summary>
                  <p className="mt-2 text-[13px] leading-6 text-text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="space-y-3">
            <div className="card p-5">
              <p className="text-[13px] font-semibold">Other templates</p>
              <ul className="mt-2 space-y-1.5">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/templates/${o.slug}`} className="text-[13px] text-accent-strong hover:underline">
                      {o.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <AdSlot />
          </aside>
        </div>
      </section>

      <section className="shell py-12">
        <ButtonLink href={`/app/proposals/new?template=${t.slug}`}>
          Build a proposal with this template
          <IconArrow />
        </ButtonLink>
      </section>
    </>
  );
}
