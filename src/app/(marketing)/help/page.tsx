import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Help center",
  description:
    "Answers about the proposal builder, pricing, templates, PDF export, AI demo mode and local data storage.",
  path: "/help",
});

const SECTIONS = [
  {
    id: "start",
    title: "Getting started",
    items: [
      {
        q: "Do I need an account?",
        a: "No. Open the workspace and start a proposal. This build has no sign-in step. Your work is stored in your browser.",
      },
      {
        q: "Where do I start if I have never written a proposal?",
        a: "Open the builder, choose the template closest to your work, then press “fill with example data” to see a complete document. Replace the example text with your own.",
      },
      {
        q: "Which niches are supported first?",
        a: "Website design and video editing have the most detailed templates. WordPress, graphic design, logo, social media, SEO and branding templates are also included.",
      },
    ],
  },
  {
    id: "builder",
    title: "Builder and editor",
    items: [
      {
        q: "Can I change a section after it is generated?",
        a: "Yes. Open the section in the Content tab, then edit the title, any paragraph, any bullet, or remove the section. You can reorder sections with the arrow buttons.",
      },
      {
        q: "Does it save automatically?",
        a: "Yes. Changes are written to this browser about half a second after you stop typing. The header shows Saving or Saved. There is also a Save now button.",
      },
      {
        q: "How do I export a PDF?",
        a: "Press Print / PDF in the editor. In the print dialog choose Save as PDF. The output uses the same layout as the preview and removes the editor controls.",
      },
      {
        q: "Can I add my logo?",
        a: "Not in this build. Logo upload needs private file storage and an approved provider. Theme colour and document structure work now.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing and tax",
    items: [
      {
        q: "Does the tool calculate tax?",
        a: "It multiplies the taxable amount by the rate you enter. It does not know tax rules, rates or exemptions. Use an accountant for your real obligations.",
      },
      {
        q: "What is the difference between fixed, hourly and milestone pricing?",
        a: "Fixed is one price for the scope. Hourly multiplies a rate by hours. Milestone splits the total across delivery points. You can switch at any time; the editor recalculates.",
      },
      {
        q: "Why does it show an effective hourly rate?",
        a: "A fixed price hides the hours. The effective rate shows what the price equals per hour. If that number is below your floor, change the scope or the price.",
      },
    ],
  },
  {
    id: "ai",
    title: "AI and demo mode",
    items: [
      {
        q: "Is a language model used by default?",
        a: "No. Demo mode uses fixed rules and always labels its output “demo rules — no model”. A site operator can add a server key to enable a live provider.",
      },
      {
        q: "Are my API keys visible in the browser?",
        a: "No. Provider keys are read only on the server. The browser calls a route on this site, and that route calls the provider.",
      },
      {
        q: "Is the generated text safe to send?",
        a: "No generated text should be sent without a read. Check every claim, number and clause. You are responsible for what you send to a client.",
      },
    ],
  },
  {
    id: "data",
    title: "Data and privacy",
    items: [
      {
        q: "Where is my proposal stored?",
        a: "In local storage in this browser, under one key. It is not uploaded. Clearing site data deletes it.",
      },
      {
        q: "Can I use it on two devices?",
        a: "Not with sync. Export a PDF on one device. A shared database and accounts are planned, not built.",
      },
      {
        q: "What data goes to the AI route?",
        a: "Only the fields in the tool form you submit. Your whole workspace is never sent. See the privacy policy for details.",
      },
    ],
  },
];

export default function HelpPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: SECTIONS.flatMap((s) =>
            s.items.map((i) => ({
              "@type": "Question",
              name: i.q,
              acceptedAnswer: { "@type": "Answer", text: i.a },
            })),
          ),
        }}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Help center" }]} />
          <h1 className="display mt-4 text-4xl">Help center</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            Answers for this build. If something is missing, email{" "}
            <a href={`mailto:${SITE.email}`} className="text-accent-strong underline">
              {SITE.email}
            </a>
            .
          </p>
          <nav aria-label="Help topics" className="mt-6 flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-pill border border-line bg-white px-3 py-1.5 text-[12px] font-medium text-text-muted hover:bg-surface-sunken"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="shell grid max-w-5xl gap-8 py-12 lg:grid-cols-[1fr_240px] lg:items-start">
        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-20">
              <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
              <div className="mt-3 divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
                {s.items.map((i) => (
                  <details key={i.q} className="px-5 py-4">
                    <summary className="cursor-pointer text-sm font-medium">{i.q}</summary>
                    <p className="mt-2 text-[13px] leading-6 text-text-muted">{i.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="card p-5">
          <p className="text-[13px] font-semibold">Guides</p>
          <ul className="mt-2 space-y-1.5 text-[12px]">
            <li>
              <Link href="/resources/proposal-checklist" className="text-accent-strong hover:underline">
                Proposal checklist
              </Link>
            </li>
            <li>
              <Link href="/resources/scope-creep" className="text-accent-strong hover:underline">
                Stopping scope creep
              </Link>
            </li>
            <li>
              <Link href="/resources/freelance-pricing" className="text-accent-strong hover:underline">
                Pricing new work
              </Link>
            </li>
          </ul>
          <p className="mt-4 border-t border-line pt-3 text-[13px] font-semibold">Legal</p>
          <ul className="mt-2 space-y-1.5 text-[12px]">
            <li><Link href="/privacy" className="text-accent-strong hover:underline">Privacy policy</Link></li>
            <li><Link href="/terms" className="text-accent-strong hover:underline">Terms</Link></li>
            <li><Link href="/cookies" className="text-accent-strong hover:underline">Cookies</Link></li>
            <li><Link href="/refund-policy" className="text-accent-strong hover:underline">Refunds</Link></li>
          </ul>
        </aside>
      </div>
    </>
  );
}
