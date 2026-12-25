import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, ButtonLink, JsonLd, SectionHead, breadcrumbLd } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About ScopePilot AI",
  description:
    "Why ScopePilot AI exists, who it is for, what it does not claim, and how the product is built and documented.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About ScopePilot AI",
          url: `${SITE.url}/about`,
          description: SITE.description,
        }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "" },
          { name: "About", path: "/about" },
        ])}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-12">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
          <h1 className="display mt-4 max-w-3xl text-4xl sm:text-5xl">
            Built for the part of freelancing nobody enjoys
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-7 text-text-muted">
            ScopePilot AI exists because good designers and editors lose money on work they never
            agreed to do. The product is a writing and pricing workspace, not a chatbot.
          </p>
        </div>
      </div>

      <section className="shell grid max-w-5xl gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="doc-prose max-w-prose">
          <h2>Why we started</h2>
          <p>
            Freelance proposals fail in predictable ways. The scope is a paragraph. Revisions are
            unlimited in practice. The price appears after nine pages of studio history. The client
            asks for “one more small thing” and the freelancer says yes to keep the relationship.
          </p>
          <p>
            Proposal software usually solves the design problem. It gives you a template, an
            e-signature and an analytics view. It rarely solves the boundary problem. We think the
            boundary is the product.
          </p>
          <p>
            So ScopePilot is built around four lists: included work, excluded work, paid revisions and
            change requests. The editor, the pricing calculator and the templates all serve those
            lists.
          </p>

          <h2>Who it is for first</h2>
          <p>
            The first release is tuned for web designers and video editors. Those two kinds of work
            have countable deliverables, clear revision loops and frequent scope arguments. Graphic
            designers, social media managers, SEO consultants and small studios are next.
          </p>

          <h2>What we do not claim</h2>
          <ul>
            <li>We do not publish customer counts, ratings or close rates we cannot verify.</li>
            <li>We do not show testimonials or customer logos in this build.</li>
            <li>We do not promise search rankings, AI citations or advertising approval.</li>
            <li>We do not provide legal, tax or accounting advice.</li>
          </ul>

          <h2>How the product is built</h2>
          <p>
            The application is a single Next.js codebase with server-rendered public pages and a
            client workspace. Proposal data lives in the browser in this build. AI calls go through a
            server route with input validation, output validation and rate limiting, and the provider
            can be changed behind one adapter.
          </p>
          <p>
            The research, strategy, architecture and security decisions are written down in the
            repository's docs folder, with sources and dates. Read the{" "}
            <Link href="/editorial">editorial policy</Link> for how content is written.
          </p>

          <h2>The humans behind it</h2>
          <p>
            ScopePilot is made by a small team, not a content farm. Every guide is written and
            reviewed by a person, then dated. If a page cannot say something useful, we do not
            publish it — that is why there are eleven guides and not eleven hundred.
          </p>
          <p>
            The same care goes into the product. Prices, tax notes and country details are checked
            by hand against sources, with the date shown on the page. No page exists just to chase
            a search query.
          </p>
          <p className="note-hand">
            Spot a mistake anywhere on this site? Tell us — a human will read it, fix it, and update
            the date. That is the whole quality system.
          </p>
          <figure className="my-6">
            <Image
              src="/images/humans-desk.jpg"
              alt="A person working at a laptop, seen through a glass wall covered in sticky notes"
              width={1200}
              height={675}
              sizes="(max-width: 1024px) 100vw, 640px"
              className="h-auto w-full rounded-card border border-line"
            />
            <figcaption className="mt-2 text-[12px] leading-5 text-text-faint">
              Scope lists usually start as sticky notes. Photo via Unsplash.
            </figcaption>
          </figure>

          <h2>Contact</h2>
          <p>
            Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. For product questions, start with
            the <Link href="/help">help center</Link>.
          </p>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="text-[13px] font-semibold">At a glance</h2>
            <dl className="mt-3 space-y-2.5 text-[13px]">
              {[
                ["Product", "Proposal workspace for freelancers"],
                ["Started", SITE.founded],
                ["First niches", "Web design, video editing"],
                ["Build", "Next.js, TypeScript, local-first data"],
                ["Pricing", "Free now, paid plans planned"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-text-faint">{k}</dt>
                  <dd className="mt-0.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-card border border-[#d5e0d9] bg-accent-soft/60 p-5">
            <p className="text-[13px] font-semibold text-accent-strong">Read the research</p>
            <p className="mt-1 text-[12px] leading-5 text-text-muted">
              The competitor analysis, product strategy and technical architecture are in the
              repository, with source links and dates.
            </p>
            <ButtonLink href="/templates" variant="ghost" className="mt-3 !min-h-9 !py-1.5 text-[12px]">
              See the templates
            </ButtonLink>
          </div>
        </aside>
      </section>

      <section className="border-t border-line bg-surface-sunken py-12">
        <div className="shell max-w-3xl">
          <SectionHead
            eyebrow="Principles"
            title="Four rules the product follows"
            lead="These are constraints, not slogans. They decide what we do not build."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["No fake proof", "No invented reviews, logos, statistics or trust badges."],
              ["No dark patterns", "No fake urgency, hidden renewal or confusing cancellation."],
              ["No silent AI", "Every generated result says whether a model or rules produced it."],
              ["No vague scope", "Every template pushed the user toward counted deliverables."],
            ].map(([t, b]) => (
              <li key={t} className="card p-4">
                <p className="text-[13px] font-semibold">{t}</p>
                <p className="mt-1 text-[12px] leading-5 text-text-muted">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
