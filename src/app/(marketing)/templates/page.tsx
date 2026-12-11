import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead, breadcrumbLd } from "@/components/ui";
import { IconArrow } from "@/components/icons";
import { SITE } from "@/lib/site";
import { TEMPLATES } from "@/lib/templates";
import { categoryTone, TONE } from "@/lib/tones";

export const metadata: Metadata = {
  title: "Proposal templates for web design, video and creative work",
  description:
    "Eight proposal templates with original scope lists, section order and pricing structure: website design, WordPress, video editing, graphic design, logo, social media, SEO and branding.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Proposal templates",
          url: `${SITE.url}/templates`,
          hasPart: TEMPLATES.map((t) => ({
            "@type": "WebPage",
            name: t.name,
            url: `${SITE.url}/templates/${t.slug}`,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "Templates", path: "/templates" },
        ])}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Templates" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
            Eight proposal structures, written for eight kinds of work
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            Each template has its own section order, default deliverables and exclusion list. They
            are starting points, not finished legal documents. Read every line before you send.
          </p>
        </div>
      </div>

      <section className="shell py-12">
        <ul className="reveal grid gap-4 sm:grid-cols-2">
          {TEMPLATES.map((t) => (
            <li
              key={t.slug}
              className={`card flex flex-col border-l-2 p-6 ${TONE[categoryTone(t.category)].border}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`rounded-pill border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${TONE[categoryTone(t.category)].badge}`}
                >
                  {t.category}
                </span>
                <span className="text-[11px] text-text-faint">
                  {t.sectionPlan.length} sections · {t.layout}
                </span>
              </div>
              <h2 className="mt-2 text-lg font-semibold tracking-tight">
                <Link href={`/templates/${t.slug}`} className="hover:text-accent-strong">
                  {t.name}
                </Link>
              </h2>
              <p className="mt-1 text-[13px] leading-6 text-text-muted">{t.summary}</p>
              <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-[12px]">
                <div>
                  <dt className="text-text-faint">Sections</dt>
                  <dd className="tabular font-medium">{t.sectionPlan.length}</dd>
                </div>
                <div>
                  <dt className="text-text-faint">Deliverables</dt>
                  <dd className="tabular font-medium">{t.deliverables.length}</dd>
                </div>
                <div>
                  <dt className="text-text-faint">Revisions</dt>
                  <dd className="tabular font-medium">{t.revisionRounds}</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/templates/${t.slug}`} className="btn btn-ghost !min-h-9 !py-1.5 text-[12px]">
                  Read and preview
                </Link>
                <Link
                  href={`/app/proposals/new?template=${t.slug}`}
                  className="btn btn-primary !min-h-9 !py-1.5 text-[12px]"
                >
                  Use it
                  <IconArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pb-16">
        <div className="rounded-card border border-line bg-surface-sunken p-6 sm:p-8">
          <SectionHead
            eyebrow="How to choose"
            title="Pick the closest structure, then cut"
            lead="A template is a starting outline. It is faster to remove a section than to invent one. If two templates fit, pick the one with the scope list closest to your work."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["Build a site", "Website design or WordPress development. Choose WordPress when the client must edit content."],
              ["Produce assets", "Video editing, graphic design or logo design. Price counted units, not unlimited output."],
              ["Run a programme", "Social media, SEO or branding. Use a retainer structure with a monthly deliverable list."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-lg border border-line bg-white p-4">
                <p className="text-[13px] font-semibold">{title}</p>
                <p className="mt-1 text-[12px] leading-5 text-text-muted">{body}</p>
              </div>
            ))}
          </div>
          <ButtonLink href="/app/proposals/new" className="mt-6">
            Start with a template
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
