import Markdown from "react-markdown";
import type { Components } from "react-markdown";
import { Children, isValidElement } from "react";
import remarkGfm from "remark-gfm";
import type { Element, ElementContent } from "hast";
import type { Root } from "mdast";
import type { Locale } from "@/lib/i18n/locales";
import { addArticleHeadingAnchors, articleReadingCopy, articleWordCount, distinctArticleSummary, resolveArticleHeadingAliases, type ArticleHeading, type ArticleHeadingIds, type ArticleHeadingAliases } from "@/lib/article-reading";
import { getReferencePhotographSources, referencePhotographs } from "@/lib/reference-photographs";

const referenceImages = new Map(referencePhotographs.map(photo => {
  const image = getReferencePhotographSources(photo);
  return [image.src, image];
}));
const articleImageSizes = "(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 104px), 650px";

/** Only actual links to our inquiry form suppress an additional article inquiry. */
function hasInquiryLink(tree: Root): boolean {
  const definitions = new Map(tree.children.filter(node => node.type === "definition").map(node => [node.identifier, node.url]));
  function isInquiryUrl(value: string): boolean {
    try {
      const url = new URL(value, "https://www.naturchem.cz");
      return ["https://www.naturchem.cz", "https://naturchem.cz"].includes(url.origin)
        && /^\/(?:en\/|de\/)?kontakt\/?$/.test(url.pathname)
        && url.hash === "#poptavkovy-formular";
    } catch { return false; }
  }
  type MarkdownNode = { type: string; url?: string; identifier?: string; children?: readonly MarkdownNode[] };
  function visit(node: MarkdownNode): boolean {
    const url = node.type === "link" ? node.url : node.type === "linkReference" ? definitions.get(node.identifier ?? "") : undefined;
    return Boolean(url && isInquiryUrl(url)) || Boolean(node.children?.some(visit));
  }
  return visit(tree);
}

function childElements(node: Element | undefined, tag: string) {
  return node?.children.filter((child): child is Element => child.type === "element" && child.tagName === tag) ?? [];
}

function firstContent(children: ElementContent[]) {
  return children.find(child => child.type === "element" || (child.type === "text" && child.value.trim()));
}

/** A bold label at the start of every item distinguishes stages/situations from ordinary lists. */
function hasLabelledItems(node: Element | undefined) {
  const items = childElements(node, "li");
  return items.length > 1 && items.every(item => {
    const first = firstContent(item.children);
    const inline = first?.type === "element" && first.tagName === "p" ? firstContent(first.children) : first;
    return inline?.type === "element" && inline.tagName === "strong";
  });
}

function textContent(node: ElementContent): string {
  if (node.type === "text") return node.value;
  return node.type === "element" ? node.children.map(textContent).join("") : "";
}

/** Short two-column comparisons fit on narrow displays without a horizontal pan. */
function isCompactComparison(node: Element | undefined) {
  const headers = childElements(childElements(node, "thead")[0], "tr");
  const data = childElements(childElements(node, "tbody")[0], "tr");
  const shortPair = (row: Element, tag: string) => {
    const cells = childElements(row, tag);
    return cells.length === 2 && cells.every(cell => textContent(cell).trim().length <= 42);
  };
  return headers.length === 1 && data.length >= 2 && data.length <= 3
    && shortPair(headers[0], "th") && data.every(row => shortPair(row, "td"));
}

/** Attach visual labels before React renders cells. Keep full, numeric matrices scrollable. */
function labelTables() {
  function visit(parent: Element | import("hast").Root) {
    let heading: string | undefined;
    for (const element of parent.children) {
      if (element.type !== "element") continue;
      if (/^h[1-6]$/.test(element.tagName)) {
        heading = typeof element.properties.id === "string" ? element.properties.id : undefined;
      }
      if (element.tagName !== "table") { visit(element); continue; }
      if (heading && !childElements(element, "caption").length) element.properties.ariaLabelledBy = heading;
      const header = childElements(childElements(element, "thead")[0], "tr")[0];
      const labels = childElements(header, "th").map(cell => textContent(cell).trim());
      const rows = childElements(childElements(element, "tbody")[0], "tr").map(row => childElements(row, "td"));
      if (isCompactComparison(element) || labels.length < 2 || labels.length > 4 ||
          labels.some(label => !label || label.length > 65) || !rows.length ||
          !rows.every(row => row.length === labels.length) ||
          !rows.some(row => row.slice(1).some(cell => /\p{L}{4}/u.test(textContent(cell))))) continue;
      element.properties.dataStack = "true";
      for (const row of rows) row.forEach((cell, index) => { cell.properties.dataLabel = labels[index]; });
    }
  }
  return (tree: import("hast").Root) => { visit(tree); };
}

function articleMarkdownComponents(locale: Locale, aliases: () => ReadonlyMap<string, readonly string[]>, pending?: ReadonlySet<string>): Components {
  const legacyAnchors = (id?: string) => (id ? aliases().get(id) ?? [] : []).map(alias => <span key={alias} id={alias} aria-hidden="true" className="article-legacy-anchor" />);
  return {
    a({ href, children, title }) {
      const match = href?.match(/^\/poradna\/([^/?#]+)\/?(?:[?#].*)?$/);
      if (match && pending?.has(match[1])) return <>{children}</>;
      return <a href={href} title={title}>{children}</a>;
    },
    blockquote({ node, children }) {
      const first = firstContent(childElements(node, "p")[0]?.children ?? []);
      if (first?.type === "element" && first.tagName === "strong"
        && ["Modelový příklad", "Illustrative example", "Fallbeispiel (fiktiv)"].includes(textContent(first).trim())) {
        return <div className="article-example" role="note">{children}</div>;
      }
      return <blockquote>{children}</blockquote>;
    },
    h1({ children, id }) {
      return <h2 id={id} tabIndex={-1}>{legacyAnchors(id)}{children}</h2>;
    },
    h2({ children, id }) {
      return <h2 id={id} tabIndex={-1}>{legacyAnchors(id)}{children}</h2>;
    },
    h3({ children, id }) {
      return <h3 id={id} tabIndex={-1}>{legacyAnchors(id)}{children}</h3>;
    },
    h4: ({ children, id }) => <h4 id={id} tabIndex={-1}>{legacyAnchors(id)}{children}</h4>,
    h5: ({ children, id }) => <h5 id={id} tabIndex={-1}>{legacyAnchors(id)}{children}</h5>,
    h6: ({ children, id }) => <h6 id={id} tabIndex={-1}>{legacyAnchors(id)}{children}</h6>,
    img({ src, alt, title }) {
      const photo = typeof src === "string" ? referenceImages.get(src) : undefined;
      if (!photo) {
        /* eslint-disable-next-line @next/next/no-img-element -- Preserve Markdown images without introducing remote optimization. */
        return <img src={src} alt={alt ?? ""} title={title} loading="lazy" decoding="async" />;
      }
      return <picture className="article-reference-image">
        <source type="image/avif" srcSet={photo.avifSrcSet} sizes={articleImageSizes} />
        {/* Existing optimized and immutable photograph variants. */}
        <img src={photo.src} srcSet={photo.srcSet} sizes={articleImageSizes} width={photo.width} height={photo.height} alt={alt ?? ""} title={title} loading="lazy" fetchPriority="low" decoding="async" />
      </picture>;
    },
    ol({ children, node, className, ...props }) {
      const classes = [className, hasLabelledItems(node) ? "article-stage-list" : undefined].filter(Boolean).join(" ");
      return <ol {...props} className={classes || undefined}>{children}</ol>;
    },
    ul({ children, node, className, ...props }) {
      const labelled = hasLabelledItems(node);
      const classes = [className, labelled ? "article-situation-list" : undefined].filter(Boolean).join(" ");
      return <ul {...props} role={labelled ? "list" : props.role} className={classes || undefined}>{children}</ul>;
    },
    table({ children, node }) {
      const stacked = node?.properties.dataStack === "true";
      const compact = isCompactComparison(node);
      return (
        <div className={stacked ? "article-stack" : undefined}>
          {!compact && <p className="article-table-hint">{articleReadingCopy[locale].tableHint}</p>}
          <div
            className="article-table-wrap"
            data-article-table-compact={compact ? "" : undefined}
            role={compact ? undefined : "region"}
            aria-label={compact ? undefined : articleReadingCopy[locale].table}
            tabIndex={compact ? undefined : 0}
          >
            <table aria-labelledby={typeof node?.properties.ariaLabelledBy === "string" ? node.properties.ariaLabelledBy : undefined}>{children}</table>
          </div>
        </div>
      );
    },
    p({ children, className, id }) {
      const isInquiryCallout = Children.toArray(children).some(
        (child) =>
          isValidElement<{ href?: string }>(child) &&
          child.props.href?.includes("#poptavkovy-formular")
      );

      const classes = [className, isInquiryCallout ? "article-inquiry-callout" : undefined]
        .filter(Boolean)
        .join(" ");

      return <p id={id} className={classes || undefined}>{children}</p>;
    }
  };
}

/** Synchronous server renderer; collect headings once, without a second parser or client JS. */
export function renderArticleMarkdown(children: string, locale: Locale = "cs", headingIds?: ArticleHeadingIds, headingAliases?: ArticleHeadingAliases, excerpt = "", pending?: ReadonlySet<string>) {
  let headings: ArticleHeading[] = [];
  let hasInquiry = false;
  let wordCount = 0;
  let summary = excerpt;
  let aliases: ReadonlyMap<string, readonly string[]> = new Map();
  const content = Markdown({
    children,
    rehypePlugins: [labelTables],
    remarkPlugins: [remarkGfm, function outlinePlugin() {
      return (tree: Root) => {
        headings = addArticleHeadingAnchors(tree, headingIds);
        aliases = resolveArticleHeadingAliases(tree, headingAliases);
        hasInquiry = hasInquiryLink(tree);
        wordCount = articleWordCount(tree);
        summary = distinctArticleSummary(tree, excerpt);
      };
    }],
    components: articleMarkdownComponents(locale, () => aliases, pending)
  });
  return { content, headings, hasInquiry, summary, wordCount };
}

type Props = {
  children: string;
};

export function ArticleMarkdown({ children }: Props) {
  return renderArticleMarkdown(children).content;
}
