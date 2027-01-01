import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import Link from "next/link";
import { AdSlot, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Scope of work generator: counted deliverables, free",
  description:
    "Turn a project title and a list of deliverables into a written scope statement with an out-of-scope clause. Runs in demo mode by default and labels its output.",
  path: "/tools/scope-generator",
});

export default function ScopeGeneratorPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Scope of work generator",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Turn a project title and a list of deliverables into a scope statement with an out-of-scope clause.",
            url: `${SITE.url}/tools/scope-generator`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          breadcrumbLd([
            { name: "Home", path: "" },
            { name: "Free tools", path: "/tools" },
            { name: "Scope generator", path: "/tools/scope-generator" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What does the scope generator produce?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A written scope statement built from your project title and your deliverables list, including an out-of-scope clause. The text is editable before you copy it into a proposal.",
                },
              },
              {
                "@type": "Question",
                name: "Is the scope generator free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. It runs in demo mode and labels its output. Nothing you type is stored on a server.",
                },
              },
              {
                "@type": "Question",
                name: "How is a counted scope different from a paragraph?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A list defines work line by line, so both sides can see what is included and what counts as extra. A paragraph describes intent and leaves room for interpretation, which is the usual source of scope creep.",
                },
              },
            ],
          },
        ]}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/tools", label: "Free tools" },
              { label: "Scope generator" },
            ]}
          />
          <h1 className="display mt-4 text-4xl">Scope generator</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            Write the list first. The clause that limits the work comes from your list, not from a
            paragraph you write from scratch.
          </p>
        </div>
      </div>
      <section className="shell py-10">
        <AiTool task="scope" />
      </section>
      <section className="border-t border-line bg-surface-sunken py-10">
        <div className="shell grid gap-8 lg:grid-cols-[1fr_300px]">
          <div className="doc-prose max-w-prose">
            <h2>Why a list beats a paragraph</h2>
            <p>
              A paragraph describes intent. A list defines work. When a client asks for something
              new, a list lets both sides see whether it was already there. A paragraph invites
              interpretation.
            </p>
            <p>
              Add an exclusion line for every assumption you made. Third-party costs, client-supplied
              assets and work outside the named channels are the usual gaps. If you want a starting
              structure, the{" "}
              <Link
                href="/resources/scope-of-work-examples"
                className="font-medium text-accent-strong underline underline-offset-2 hover:text-text"
              >
                three worked scope examples
              </Link>{" "}
              show counted scopes for a website, a logo package and a video retainer.
            </p>
          </div>
          <AdSlot />
        </div>
      </section>
      <section className="shell py-10">
        <div className="doc-prose max-w-prose">
          <h2>Scope generator questions</h2>
          <h3>What does the scope generator produce?</h3>
          <p>
            A written scope statement built from your project title and your deliverables list,
            including an out-of-scope clause. The text is editable before you copy it into a
            proposal.
          </p>
          <h3>Is the scope generator free?</h3>
          <p>
            Yes. It runs in demo mode and labels its output. Nothing you type is stored on a
            server.
          </p>
          <h3>How is a counted scope different from a paragraph?</h3>
          <p>
            A list defines work line by line, so both sides can see what is included and what
            counts as extra. A paragraph describes intent and leaves room for interpretation,
            which is the usual source of scope creep.
          </p>
        </div>
      </section>
    </>
  );
}
