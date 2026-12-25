"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { COUNTRY_LOCALES } from "@/lib/international";
import { NAV, SITE } from "@/lib/site";
import { IconLogo } from "./icons";
import { LocaleSwitcher } from "./locale-switcher";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-[color-mix(in_srgb,white_92%,transparent)] backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${SITE.name} home`}>
          <span className="logo-badge">
            <IconLogo className="h-5 w-5" />
          </span>
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight">
            {SITE.name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Link href="/app" className="btn btn-ghost hidden lg:inline-flex">
            Open workspace
          </Link>
          <Link href="/app/proposals/new" className="btn btn-primary hidden sm:inline-flex">
            New proposal
          </Link>
          <button
            type="button"
            className="btn btn-ghost lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-white lg:hidden">
          <nav aria-label="Mobile" className="shell flex flex-col py-3">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link py-2.5">
                {item.label}
              </Link>
            ))}
            <Link href="/countries" className="nav-link py-2.5">
              <Globe className="-mt-0.5 inline h-4 w-4" aria-hidden /> Countries &amp; languages
            </Link>
            <div className="border-t border-line py-3">
              <p className="px-1 pb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-text-faint">
                <Globe className="-mt-0.5 inline h-3.5 w-3.5" aria-hidden /> Country &amp; language
              </p>
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {COUNTRY_LOCALES.map((c) => (
                  <Link
                    key={c.code}
                    href={`/${c.code}`}
                    lang={c.locale}
                    dir={c.dir}
                    className="shrink-0 rounded-pill border border-line px-3 py-1.5 text-sm text-text-muted"
                  >
                    {c.localName}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
              <Link href="/app" className="btn btn-ghost">
                Workspace
              </Link>
              <Link href="/app/proposals/new" className="btn btn-primary">
                New proposal
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
