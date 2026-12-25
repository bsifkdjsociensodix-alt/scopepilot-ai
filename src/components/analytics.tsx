"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { CONSENT_EVENT, readConsent } from "@/lib/consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Google Analytics 4, loaded only after consent and only when
 * NEXT_PUBLIC_GA_ID is set. The measurement id is public by design; no
 * server secret is ever involved. Page views are sent manually so SPA
 * navigations count once each.
 */
export function Analytics({ gaId }: { gaId?: string }) {
  const pathname = usePathname();
  const loaded = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    if (!gaId || !/^G-[A-Z0-9]+$/i.test(gaId)) return;

    const load = () => {
      if (loaded.current) return;
      loaded.current = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = (...args: unknown[]) => {
        window.dataLayer?.push(args);
      };
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);
      window.gtag("js", new Date());
      window.gtag("config", gaId, { send_page_view: false });
      window.gtag("event", "page_view", { page_path: window.location.pathname });
      first.current = false;
    };

    if (readConsent() === "all") load();
    const onConsent = () => {
      if (readConsent() === "all") load();
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, [gaId]);

  useEffect(() => {
    if (!loaded.current || first.current || !window.gtag || !gaId) return;
    window.gtag("event", "page_view", { page_path: pathname });
  }, [pathname, gaId]);

  return null;
}
