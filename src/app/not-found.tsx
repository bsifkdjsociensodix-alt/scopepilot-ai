import Link from "next/link";
import { COUNTRY_LOCALES } from "@/lib/international";

const HELP_LINKS = [
  { href: "/", label: "Home" },
  { href: "/templates", label: "Proposal templates" },
  { href: "/tools", label: "Free tools" },
  { href: "/resources", label: "Guides" },
  { href: "/countries", label: "Countries & languages" },
  { href: "/help", label: "Help center" },
  { href: "/faq", label: "FAQ" },
];

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-5 py-16">
      <p className="eyebrow text-text-faint">404</p>
      <h1 className="display mt-2 text-4xl">That page is not here</h1>
      <p className="mt-3 text-[15px] leading-7 text-text-muted">
        The link may be old, or the page may have moved. The proposal workspace, templates,
        tools and guides are still available — start from one of these:
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {HELP_LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="btn btn-ghost">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Countries and languages" className="mt-10 border-t border-line pt-6">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-text-faint">
          Countries &amp; languages
        </h2>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
          {COUNTRY_LOCALES.map((c) => (
            <li key={c.code}>
              <Link
                href={`/${c.code}`}
                lang={c.locale}
                dir={c.dir}
                className="link-underline text-text-muted hover:text-text"
              >
                {c.localName}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
