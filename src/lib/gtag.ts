/**
 * GA4 – vlastní události jen s aktuálním souhlasem se statistikami.
 * Samotná přítomnost gtag není souhlas: fronta existuje už při bootstrapu
 * Consent Mode a po odvolání souhlasu může zůstat načtený Google tag.
 */
import { readCookieConsent } from "@/lib/cookie-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Never send free-form contact prefill as page metadata. Leave normal URLs alone. */
export function contactPageContext() {
  const result: { page_location?: string; page_referrer?: string } = {};
  function clean(raw: string | undefined) {
    if (!raw) return;
    try {
      const url = new URL(raw);
      if (!/^\/(?:de\/|en\/)?kontakt\/?$/.test(url.pathname)) return;
      const campaign = new URLSearchParams();
      for (const [key, value] of url.searchParams) {
        if (/^(utm_(source|medium|campaign|content|term|id)|gclid|msclkid)$/i.test(key)) campaign.set(key, value);
      }
      return url.origin + url.pathname + (campaign.size ? "?" + campaign.toString() : "");
    } catch { return; }
  }
  const current = typeof window !== "undefined" && clean(window.location?.href);
  const previous = typeof document !== "undefined" && clean(document.referrer);
  if (current) result.page_location = current;
  if (previous) result.page_referrer = previous;
  return result;
}

export function sendGtagEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  const consent = readCookieConsent();
  if (!consent?.statistics || !consent.updatedAt) return;
  try {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", eventName, { ...params, ...contactPageContext() });
  } catch {
    // An optional tracker must never turn an accepted inquiry into a form error.
  }
}
