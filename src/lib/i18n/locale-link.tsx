"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { localizeHref, stripLocaleFromPathname } from "@/lib/i18n/navigation";
import { useLocale } from "@/lib/i18n/locale-context";
import type { Locale } from "@/lib/i18n/locales";
import { isLocale } from "@/lib/i18n/locales";
import articleLocaleMap from "@/lib/article-locale-map.json";
import articleListingCounts from "@/lib/article-listing-counts.json";
import { poradnaPageCount } from "@/lib/poradna-pagination";
import { localesForConstrainedPath } from "@/lib/locale-constrained-paths";

type Props = {
  href: string;
} & Omit<React.ComponentProps<typeof Link>, "href">;

const poradnaArticlePattern = /^\/poradna\/([^/]+)\/?$/;

function localesForArticleSlug(slug: string): Locale[] | null {
  const locales = (articleLocaleMap as Record<string, string[]>)[slug];
  if (!locales?.length) return null;
  return locales.filter((value): value is Locale => isLocale(value));
}

export function LocaleLink({ href, prefetch = false, ...props }: Props) {
  const locale = useLocale();
  return <Link href={localizeHref(href, locale)} prefetch={prefetch} {...props} />;
}

export function useLocalizedPathname(): string {
  const pathname = usePathname();
  return stripLocaleFromPathname(pathname);
}

function listenForContactChanges(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("hashchange", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("hashchange", notify);
  };
}

function contactSuffix() {
  const { pathname, search, hash } = window.location;
  if (!/^\/(?:de\/|en\/)?kontakt\/?$/.test(pathname)) return "";
  const params = new URLSearchParams(search);
  const selected = new URLSearchParams();
  for (const key of ["service", "services", "category", "sector", "message"]) {
    const value = params.get(key);
    if (value) selected.set(key, value);
  }
  return (selected.size ? "?" + selected : "") + (hash === "#poptavkovy-formular" ? hash : "");
}

export function useLocaleSwitchHref(targetLocale: Locale): string {
  const pathname = useLocalizedPathname();
  const suffix = useSyncExternalStore(listenForContactChanges, contactSuffix, () => "");
  if (/^\/kontakt\/?$/.test(pathname)) return localizeHref(pathname, targetLocale) + suffix;
  const listingPage = pathname.match(/^\/poradna\/strana\/(\d+)\/?$/);
  if (listingPage && Number(listingPage[1]) > poradnaPageCount(articleListingCounts[targetLocale])) {
    return localizeHref("/poradna", targetLocale);
  }
  const pageLocales = localesForConstrainedPath(pathname);
  if (pageLocales && !pageLocales.includes(targetLocale)) {
    return localizeHref("/sluzby", targetLocale);
  }
  const match = pathname.match(poradnaArticlePattern);

  if (match) {
    const slug = decodeURIComponent(match[1]);
    const availableLocales = localesForArticleSlug(slug);
    if (availableLocales && !availableLocales.includes(targetLocale)) {
      return localizeHref("/poradna", targetLocale);
    }
  }

  return localizeHref(pathname, targetLocale);
}
