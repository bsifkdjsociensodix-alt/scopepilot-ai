import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Project timeline generator",
  description:
    "Build a four-phase project timeline from your deliverables and week count, with a clear review point and handover step.",
  alternates: { canonical: "/tools/timeline-generator" },
};

export default function TimelineGeneratorPage() {
  return (
    <>
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/tools", label: "Free tools" },
              { label: "Timeline generator" },
            ]}
          />
          <h1 className="display mt-4 text-4xl">Timeline generator</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            A timeline without approval points is a wish. This tool builds phases around review and
            handover, then you set the dates.
          </p>
        </div>
      </div>
      <section className="shell py-10">
        <AiTool task="timeline" />
      </section>
      <section className="border-t border-line bg-surface-sunken py-10">
        <div className="shell doc-prose max-w-prose">
          <h2>Build in feedback time</h2>
          <p>
            Most late projects are late at the review step, not the production step. Give each review
            a working-day window and state that the timeline moves if feedback arrives late.
          </p>
          <p>
            Tie each phase to a milestone payment. A phase with a payment has a finish line. A phase
            without one drifts.
          </p>
        </div>
      </section>
    </>
  );
}
