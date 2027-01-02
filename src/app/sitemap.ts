import type { MetadataRoute } from "next";
import { getArticles, getArticleSlugLocaleMap } from "@/lib/articles";
import { caseStudyCategories } from "@/lib/case-studies";
import { dedicatedServicePages } from "@/lib/dedicated-service-pages";
import {
  buildLocaleAlternatesLanguages,
  localizedCanonical
} from "@/lib/i18n/metadata-helpers";
import { locales, type Locale } from "@/lib/i18n/locales";
import { seoLandings } from "@/lib/seo-landings";
import { getAllSalesCategoryParams } from "@/lib/sales-categories";
import { pcfElettronicaProducts } from "@/lib/pcf-elettronica-catalog";
import { poradnaPageCount, poradnaPagePath } from "@/lib/poradna-pagination";
import { getPageContentRevision } from "@/lib/page-content-revisions";
import { careerOpenings, careerPagePath } from "@/lib/careers";
import { guides } from "@/lib/equipment-guides";
import { dutyGuidePath } from "@/lib/duty-guide-path";
import { sitemapNastrojePaths } from "@/lib/nastroje/catalog";

/** CMS publishing redeploys the site, so the sitemap remains static between deploys. */
export const revalidate = false;

const salesCategoryRoutes = getAllSalesCategoryParams().flatMap(({ brand, slug }) => [
  `/prodej/${brand}/${slug}`
]);

const salesRoutes = [
  "/prodej",
  "/prodej/pcf-elettronica",
  ...salesCategoryRoutes,
  ...pcfElettronicaProducts.map((product) => `/prodej/pcf-elettronica/${product.slug}`)
];

const routes = [
  "/",
  "/sluzby",
  "/sluzby/mereni-emisi",
  "/sluzby/pracovni-prostredi",
  "/sluzby/mereni-hluku",
  "/sluzby/rozptylove-studie",
  "/sluzby/hlukove-studie",
  "/sluzby/odborne-posudky",
  "/sluzby/provozni-rady",
  "/sluzby/ippc-integrovana-povoleni",
  "/sluzby/eia-oznameni-zameru",
  "/sluzby/ispop",
  "/sluzby/ghg-overovani",
  "/sluzby/eia-posudky-poradenstvi",
  "/sluzby/skoleni-chemicke-legislativy",
  "/sluzby/bezpecnostni-listy",
  "/sluzby/chemicke-latky",
  "/akreditace-autorizace-dokumenty",
  "/pristrojove-vybaveni",
  ...salesRoutes,
  ...guides.map(g => "/prodej/radce/" + g.slug),
  ...careerOpenings.map(job => careerPagePath + "/" + job.id),
  "/faq",
  "/o-spolecnosti-naturchem",
  "/proc-naturchem",
  "/reference",
  "/jihocesky-kraj",
  "/typicke-zakazky",
  "/provozy-a-technologie",
  "/provozy-a-technologie/lakovny",
  "/provozy-a-technologie/kotelny",
  "/provozy-a-technologie/svarovny",
  "/provozy-a-technologie/sklarstvi",
  "/provozy-a-technologie/odpady-recyklace",
  "/provozy-a-technologie/tepelna-cerpadla-vzt",
  "/provozy-a-technologie/bioplyn-biometan",
  "/provozy-a-technologie/zemedelske-provozy",
  "/provozy-a-technologie/drevozpracujici",
  "/provozy-a-technologie/automotive",
  "/poradna",
  "/kontakt"
];

function uniquePaths(paths: string[]): string[] {
  return [...new Set(paths)];
}

const CONTENT_REFRESH = new Date("2026-07-14T00:00:00.000Z");
const CATALOG_REFRESH = new Date("2026-03-01T00:00:00.000Z");
// Explicit semantic metadata revision: corrected business scope and author identity.
// This is not the build time and does not change on routine redeployments.
const ENTITY_METADATA_REVISION = new Date("2026-10-13T00:00:00.000Z");
function latestRevision(date: Date): Date {
  return date > ENTITY_METADATA_REVISION ? date : ENTITY_METADATA_REVISION;
}

function articleLastModified(article: { updatedAt?: string; publishedAt: string }): Date {
  const raw = article.updatedAt || article.publishedAt;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? CONTENT_REFRESH : parsed;
}

function staticRouteLastModified(route: string, locale: Locale, poradnaHubDate?: Date): Date {
  if (route === careerPagePath || route.startsWith(careerPagePath + "/") ||
    route.startsWith("/prodej/radce/") || route === "/prodej" ||
    route === "/prodej/pcf-elettronica" || route.endsWith("/portable-monitors") ||
    route.endsWith("/mod-8807-nr-portable-gc-for-nmh-or-specifics")) return new Date("2026-12-28");
  const revised = getPageContentRevision(route, locale);
  if (poradnaHubDate && (route === "/poradna" || route.startsWith("/poradna/strana/"))) {
    return revised && revised > poradnaHubDate ? revised : poradnaHubDate;
  }
  if (revised) return revised;
  if (route.startsWith("/prodej")) return CATALOG_REFRESH;
  return CONTENT_REFRESH;
}

function staticSitemapEntries(
  staticPaths: string[],
  listingDates: ReadonlyMap<Locale, Date>
): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    staticPaths.map((route) => ({
      url: localizedCanonical(route, locale),
      lastModified: latestRevision(staticRouteLastModified(route, locale, listingDates.get(locale))),
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
      alternates: {
        languages: buildLocaleAlternatesLanguages(route, locales)
      }
    }))
  );
}

function articleSitemapEntries(
  articlesByLocale: Map<Locale, Awaited<ReturnType<typeof getArticles>>>,
  slugLocaleMap: ReadonlyMap<string, readonly Locale[]>
): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    const articles = articlesByLocale.get(locale) ?? [];
    for (const article of articles) {
      const route = `/poradna/${article.slug}`;
      const availableLocales = slugLocaleMap.get(article.slug) ?? [locale];
      // The service links are part of the rendered page, not the CMS article.
      // Keep later editorial changes and leave the article and listing dates alone.
      const linkRevision = getPageContentRevision(route, locale);
      const edited = articleLastModified(article);

      entries.push({
        url: localizedCanonical(route, locale),
        lastModified: latestRevision(linkRevision && linkRevision > edited ? linkRevision : edited),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: buildLocaleAlternatesLanguages(route, availableLocales)
        }
      });
    }
  }

  return entries;
}

function landingSitemapEntries(): MetadataRoute.Sitemap {
  return seoLandings.flatMap((landing) => {
    const availableLocales = landing.availableLocales ?? locales;
    const route = `/${landing.slug}`;
    return availableLocales.map((locale) => ({
      url: localizedCanonical(route, locale),
      lastModified: latestRevision(staticRouteLastModified(route, locale)),
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: {
        languages: buildLocaleAlternatesLanguages(route, availableLocales)
      }
    }));
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const caseRoutes = caseStudyCategories.map((c) => `/typicke-zakazky/${c.slug}`);
  const dedicatedRoutes = Object.values(dedicatedServicePages).map((p) => `/${p.slug}`);
  const staticPaths = uniquePaths([...routes, ...dedicatedRoutes, ...caseRoutes]);

  const articlesByLocale = new Map(
    await Promise.all(
      locales.map(async (locale) => [locale, await getArticles(locale)] as const)
    )
  );

  // A new publication shifts the cards on every page of that language.
  // Editing article text leaves the listing and the other languages unchanged.
  const listingDates = new Map(Array.from(articlesByLocale, ([locale, articles]) => [
    locale, articles.length ? new Date(articles[0].publishedAt) : CONTENT_REFRESH
  ] as const));

  const slugLocaleMap = await getArticleSlugLocaleMap();
  const counts = new Map(locales.map(locale => [locale, poradnaPageCount(articlesByLocale.get(locale)?.length ?? 0)]));
  const listingPages = locales.flatMap(locale => Array.from({ length: (counts.get(locale) ?? 1) - 1 }, (_, i) => {
    const page = i + 2;
    const path = poradnaPagePath(page);
    const availableLocales = locales.filter(lang => (counts.get(lang) ?? 1) >= page);
    return {
      url: localizedCanonical(path, locale),
      lastModified: latestRevision(staticRouteLastModified(path, locale, listingDates.get(locale))),
      changeFrequency: "monthly" as const,
      priority: 0.5,
      alternates: { languages: buildLocaleAlternatesLanguages(path, availableLocales) }
    };
  }));

  return [
    ...staticSitemapEntries(staticPaths, listingDates),
    ...locales.map(locale => ({
      url: localizedCanonical(dutyGuidePath, locale),
      lastModified: getPageContentRevision(dutyGuidePath, locale),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: buildLocaleAlternatesLanguages(dutyGuidePath, locales) }
    })),
    ...sitemapNastrojePaths().flatMap(route => locales.map(locale => ({
      url: localizedCanonical(route, locale),
      lastModified: latestRevision(CONTENT_REFRESH),
      changeFrequency: "monthly" as const,
      priority: route === "/nastroje" ? 0.7 : 0.65,
      alternates: { languages: buildLocaleAlternatesLanguages(route, locales) }
    }))),
    ...locales.map(locale => ({
      url: localizedCanonical(careerPagePath, locale),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: buildLocaleAlternatesLanguages(careerPagePath, locales) }
    })),
    ...listingPages,
    ...landingSitemapEntries(),
    ...articleSitemapEntries(articlesByLocale, slugLocaleMap)
  ];
}
