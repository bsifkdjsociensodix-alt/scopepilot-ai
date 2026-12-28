"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AdsterraReferral } from "./adsterra-referral";

/**
 * Delayed referral popup: 12 seconds after a marketing page opens, the
 * Adsterra referral banner appears centered on screen. Shown once per
 * browser session (sessionStorage), dismissible via the close button,
 * Escape key, or backdrop click. Mounted only in the marketing layout,
 * so the workspace never sees it; leaving the marketing section before
 * the delay elapses cancels the timer.
 */
const DELAY_MS = 12_000;
const SESSION_KEY = "sp-referral-popup-shown";

export function ReferralPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      // Session storage unavailable (e.g. private mode): still show once.
    }
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage failures; the popup simply may repeat next load.
      }
      setOpen(true);
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Advertisement"
      onClick={() => setOpen(false)}
    >
      <div className="relative w-full max-w-[340px]" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close advertisement"
          className="absolute -right-3 -top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-black shadow-md hover:bg-surface-sunken"
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>
        <div className="rounded-card bg-surface p-4 shadow-xl">
          <p className="pb-3 text-center text-[11px] uppercase tracking-[0.12em] text-text-muted">
            Advertisement
          </p>
          <AdsterraReferral />
        </div>
      </div>
    </div>
  );
}
