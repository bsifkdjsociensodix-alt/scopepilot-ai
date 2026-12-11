import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "quiet";
  className?: string;
}) {
  const map = {
    primary: "btn btn-primary",
    ghost: "btn btn-ghost",
    quiet: "btn btn-quiet",
  } as const;
  return (
    <Link href={href} className={`${map[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow text-accent">{children}</p>;
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]">
        {title}
      </h2>
      {lead ? <p className="mt-3 text-[15px] leading-7 text-text-muted">{lead}</p> : null}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "positive" | "warning" | "accent";
}) {
  const tones = {
    neutral: "",
    positive: "text-[var(--positive)] bg-[#edf7f2] border-[#cfe9dd]",
    warning: "text-[var(--warning)] bg-[#fdf6e7] border-[#f2e2bf]",
    accent: "text-accent-strong bg-accent-soft border-[#dcd5fb]",
  } as const;
  return <span className={`badge ${tones[tone]}`}>{children}</span>;
}

/**
 * Advertising is off unless an approved AdSense client id is supplied at build
 * time. Editorial pages only. Never inside the app, editor or checkout flows.
 */
export function AdSlot({ label = "Advertisement" }: { label?: string }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  if (!client || !slot) return null;
  return (
    <aside
      className="my-10 rounded-card border border-line bg-surface-sunken p-4"
      aria-label="Advertisement"
    >
      <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-text-faint">{label}</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-text-faint">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-text">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-text-muted">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is escaped below to stop a </script> break-out.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** BreadcrumbList JSON-LD for a page path such as "/tools". */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function Divider() {
  return <hr className="border-line" />;
}

export function EmptyState({
  title,
  body,
  action,
  icon,
}: {
  title: string;
  body: string;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="rounded-card border border-dashed border-[var(--line-strong)] bg-surface px-6 py-12 text-center">
      {icon ? <div className="mx-auto mb-4 text-accent">{icon}</div> : null}
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text-muted">{body}</p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}
