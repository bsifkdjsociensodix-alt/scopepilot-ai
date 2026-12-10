import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import { AdSlot, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Project scope generator",
  description:
    "Turn a project title and a list of deliverables into a written scope statement with an out-of-scope clause. Runs in demo mode by default and labels its output.",
  alternates: { canonical: "/tools/scope-generator" },
};

export default function ScopeGeneratorPage() {
  return (
    <>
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
              assets and work outside the named channels are the usual gaps.
            </p>
          </div>
          <AdSlot />
        </div>
      </section>
    </>
  );
}
