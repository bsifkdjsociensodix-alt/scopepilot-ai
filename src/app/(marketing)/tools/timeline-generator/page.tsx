import type { Metadata } from "next";
import { AiTool } from "@/components/ai-tool";
import { Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Project timeline generator: milestones with review points",
  description:
    "Build a four-phase project timeline from your deliverables and week count, with a clear review point and handover step.",
  path: "/tools/timeline-generator",
});

export default function TimelineGeneratorPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Project timeline generator",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "Build a four-phase project timeline from deliverables and week count, with a review point and handover step.",
            url: `${SITE.url}/tools/timeline-generator`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          breadcrumbLd([
            { name: "Home", path: "" },
            { name: "Free tools", path: "/tools" },
            { name: "Timeline generator", path: "/tools/timeline-generator" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What does the timeline generator produce?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Four phases — discovery and kickoff, core production, review and revisions, and delivery and handover — placed across your week count, with a review point before handover. You can copy the numbered timeline into a proposal.",
                },
              },
            {
                "@type": "Question",
                name: "Is the timeline generator free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. It runs in demo mode in your browser session and labels its output. Nothing you type is stored on a server.",
                },
              },
            {
                "@type": "Question",
                name: "How do I use the timeline so the project stays on schedule?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Tie each phase to a milestone payment and give every review a working-day window. State in the proposal that the timeline moves if feedback arrives late — most late projects are late at the review step, not the production step.",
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
      <section className="shell py-10">
        <div className="doc-prose max-w-prose">
          <h2>Timeline generator questions</h2>
          <h3>What does the timeline generator produce?</h3>
          <p>Four phases — discovery and kickoff, core production, review and revisions, and delivery and handover — placed across your week count, with a review point before handover. You can copy the numbered timeline into a proposal.</p>
          <h3>Is the timeline generator free?</h3>
          <p>Yes. It runs in demo mode in your browser session and labels its output. Nothing you type is stored on a server.</p>
          <h3>How do I use the timeline so the project stays on schedule?</h3>
          <p>Tie each phase to a milestone payment and give every review a working-day window. State in the proposal that the timeline moves if feedback arrives late — most late projects are late at the review step, not the production step.</p>
        </div>
      </section>
    </>
  );
}
