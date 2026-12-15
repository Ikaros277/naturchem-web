import type { Locale } from "@/lib/i18n/locales";

/** Stránky, které mají záměrně jen ověřenou českou variantu. */
const localeAvailability: Record<string, readonly Locale[]> = {
  "/kariera": ["cs"],
  "/nastroje/pruvodce": ["cs"],
  "/nastroje/pruvodce-stacionarnim-zdrojem": ["cs"],
  "/nastroje/pruvodce-plynovou-kotelnou": ["cs"]
};

export function localesForConstrainedPath(pathname: string): readonly Locale[] | null {
  const normalized = pathname.replace(/\/$/, "") || "/";
  return localeAvailability[normalized] ?? null;
}
