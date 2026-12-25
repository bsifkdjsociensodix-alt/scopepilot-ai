"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  IconCalc,
  IconDoc,
  IconCheck,
  IconGrid,
  IconLayers,
  IconLogo,
  IconPen,
  IconUsers,
} from "./icons";

const LINKS = [
  { href: "/app", label: "Overview", icon: <IconGrid />, exact: true },
  { href: "/app/proposals", label: "Proposals", icon: <IconDoc /> },
  { href: "/app/clients", label: "Clients", icon: <IconUsers /> },
  { href: "/app/templates", label: "Templates", icon: <IconLayers /> },
  { href: "/app/tools", label: "Tools", icon: <IconPen /> },
  { href: "/app/seo", label: "SEO", icon: <IconCheck /> },
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-dvh bg-surface-sunken">
      <header className="sticky top-0 z-40 border-b border-line bg-ink-900 text-text-inverse">
        <div className="gradient-rule absolute inset-x-0 bottom-0" aria-hidden="true" />
        <div className="relative flex h-14 items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-md border border-[#2b3348] p-2 text-text-inverse md:hidden"
              aria-expanded={open}
              aria-controls="workspace-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close navigation" : "Open navigation"}</span>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
            <Link href="/app" className="flex items-center gap-2">
              <span className="text-[#9fb8ac]">
                <IconLogo className="h-6 w-6" />
              </span>
              <span className="hidden text-sm font-semibold min-[420px]:inline">ScopePilot</span>
            </Link>
            <span className="hidden rounded-pill border border-[#2b3348] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#9aa39e] sm:inline">
              Workspace
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="hidden text-[13px] text-[#9aa39e] hover:text-white sm:inline">
              Main site
            </Link>
            <Link href="/app/proposals/new" className="btn btn-primary !min-h-9 !py-1.5 text-[13px]">
              New proposal
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1400px]">
        <aside
          id="workspace-nav"
          className={`${open ? "block" : "hidden"} w-full shrink-0 border-b border-line bg-white md:block md:w-60 md:border-b-0 md:border-r`}
        >
          <nav aria-label="Workspace" className="sticky top-14 p-3">
            <ul className="space-y-1">
              {LINKS.map((link) => {
                const active = link.exact
                  ? pathname === link.href
                  : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "bg-accent-soft text-accent-strong"
                          : "text-text-muted hover:bg-surface-sunken hover:text-text"
                      }`}
                    >
                      <span className={active ? "text-accent-strong" : "text-text-faint"}>
                        {link.icon}
                      </span>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 rounded-lg border border-line bg-surface-sunken p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-text-faint">
                Storage
              </p>
              <p className="mt-1 text-[12px] leading-5 text-text-muted">
                Saved in this browser only. Export a PDF before you clear site data.
              </p>
            </div>
            <Link
              href="/tools/pricing-calculator"
              className="mt-3 flex items-center gap-2 rounded-md px-3 py-2 text-[13px] text-text-muted hover:bg-surface-sunken"
            >
              <IconCalc className="h-4 w-4 text-text-faint" />
              Pricing calculator
            </Link>
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="border-b border-line bg-[#fdf6e7] px-4 py-2 text-[12px] text-[#7a5306] sm:px-6">
            <strong className="font-semibold">Local workspace.</strong> Call data does not leave this
            browser. AI text is generated on the server and labelled demo or live.
          </div>
          <main id="main" className="px-4 py-6 sm:px-6 sm:py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
