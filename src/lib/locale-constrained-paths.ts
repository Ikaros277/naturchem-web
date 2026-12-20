import type { Locale } from "@/lib/i18n/locales";

/** Use only for routes that deliberately lack a translation. */
const localeAvailability: Record<string, readonly Locale[]> = {};

export function localesForConstrainedPath(pathname: string): readonly Locale[] | null {
  const normalized = pathname.replace(/\/$/, "") || "/";
  return localeAvailability[normalized] ?? null;
}
