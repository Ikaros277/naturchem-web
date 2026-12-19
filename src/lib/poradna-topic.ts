import type { HeroTheme } from "@/lib/hero-images";
import { poradnaHeroThemeForSlug } from "@/lib/poradna-hero-images";
import { getPoradnaTopicIconKey } from "@/lib/service-icons";
import { PORADNA_TOPICS_EN } from "@/lib/poradna-topic-en";
import { PORADNA_TOPICS_EN as PORADNA_TOPICS_DE } from "@/lib/poradna-topic-de";

export const PORADNA_TOPICS = [
  "Emise",
  "Rozptylové studie",
  "Hluk a vibrace",
  "Pracovní prostředí",
  "Prašnost a deponie",
  "EIA a povolování",
  "KHS, ČIŽP a úřady",
  "Provozní praxe pro ekology",
  "Legislativa",
  "Technická knihovna",
  "Chemická legislativa"
] as const;

export type PoradnaTopic = (typeof PORADNA_TOPICS)[number];

const topicSet = new Set<string>(PORADNA_TOPICS);

export function isPoradnaTopic(value: string): value is PoradnaTopic {
  return topicSet.has(value);
}

/** Fallback: téma odvozené z názvu (použít jen když chybí frontmatter). */
export function topicFromTitle(title: string): PoradnaTopic {
  const normalized = title.toLocaleLowerCase("cs-CZ");
  if (normalized.includes("hluk") || normalized.includes("vibrac")) return "Hluk a vibrace";
  if (normalized.includes("rozptyl")) return "Rozptylové studie";
  if (normalized.includes("praš") || normalized.includes("pras") || normalized.includes("depon")) {
    return "Prašnost a deponie";
  }
  if (normalized.includes("khs") || normalized.includes("čižp") || normalized.includes("cizp") || normalized.includes("úřad")) {
    return "KHS, ČIŽP a úřady";
  }
  if (normalized.includes("ispop") || normalized.includes("provozní") || normalized.includes("ekolog")) {
    return "Provozní praxe pro ekology";
  }
  if (normalized.includes("kategorizace") || normalized.includes("prac")) {
    return "Pracovní prostředí";
  }
  if (
    normalized.includes("eia") ||
    normalized.includes("posudek") ||
    normalized.includes("povolen")
  ) {
    return "EIA a povolování";
  }
  if (
    normalized.includes("zákon") ||
    normalized.includes("legislativ") ||
    normalized.includes("vzdálenost")
  ) {
    return "Legislativa";
  }
  if (normalized.includes("chemick")) return "Chemická legislativa";
  return "Emise";
}

type ArticleTopicInput = { title: string; topic?: string | null; topics?: unknown; slug?: string | null };

// CMS files may contain an older label or a translated label. Resolve these
// before the Czech-title fallback, which cannot classify translated headlines.
const topicAliases = new Map<string, PoradnaTopic>([
  ["Hluk", "Hluk a vibrace"],
  ["Noise", "Hluk a vibrace"],
  ["Work environment", "Pracovní prostředí"],
  ...PORADNA_TOPICS.flatMap((topic) => [
    [PORADNA_TOPICS_EN[topic], topic] as const,
    [PORADNA_TOPICS_DE[topic], topic] as const
  ])
]);

/** Keep the primary subject first. Older topic lists may repeat it or use translated labels. */
export function resolveArticleTopics(article: ArticleTopicInput): PoradnaTopic[] {
  const topics = new Set<PoradnaTopic>();
  const extra = Array.isArray(article.topics) ? article.topics : [];
  for (const raw of [article.topic, ...extra]) {
    if (typeof raw !== "string") continue;
    const label = raw.trim();
    const topic = isPoradnaTopic(label) ? label : topicAliases.get(label);
    if (topic) topics.add(topic);
  }
  return topics.size ? [...topics] : [topicFromTitle(article.title)];
}

export function resolveArticleTopic(article: ArticleTopicInput): PoradnaTopic {
  return resolveArticleTopics(article)[0];
}

type TaggedArticle = { topic: PoradnaTopic; topics?: readonly PoradnaTopic[] };

export function matchesArticleTopics(article: TaggedArticle, active: ReadonlySet<string>): boolean {
  return !active.size || active.has(article.topic) || !!article.topics?.some(topic => active.has(topic));
}

export function articleTopicCounts(articles: readonly TaggedArticle[]) {
  const counts: Partial<Record<PoradnaTopic, number>> = {};
  for (const article of articles) {
    for (const topic of new Set([article.topic, ...(article.topics ?? [])])) {
      counts[topic] = (counts[topic] ?? 0) + 1;
    }
  }
  return counts;
}

/** @deprecated Použijte resolveArticleTopic */
export function topicForArticle(title: string): PoradnaTopic {
  return topicFromTitle(title);
}

export function poradnaTopicIconKey(article: ArticleTopicInput) {
  return getPoradnaTopicIconKey(resolveArticleTopic(article));
}

const topicToHeroTheme: Record<PoradnaTopic, HeroTheme> = {
  Emise: "emise",
  "Hluk a vibrace": "hluk",
  "Rozptylové studie": "rozptylove-studie",
  "Pracovní prostředí": "pracovni-prostredi",
  "Prašnost a deponie": "emise",
  "EIA a povolování": "dokumentace",
  "KHS, ČIŽP a úřady": "dokumentace",
  "Provozní praxe pro ekology": "dokumentace",
  Legislativa: "dokumentace",
  "Technická knihovna": "dokumentace",
  "Chemická legislativa": "dokumentace"
};

/** Hero / náhled — per-article mapování, jinak fallback podle tématu. */
export function heroThemeForArticle(article: ArticleTopicInput): HeroTheme {
  const fromSlug = poradnaHeroThemeForSlug(article.slug ?? undefined);
  if (fromSlug) return fromSlug;
  return topicToHeroTheme[resolveArticleTopic(article)] ?? "dokumentace";
}
