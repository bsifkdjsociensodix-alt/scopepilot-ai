import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description:
    "Contact the ScopePilot AI team by email. Product questions, bug reports, privacy requests and press.",
  path: "/contact",
});

const TOPICS = [
  {
    title: "Product questions",
    body: "How the builder, pricing model or templates work.",
    subject: "Question about ScopePilot",
  },
  {
    title: "Bug report",
    body: "Something broke. Include the browser, the page and the steps.",
    subject: "Bug report",
  },
  {
    title: "Privacy request",
    body: "A question about browser storage, the AI route or this policy.",
    subject: "Privacy request",
  },
  {
    title: "Press and partnerships",
    body: "Editorial requests, integrations or template collaborations.",
    subject: "Partnership",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact ScopePilot AI",
          url: `${SITE.url}/contact`,
          description: "Contact details and support topics for ScopePilot AI.",
        }}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
          <h1 className="display mt-4 text-4xl">Contact</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            Email is the only support channel in this build. There is no ticket system and no live
            chat. We answer in the order messages arrive.
          </p>
          <p className="note-hand mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">
            A real person reads this inbox — no ticket bot and no auto-reply script. When things
            are busy it may take a few days, but every message gets a human answer.
          </p>
        </div>
      </div>

      <section className="shell grid max-w-5xl gap-8 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="card h-fit p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-faint">
            Email
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-2 block break-all text-xl font-semibold tracking-tight text-accent-strong hover:underline"
          >
            {SITE.email}
          </a>
          <p className="mt-3 text-[13px] leading-6 text-text-muted">
            To get a useful answer, include the page, your browser and what you expected to happen.
            Do not send passwords, API keys or client personal data.
          </p>
          <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[13px]">
            <div className="flex justify-between gap-3">
              <dt className="text-text-faint">Reply time</dt>
              <dd>1–3 working days</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-text-faint">Support hours</dt>
              <dd>Monday to Friday</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-text-faint">Languages</dt>
              <dd>English</dd>
            </div>
          </dl>
          <p className="mt-4 rounded-md bg-surface-sunken px-3 py-2 text-[12px] leading-5 text-text-muted">
            This build has no contact form database. A form would need a backend and a spam control
            before it could work, so we use email instead.
          </p>
          <figure className="mt-5">
            <Image
              src="/images/human-note.jpg"
              alt="A hand writing on a pink sticky note next to a laptop"
              width={1200}
              height={1013}
              sizes="(max-width: 1024px) 100vw, 420px"
              className="h-auto w-full rounded-lg border border-line"
            />
            <figcaption className="mt-2 text-[12px] leading-5 text-text-faint">
              Every email starts as a note like this. Photo via Unsplash.
            </figcaption>
          </figure>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {TOPICS.map((t) => (
            <a
              key={t.title}
              href={`mailto:${SITE.email}?subject=${encodeURIComponent(t.subject)}`}
              className="card p-5 hover:bg-surface-sunken"
            >
              <p className="text-[13px] font-semibold">{t.title}</p>
              <p className="mt-1 text-[12px] leading-5 text-text-muted">{t.body}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-accent-strong">
                Write an email
              </p>
            </a>
          ))}
          <div className="card p-5 sm:col-span-2">
            <p className="text-[13px] font-semibold">Before you write</p>
            <ul className="mt-2 space-y-1.5 text-[12px] leading-5 text-text-muted">
              <li>
                Pricing and plan questions: read the <Link href="/pricing" className="text-accent-strong underline">pricing page</Link> first.
              </li>
              <li>
                Setup questions: the <Link href="/help" className="text-accent-strong underline">help center</Link> covers the builder, pricing, export and data storage.
              </li>
              <li>
                Billing: no paid plan is on sale in this build, so no charge can be made.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
