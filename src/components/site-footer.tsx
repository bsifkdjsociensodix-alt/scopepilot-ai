import Link from "next/link";
import { COUNTRY_LOCALES } from "@/lib/international";
import { FOOTER_GROUPS, SITE } from "@/lib/site";
import { IconLogo } from "./icons";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-line bg-surface-sunken">
      <div className="gradient-rule absolute inset-x-0 top-0 h-0.5" aria-hidden="true" />
      <div className="shell py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="logo-badge">
                <IconLogo className="h-5 w-5" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{SITE.name}</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-text-muted">
              A proposal workspace for freelancers and creative studios. Clear scope, fair price,
              fewer surprises.
            </p>
            <p className="note-hand mt-3 text-[13px] leading-6 text-text-muted">
              Written, built and argued over by humans.
            </p>
            <p className="mt-4 text-[13px] text-text-faint">
              <a href={`mailto:${SITE.email}`} className="link-underline hover:text-text">
                {SITE.email}
              </a>
            </p>
          </div>
          {FOOTER_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-text-faint">
                {group.title}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-underline text-sm text-text-muted hover:text-text"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <nav aria-label="Countries and languages" className="mt-12 border-t border-line pt-6">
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
        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Built and maintained in the open.
          </p>
          <p>
            ScopePilot AI is a trading name for this project. No customer counts, reviews or
            certifications are claimed on this site.
          </p>
        </div>
      </div>
    </footer>
  );
}
