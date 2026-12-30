import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { articleOutlineMode, articleReadingCopy, type ArticleHeading } from "@/lib/article-reading";
import styles from "./article-reading.module.css";
import { ArticlePracticeNote } from "./ArticlePracticeNote";
import { ArticlePosition } from "./ArticlePosition";

function OutlineLinks({ headings }: { headings: ArticleHeading[] }) {
  return <ol className={styles.links}>
    {headings.map(heading => <li key={heading.id}>
      <a href={`#${heading.id}`} data-article-outline-link>{heading.title}</a>
    </li>)}
  </ol>;
}

function OutlineDisclosure({ headings, locale, compact = false }: { headings: ArticleHeading[]; locale: Locale; compact?: boolean }) {
  const copy = articleReadingCopy[locale];
  return <details className={`${styles.outlineDisclosure} ${compact ? styles.compactOutline : styles.mobileOutline}`} data-article-outline-compact={compact ? "" : undefined}>
    <summary>
      <span>{copy.contents}{!compact && <small>{copy.chapters}: {headings.length}</small>}</span>
      <span className={styles.chevron} aria-hidden="true" />
    </summary>
    <nav aria-label={copy.contents}><OutlineLinks headings={headings} /></nav>
  </details>;
}

type Props = {
  locale: Locale;
  headings: ArticleHeading[];
  wordCount: number;
  excerpt: string;
  slug?: string;
  summaryLabel: string;
  summaryAria: string;
  children: ReactNode;
};

export function ArticleReadingLayout({ slug, locale, headings, wordCount, excerpt, summaryLabel, summaryAria, children }: Props) {
  const copy = articleReadingCopy[locale];
  const mode = articleOutlineMode(headings.length, wordCount);
  const sentences = [...new Intl.Segmenter(locale, { granularity: "sentence" }).segment(excerpt)]
    .map(part => part.segment.trim()).filter(Boolean);
  const brief = sentences.slice(0, sentences.slice(0, 2).join(" ").length <= 380 ? 2 : 1);
  const moreLabel = locale === "cs" ? "Podrobnější souhrn" : locale === "de" ? "Ausführlichere Zusammenfassung" : "Full summary";
  return <div className={`${styles.frame} ${mode === "rail" ? styles.withOutline : styles.withoutOutline} ${mode === "compact" ? styles.compactFrame : ""}`} id={mode !== "none" ? "article-outline" : undefined}>
    {mode === "rail" ? <aside className={styles.rail}>
      <nav className={styles.desktopOutline} aria-label={copy.contents}>
        <p className={styles.outlineTitle}>{copy.contents}</p>
        <p className={styles.count}>{copy.chapters}: {headings.length}</p>
        <OutlineLinks headings={headings} />
      </nav>
      <OutlineDisclosure locale={locale} headings={headings} />
      <ArticlePosition key={headings.map(h => h.id).join("/")} />
    </aside> : mode === "compact" ? <OutlineDisclosure locale={locale} headings={headings} compact /> : null}
    <article className={styles.reading} aria-labelledby="article-title">
      {excerpt ? <aside className={`article-tldr ${styles.summary}`} aria-label={summaryAria}>
        <p className="article-tldr-label">{summaryLabel}</p>
        <ul className={styles.summaryPoints}>{brief.map(sentence => <li key={sentence}>{sentence}</li>)}</ul>
        {brief.join(" ") !== excerpt.trim() ? <details className={styles.summaryMore}>
          <summary>{moreLabel}</summary>
          <p>{excerpt}</p>
        </details> : null}
      </aside> : null}
      {locale === "cs" && slug && <ArticlePracticeNote slug={slug} />}
      <div className="article-content"><div className="article-body" data-article-reading-body>{children}</div></div>
      {mode === "rail" ? <p className={styles.back}><a href="#article-outline"><span aria-hidden="true">↑</span> {copy.back}</a></p> : null}
    </article>
  </div>;
}
