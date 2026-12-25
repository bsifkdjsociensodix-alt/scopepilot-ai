/**
 * Consent state for analytics/advertising scripts.
 *
 * No tracking script loads until the visitor accepts. The choice is stored
 * in localStorage (never a cookie payload about identity) and can be changed
 * by clearing site data. When no analytics or ad client is configured the
 * banner does not appear at all.
 */
export const CONSENT_KEY = "scopepilot.consent.v1";
export const CONSENT_EVENT = "scopepilot:consent";

export type ConsentChoice = "all" | "essential";

export function parseConsent(value: unknown): ConsentChoice | null {
  return value === "all" || value === "essential" ? value : null;
}

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* storage unavailable: choice applies to this visit only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
}

/** True when a tracking stack is configured and therefore needs consent. */
export function trackingConfigured(gaId: string | undefined, adClient: string | undefined): boolean {
  return Boolean(gaId && /^G-[A-Z0-9]+$/i.test(gaId)) || Boolean(adClient);
}
