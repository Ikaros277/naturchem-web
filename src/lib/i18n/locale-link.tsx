"use client";

import Link from "next/link";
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

export function useLocaleSwitchHref(targetLocale: Locale): string {
  const pathname = useLocalizedPathname();
  const listingPage = pathname.match(/^\/poradna\/strana\/(\d+)\/?$/);
  if (listingPage && Number(listingPage[1]) > poradnaPageCount(articleListingCounts[targetLocale])) {
    return localizeHref("/poradna", targetLocale);
  }
  const pageLocales = localesForConstrainedPath(pathname);
  if (pageLocales && !pageLocales.includes(targetLocale)) {
    return localizeHref(pathname.replace(/\/$/, "") === "/kariera" ? "/" : "/sluzby", targetLocale);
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
