import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Editorial policy",
  description:
    "How ScopePilot AI writes and reviews its guides: authorship, review dates, sourcing, corrections and the use of AI.",
  path: "/editorial",
});

export default function EditorialPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "" }, { name: "Editorial policy", path: "/editorial" }])} />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Editorial policy" }]} />
          <h1 className="display mt-4 text-4xl">Editorial policy</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            These rules apply to every guide and template page we publish.
          </p>
        </div>
      </div>
      <article className="shell doc-prose max-w-prose py-10">
        <h2>Who writes the content</h2>
        <p>
          Guides are written by the team that builds the product. The author line on each guide names
          the group, not a person, because the team is small and shared. We will add named authors
          with biographies when the team grows.
        </p>

        <h2>Review and dates</h2>
        <p>
          Every guide shows a last updated date. We review guides when the product changes, when a
          reader reports an error, or when a relevant rule changes. A date means we read the page
          again, not that we changed a word.
        </p>

        <h2>Sourcing</h2>
        <p>
          We do not publish market statistics we cannot source. Where a claim depends on an external
          fact, the source and the date are recorded in the repository research documents. Product
          pages describe what the product does, and we test that it does it.
        </p>

        <h2>AI use</h2>
        <p>
          We may use AI tools to draft or edit text. A person edits and approves every published page.
          We do not publish automatically generated pages at scale, and we do not create near-identical
          pages to capture search queries.
        </p>

        <h2>No invented proof</h2>
        <p>
          We do not use invented testimonials, customer logos, review scores, certifications or trust
          badges. If we show a review later, it will be real, attributed and verifiable.
        </p>

        <h2>Corrections</h2>
        <p>
          If you find an error, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We correct the
          page and, where the change is substantial, note it at the bottom of the page.
        </p>

        <h2>Advertising and independence</h2>
        <p>
          Advertising, when enabled, is separate from editorial content and labelled. Advertisers do
          not review or approve guides. We do not place advertising inside the proposal editor or next
          to critical action buttons.
        </p>
        <p className="note-hand">
          — The ScopePilot editorial team. A person wrote this policy, and a person will answer
          your correction email.
        </p>
      </article>
    </>
  );
}
