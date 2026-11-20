import Markdown from "react-markdown";
import type { Components } from "react-markdown";
import { Children, isValidElement } from "react";
import remarkGfm from "remark-gfm";
import type { Root } from "mdast";
import type { Locale } from "@/lib/i18n/locales";
import { addArticleHeadingAnchors, articleReadingCopy, distinctArticleSummary, resolveArticleHeadingAliases, type ArticleHeading, type ArticleHeadingIds, type ArticleHeadingAliases } from "@/lib/article-reading";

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

function articleMarkdownComponents(locale: Locale, aliases: () => ReadonlyMap<string, readonly string[]>): Components {
  const legacyAnchors = (id?: string) => (id ? aliases().get(id) ?? [] : []).map(alias => <span key={alias} id={alias} aria-hidden="true" className="article-legacy-anchor" />);
  return {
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
    table({ children }) {
      return (
        <div>
          <p className="article-table-hint">{articleReadingCopy[locale].tableHint}</p>
          <div className="article-table-wrap" role="region" aria-label={articleReadingCopy[locale].table} tabIndex={0}>
            <table>{children}</table>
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
export function renderArticleMarkdown(children: string, locale: Locale = "cs", headingIds?: ArticleHeadingIds, headingAliases?: ArticleHeadingAliases, excerpt = "") {
  let headings: ArticleHeading[] = [];
  let hasInquiry = false;
  let summary = excerpt;
  let aliases: ReadonlyMap<string, readonly string[]> = new Map();
  const content = Markdown({
    children,
    remarkPlugins: [remarkGfm, function outlinePlugin() {
      return (tree: Root) => {
        headings = addArticleHeadingAnchors(tree, headingIds);
        aliases = resolveArticleHeadingAliases(tree, headingAliases);
        hasInquiry = hasInquiryLink(tree);
        summary = distinctArticleSummary(tree, excerpt);
      };
    }],
    components: articleMarkdownComponents(locale, () => aliases)
  });
  return { content, headings, hasInquiry, summary };
}

type Props = {
  children: string;
};

export function ArticleMarkdown({ children }: Props) {
  return renderArticleMarkdown(children).content;
}
