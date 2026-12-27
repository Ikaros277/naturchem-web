"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { localizeHref, stripLocaleFromPathname } from "@/lib/i18n/navigation";
import { useLocale } from "@/lib/i18n/locale-context";
import { forkliftBrief, isForkliftBrief } from "@/lib/i18n/forklift-enquiry";
import type { Locale } from "@/lib/i18n/locales";
import { isLocale } from "@/lib/i18n/locales";
import articleLocaleMap from "@/lib/article-locale-map.json";
import articleListingCounts from "@/lib/article-listing-counts.json";
import { poradnaPageCount } from "@/lib/poradna-pagination";
import { localesForConstrainedPath } from "@/lib/locale-constrained-paths";
import { getSelectedDistrict } from "@/lib/south-bohemia-districts";

type Props = { href: string } & Omit<React.ComponentProps<"a">, "href"> &
  Pick<React.ComponentProps<typeof Link>, "prefetch" | "scroll">;

const poradnaArticlePattern = /^\/poradna\/([^/]+)\/?$/;

function localesForArticleSlug(slug: string): Locale[] | null {
  const locales = (articleLocaleMap as Record<string, string[]>)[slug];
  if (!locales?.length) return null;
  return locales.filter((value): value is Locale => isLocale(value));
}

export function LocaleLink({ href, prefetch = false, scroll, ...props }: Props) {
  const locale = useLocale();
  const url = localizeHref(href, locale);
  // Open the contact form in its own document so Back can trigger DraftGuard's
  // beforeunload warning. An in-app history traversal would skip it entirely.
  if (/^\/(?:en\/|de\/)?kontakt\/(?:[?#]|$)/.test(url)) {
    return <a href={url} {...props} />;
  }
  return <Link href={url} prefetch={prefetch} scroll={scroll} {...props} />;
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

function contactSuffix(source: Locale, target: Locale) {
  const { pathname, search, hash } = window.location;
  if (!/^\/(?:de\/|en\/)?kontakt\/?$/.test(pathname)) return "";
  const params = new URLSearchParams(search);
  const selected = new URLSearchParams();
  for (const key of ["service", "services", "category", "sector", "message"]) {
    const value = params.get(key);
    if (value) selected.set(key, value);
  }
  const district = params.get("district");
  if (isForkliftBrief(params, source)) selected.set("message", forkliftBrief[target]);
  if (district && getSelectedDistrict(params)) selected.set("district", district);
  return (selected.size ? "?" + selected : "") + (hash === "#poptavkovy-formular" ? hash : "");
}

export function useLocaleSwitchHref(targetLocale: Locale): string {
  const pathname = useLocalizedPathname();
  const locale = useLocale();
  const suffix = useSyncExternalStore(listenForContactChanges, () => contactSuffix(locale, targetLocale), () => "");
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
