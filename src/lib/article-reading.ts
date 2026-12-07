import type { Nodes, Root } from "mdast";
import type { Locale } from "@/lib/i18n/locales";

export type ArticleHeading = { id: string; title: string; level: number };
export type ArticleHeadingIds = Readonly<Record<string, string>>;
export type ArticleHeadingAliases = Readonly<Record<string, string>>;

export function articleOutlineMode(headingCount: number, wordCount: number): "none" | "compact" | "rail" {
  if (headingCount < 2) return "none";
  return headingCount <= 4 && wordCount < 600 ? "compact" : "rail";
}

/** Reuse the Markdown tree; link destinations and markup do not count as prose. */
export function articleWordCount(node: Nodes): number {
  if (node.type === "text" || node.type === "inlineCode") {
    return node.value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  }
  return "children" in node ? node.children.reduce((sum, child) => sum + articleWordCount(child), 0) : 0;
}

/** Old chapter fragments point to the corresponding shorter, revised section. */
export function parseArticleHeadingAliases(value: unknown): ArticleHeadingAliases | undefined {
  if (value == null) return undefined;
  if (typeof value !== "object" || Array.isArray(value)) throw new Error("Article headingAliases must be an ID-to-ID mapping.");
  const valid = (id: unknown): id is string => typeof id === "string" && /^kapitola-[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(id);
  const entries = Object.entries(value);
  for (const [alias, target] of entries) {
    if (!valid(alias) || !valid(target) || alias === target) throw new Error("Article headingAliases contains an invalid alias or target.");
  }
  return Object.freeze(Object.fromEntries(entries));
}

/** Validate against every rendered heading, including nested H3–H6 sections. */
export function resolveArticleHeadingAliases(tree: Root, aliases?: ArticleHeadingAliases): ReadonlyMap<string, readonly string[]> {
  const ids = new Set<string>();
  const byTarget = new Map<string, string[]>();
  function visit(node: Nodes) {
    if (node.type === "heading" && typeof node.data?.hProperties?.id === "string") ids.add(node.data.hProperties.id);
    if ("children" in node) node.children.forEach(visit);
  }
  visit(tree);
  for (const [alias, target] of Object.entries(aliases ?? {})) {
    if (ids.has(alias) || !ids.has(target)) throw new Error("Article headingAliases collides with a heading or references a missing target.");
    byTarget.set(target, [...(byTarget.get(target) ?? []), alias]);
  }
  return byTarget;
}

/** Optional stable chapter IDs for a translated or renamed heading. */
export function parseArticleHeadingIds(value: unknown): ArticleHeadingIds | undefined {
  if (value == null) return undefined;
  if (typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Article headingIds must be a heading-to-ID mapping.");
  }
  const titles = new Set<string>();
  const ids = new Set<string>();
  const entries = Object.entries(value).map(([rawTitle, rawId]) => {
    const title = rawTitle.replace(/\s+/g, " ").trim();
    if (!title || typeof rawId !== "string" || !/^kapitola-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(rawId)) {
      throw new Error("Article headingIds contains an invalid heading or ID.");
    }
    if (titles.has(title) || ids.has(rawId)) {
      throw new Error("Article headingIds must use unique headings and IDs.");
    }
    titles.add(title);
    ids.add(rawId);
    return [title, rawId] as const;
  });
  return Object.freeze(Object.fromEntries(entries));
}

export const articleReadingCopy = {
  cs: { contents: "Obsah článku", chapters: "Kapitoly", back: "Zpět k obsahu článku", table: "Tabulka v článku", tableHint: "Tabulku můžete posouvat do stran." },
  en: { contents: "In this article", chapters: "Sections", back: "Back to article contents", table: "Article table", tableHint: "Scroll the table horizontally to see all columns." },
  de: { contents: "In diesem Artikel", chapters: "Abschnitte", back: "Zurück zum Inhaltsverzeichnis", table: "Tabelle im Artikel", tableHint: "Die Tabelle lässt sich seitlich verschieben." }
} satisfies Record<Locale, { contents: string; chapters: string; back: string; table: string; tableHint: string }>;

function headingText(node: Nodes): string {
  if (node.type === "image") return node.alt || "";
  if ("children" in node) return node.children.map(headingText).join("");
  if ("value" in node) return node.value;
  return "";
}

/** Keep a separate summary only when it adds something to the opening paragraph. */
export function distinctArticleSummary(tree: Root, excerpt = ""): string {
  const normalize = (text: string) => text.normalize("NFC").replace(/\s+/gu, " ").trim();
  const summary = normalize(excerpt);
  if (!summary) return "";
  const opening = tree.children.find(node => node.type !== "definition");
  if (opening?.type !== "paragraph") return excerpt;
  const text = normalize(headingText(opening));
  return text === summary || text.startsWith(summary + " ") ? "" : excerpt;
}

/** Runs in the same Markdown parse as rendering: fences, links and Setext work too. */
export function addArticleHeadingAnchors(tree: Root, headingIds?: ArticleHeadingIds): ArticleHeading[] {
  const used = new Set<string>();
  const unusedTitles = new Set(Object.keys(headingIds ?? {}));
  const topLevel: ArticleHeading[] = [];
  function visit(node: Nodes, isTopLevel = false) {
    if (node.type === "heading") {
      const title = headingText(node).replace(/\s+/g, " ").trim();
      const existingId = node.data?.hProperties?.id;
      const stableId = headingIds && Object.hasOwn(headingIds, title) ? headingIds[title] : undefined;
      if (stableId) unusedTitles.delete(title);
      const slug = title.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "oddil";
      const base = typeof existingId === "string" && existingId ? existingId : stableId ?? `kapitola-${slug}`;
      let id = base;
      let suffix = 2;
      while (used.has(id)) id = `${base}-${suffix++}`;
      used.add(id);
      node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
      if (isTopLevel && title) topLevel.push({ id, title, level: Math.max(2, node.depth) });
    }
    if ("children" in node) node.children.forEach(child => visit(child));
  }
  tree.children.forEach(node => visit(node, true));
  if (unusedTitles.size) throw new Error("Article headingIds references a heading that is not present.");
  const firstLevel = Math.min(...topLevel.map(heading => heading.level));
  return topLevel.filter(heading => heading.level === firstLevel);
}
