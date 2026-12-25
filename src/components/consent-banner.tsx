"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, readConsent, saveConsent, type ConsentChoice } from "@/lib/consent";

/**
 * Consent banner. Rendered only when a tracking stack (GA4 or AdSense) is
 * configured AND the visitor has not made a choice yet. Essential-only is
 * always one click. See /cookies for details.
 */
export function ConsentBanner({ trackingEnabled }: { trackingEnabled: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!trackingEnabled) return;
    if (!readConsent()) setVisible(true);
    const onConsent = () => setVisible(false);
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, [trackingEnabled]);

  if (!visible) return null;

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/97 shadow-[0_-8px_30px_rgba(16,19,18,0.12)] backdrop-blur"
    >
      <div className="shell flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-6 text-text-muted">
          We use analytics and advertising cookies only with your permission. Essential storage
          (such as your saved proposals) always works. Read the{" "}
          <Link href="/cookies" className="link-underline font-medium text-text">
            cookie policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="btn btn-ghost" onClick={() => choose("essential")}>
            Essential only
          </button>
          <button type="button" className="btn btn-primary" onClick={() => choose("all")}>
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
