"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  COUNTRY_LOCALES,
  LOCALE_COPY,
  getCountryLocale,
} from "@/lib/international";

const COOKIE = "sp-locale";

/**
 * Country & language selector. Every option is a plain link, so the menu is
 * fully crawlable and works without JavaScript. Choosing one stores a
 * preference cookie for next time — the site never redirects by IP address.
 */
export function LocaleSwitcher() {
  const [open, setOpen] = useState(false);
  const [stored, setStored] = useState<string | null>(null);
  const pathname = usePathname() ?? "/";
  const ref = useRef<HTMLDivElement>(null);

  const firstSegment = pathname.split("/").filter(Boolean)[0] ?? "";
  const current = getCountryLocale(firstSegment);
  const active = current ?? getCountryLocale(stored ?? "");

  useEffect(() => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
    if (match) setStored(decodeURIComponent(match[1]));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const label = active ? `${active.localName} · ${active.locale}` : "English · Global";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="btn btn-ghost hidden lg:inline-flex"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        <Globe className="h-4 w-4" aria-hidden />
        <span>{label}</span>
        <span aria-hidden="true" className="text-[10px]">▾</span>
        <span className="sr-only">Choose country and language</span>
      </button>

      {open ? (
        <div className="absolute end-0 top-full z-50 mt-2 w-[min(92vw,560px)] rounded-card border border-line bg-white p-4 shadow-xl">
          <ul className="grid max-h-[60vh] grid-cols-2 gap-x-4 overflow-y-auto sm:grid-cols-3" role="list">
            {COUNTRY_LOCALES.map((c) => (
              <li key={c.code}>
                <Link
                  href={`/${c.code}`}
                  lang={c.locale}
                  dir={c.dir}
                  aria-current={active?.code === c.code ? "true" : undefined}
                  className="block rounded px-2 py-1.5 text-sm text-text-muted hover:bg-surface-sunken hover:text-text"
                  onClick={() => {
                    document.cookie = `${COOKIE}=${c.code}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
                    setOpen(false);
                  }}
                >
                  <span className="font-medium text-text">{c.localName}</span>{" "}
                  <span className="text-text-faint">{c.locale}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/"
                className="block rounded px-2 py-1.5 text-sm text-text-muted hover:bg-surface-sunken hover:text-text"
                onClick={() => {
                  document.cookie = `${COOKIE}=; path=/; max-age=0; SameSite=Lax`;
                  setOpen(false);
                }}
              >
                <span className="inline-flex items-center gap-1.5 font-medium text-text"><Globe className="h-3.5 w-3.5" aria-hidden /> Global</span>{" "}
                <span className="text-text-faint">en</span>
              </Link>
            </li>
          </ul>
          <p className="mt-3 border-t border-line pt-3 text-[12px] leading-5 text-text-faint">
            {LOCALE_COPY.en.worldwideNote}
          </p>
        </div>
      ) : null}
    </div>
  );
}
