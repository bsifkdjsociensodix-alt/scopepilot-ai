import Link from "next/link";
import type { Metadata } from "next";
import { IconArrow } from "@/components/icons";
import { TEMPLATES } from "@/lib/templates";

export const metadata: Metadata = { title: "Templates" };

export default function AppTemplatesPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <p className="eyebrow text-text-faint">Templates</p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight">Template library</h1>
      <p className="mt-1 max-w-2xl text-sm text-text-muted">
        Each template brings its own section order and default scope list. Start here, then edit
        every line in the builder.
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {TEMPLATES.map((t) => (
          <li key={t.slug} className="card flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.12em] text-text-faint">
                {t.category}
              </span>
              <span className="text-[11px] text-text-faint">{t.layout}</span>
            </div>
            <h2 className="mt-2 text-[15px] font-semibold">{t.name}</h2>
            <p className="mt-1.5 flex-1 text-[13px] leading-6 text-text-muted">{t.summary}</p>
            <div className="mt-3 flex items-center gap-2">
              <Link
                href={`/app/proposals/new?template=${t.slug}`}
                className="btn btn-primary !min-h-9 !py-1.5 text-[13px]"
              >
                Use template
                <IconArrow />
              </Link>
              <Link
                href={`/templates/${t.slug}`}
                className="btn btn-ghost !min-h-9 !py-1.5 text-[13px]"
              >
                Preview
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
