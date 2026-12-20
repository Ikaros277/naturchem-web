import { getArticles } from "@/lib/articles";
import { shortenListingExcerpt } from "@/lib/excerpt";
import { normalizeArticleDate } from "@/lib/format-date";
import type { Locale } from "@/lib/i18n/locales";
import { defaultLocale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import type { PoradnaTopic } from "@/lib/poradna-topic";

export type PoradnaArticleListing = {
  slug: string;
  title: string;
  href: string;
  excerpt: string;
  topic: PoradnaTopic;
  topics?: PoradnaTopic[];
  publishedAt: string;
  author?: string;
  heroImage?: string;
};

function sortByPublishedAt(articles: PoradnaArticleListing[]): PoradnaArticleListing[] {
  return [...articles].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime() || a.slug.localeCompare(b.slug)
  );
}

export async function getPoradnaArticles(locale: Locale = defaultLocale): Promise<PoradnaArticleListing[]> {
  const mdArticles = await getArticles(locale);
  const fromMarkdown: PoradnaArticleListing[] = mdArticles.map((article) => ({
    slug: article.slug,
    title: article.title,
    href: localizeHref(`/poradna/${article.slug}`, locale),
    excerpt: shortenListingExcerpt(article.excerpt?.trim() || ""),
    topic: article.topic,
    topics: article.topics,
    publishedAt: normalizeArticleDate(article.publishedAt) || article.publishedAt,
    author: article.author,
    heroImage: article.heroImage
  }));

  return sortByPublishedAt(fromMarkdown);
}

export async function getLatestPoradnaArticles(
  limit: number,
  locale: Locale = defaultLocale
): Promise<PoradnaArticleListing[]> {
  const articles = await getPoradnaArticles(locale);
  return articles.slice(0, limit);
}

// Pair a concrete follow-up with the topical recommendations, even for an older post.
const nextReading: Record<string, string> = {
  "chladova-zatez-na-pracovisti": "tepelna-zatez-na-pracovisti-kdy-je-nutne-mereni-a-jak-se-stanovi-pripustna-doba-prace",
  "kategorizace-praci-po-zmene-technologie-nove-mereni": "kategorizace-praci-jake-mereni-je-potreba-jako-podklad",
  "mereni-mikroklimatu-na-pracovisti-teplota-vlhkost-a-proudeni-vzduchu": "tepelna-zatez-na-pracovisti-kdy-je-nutne-mereni-a-jak-se-stanovi-pripustna-doba-prace",
  "mereni-pracovniho-prostredi-kdy-ho-muze-pozadovat-khs": "vyzva-khs-mereni-pracovniho-prostredi",
  "mereni-rozpoustedel-pracovniho-ovzdusi": "mereni-chemickych-latek-v-pracovnim-ovzdusi-co-rozhoduje-o-rozsahu-mereni",
  "svarovna-prach-kovy-odsavani-pracovni-prostredi-a-emise": "prach-na-pracovisti-celkovy-prach-respirabilni-frakce-a-oxid-kremicity",
  "bezpecnostni-listy-v-provozu-co-musi-zamestnavatel": "skladovani-chemickych-latek-smesi-kontrola",
  "nove-metodicke-vyklady-mzp-k-dopovolovanym-zdrojum-co-ma-provozovatel-zkontrolovat": "vyjmenovany-stacionarni-zdroj-povoleni-provozu",
  "plynova-kotelna-03-50-mw-nox-co-mereni-povoleni": "kotelna-a-plynovy-kotel-kdy-se-meri-emise-co-a-nox",
  "zalozni-dieselagregat-emise-povoleni-provozni-hodiny": "scitaci-pravidla-u-zdroju-znecistovani-ovzdusi-proc-mohou-zmenit-povinnosti-provozovatele",
  "jak-cist-hlukovou-studii-laeq-lafmax-chraneny-prostor-a-nejistota": "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni",
  "hluk-z-provozovny-co-delat-kdyz-si-sousede-stezuji": "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci",
  "projektant-vs-ekologicky-konzultant-kdy-zapojit-odbornika-na-ovzdusi-hluk-a-eia": "co-poslat-pro-rychle-posouzeni-zameru",
  "recyklacni-stredisko-stavebnich-odpadu-hluk-prach-doprava-a-eia": "skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi",
  "protiprasna-opatreni-na-stavbe-dokumentace-urad": "drevozpracujici-provoz-prach-piliny-odsavani-hluk-a-povoleni-zdroje",
  "jake-podklady-potrebujete-pro-povoleni-prumysloveho-provozu-z-hlediska-zivotniho-prostredi": "rozptylova-studie-kdy-je-povinna-a-jake-podklady-jsou-potreba",
  "priprava-na-mereni-emisi": "merici-misto-na-vyduchu-nejcastejsi-chyby-ktere-zkomplikuji-mereni-emisi",
  "cena-odborneho-posudku-ovzdusi-rozptylove-studie-provozniho-radu": "kdy-muze-urad-pozadovat-odborny-posudek-i-u-zmeny-stavajiciho-zdroje",
  "eu-ets-ghg-kdy-sledovat-vykazovat-emise-sklenikovych-plynu": "uhlikova-stopa-firmy-podklady-pro-odberatele",
};

export function getRelatedArticlesForArticle(
  currentSlug: string,
  topic: PoradnaTopic,
  articles: PoradnaArticleListing[],
  limit = 3
): PoradnaArticleListing[] {
  const others = articles.filter((article) => article.slug !== currentSlug);
  const preferred = nextReading[currentSlug];
  const first = others.filter(article => article.slug === preferred);
  const sameTopic = others.filter(article => article.slug !== preferred && article.topic === topic);
  return [...first, ...sameTopic].slice(0, limit);
}
