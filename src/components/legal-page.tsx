import Link from "next/link";
import { Breadcrumbs, JsonLd } from "@/components/ui";
import { SITE } from "@/lib/site";

export type LegalSection = {
  heading: string;
  paras?: string[];
  bullets?: string[];
};

export function LegalPage({
  title,
  description,
  updated,
  intro,
  sections,
}: {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          description,
          url: `${SITE.url}/${title.toLowerCase().includes("privacy") ? "privacy" : ""}`,
          dateModified: updated,
          isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
        }}
      />
      <div className="border-b border-line bg-surface-sunken">
        <div className="shell py-10">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: title }]} />
          <h1 className="display mt-4 text-4xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-text-muted">{intro}</p>
          <p className="mt-3 text-[12px] text-text-faint">Last updated {updated}</p>
        </div>
      </div>
      <div className="shell grid max-w-4xl gap-8 py-10 lg:grid-cols-[1fr_200px] lg:items-start">
        <article className="doc-prose max-w-prose">
          {sections.map((s) => (
            <section key={s.heading} id={slugify(s.heading)}>
              <h2>{s.heading}</h2>
              {s.paras?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.bullets ? (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <p className="mt-8 text-[12px] leading-6 text-text-faint">
            Questions about this page: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. This page is
            a plain-language policy for a project in active development. It is not legal advice.
          </p>
        </article>
        <nav aria-label="On this page" className="hidden lg:block">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-faint">
            On this page
          </p>
          <ul className="mt-2 space-y-1.5">
            {sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slugify(s.heading)}`} className="text-[12px] leading-5 text-text-muted hover:text-text">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-line pt-3 text-[12px]">
            <Link href="/contact" className="text-accent-strong hover:underline">
              Contact us
            </Link>
          </p>
        </nav>
      </div>
    </>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
