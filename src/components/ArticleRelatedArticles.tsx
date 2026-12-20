import { getPoradnaArticles, getRelatedArticlesForArticle } from "@/lib/poradna-articles";
import { getMessages } from "@/lib/i18n/get-messages";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import type { PoradnaTopic } from "@/lib/poradna-topic";
import { toolHub } from "@/lib/nastroje/localized";

const practicalTools: Record<string, string> = {
  "rocni-bilance-rozpoustedel-lakovna-podklady": "prepocet-o2",
  "plynova-kotelna-03-50-mw-nox-co-mereni-povoleni": "prepocet-o2",
  "emisni-faktory-a-vypocet-emisi-kdy-staci-vypocet-a-kdy-je-potreba-mereni": "prepocet-o2",
  "kotelna-a-plynovy-kotel-kdy-se-meri-emise-co-a-nox": "prepocet-o2",
  "souhrnna-provozni-evidence-2026-co-musi-provozovatel-zkontrolovat-pred-odeslanim": "prepocet-o2",
  "hluk-na-pracovisti-a-hluk-do-okoli-rozdil-mereni": "scitani-hladin-hluku",
  "jak-cist-hlukovou-studii-laeq-lafmax-chraneny-prostor-a-nejistota": "scitani-hladin-hluku",
  "kdy-je-potreba-hlukova-studie-a-kdy-mereni-hluku": "scitani-hladin-hluku",
  "tonove-slozky-hluku-ceska-legislativa-provozovatel": "scitani-hladin-hluku",
  "protihlukova-opatreni-pred-merenim-hluku": "utlum-hluku-vzdalenost",
  "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni": "utlum-hluku-vzdalenost",
  "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci": "utlum-hluku-vzdalenost",
  "hluk-z-provozovny-co-delat-kdyz-si-sousede-stezuji": "utlum-hluku-vzdalenost",
  "vyzva-khs-mereni-pracovniho-prostredi": "jak-cist-merici-protokol",
  "priprava-na-mereni-emisi": "jak-cist-merici-protokol",
  "mereni-chemickych-latek-v-pracovnim-ovzdusi-co-rozhoduje-o-rozsahu-mereni": "jak-cist-merici-protokol",
  "prach-na-pracovisti-celkovy-prach-respirabilni-frakce-a-oxid-kremicity": "jak-cist-merici-protokol",
  "mereni-pracovniho-prostredi-kdy-ho-muze-pozadovat-khs": "jak-cist-merici-protokol",
  "vyjmenovany-stacionarni-zdroj-povoleni-provozu": "pruvodce",
  "kolaudace-vyrobni-haly-provozovny-khs-mereni": "pruvodce",
  "zmena-technologie-vyrobni-areal-ovzdusi-hluk-odpady-eia": "pruvodce",
  "co-poslat-pro-rychle-posouzeni-zameru": "pruvodce",
  "kategorizace-praci-jake-mereni-je-potreba-jako-podklad": "pruvodce",
  "rozptylova-studie-kdy-je-povinna-a-jake-podklady-jsou-potreba": "pruvodce",
  "kdy-je-potreba-mereni-emisi-a-kdy-staci-jiny-podklad": "pruvodce",
};

type Props = {
  locale: Locale;
  slug: string;
  topic: PoradnaTopic;
  limit?: number;
};

export async function ArticleRelatedArticles({ locale, slug, topic, limit = 3 }: Props) {
  const messages = await getMessages(locale);
  const articles = await getPoradnaArticles(locale);
  const related = getRelatedArticlesForArticle(slug, topic, articles, limit);

  const toolId = practicalTools[slug];
  const hub = toolId ? toolHub(locale) : null;
  const tool = hub && [...hub.guideCards, ...hub.toolCards].find(item => item.id === toolId);
  if (!related.length && !tool) return null;

  const articlesHref = localizeHref("/poradna", locale);

  return (
    <section className="content-block article-related-articles" aria-labelledby="article-related-heading">
      <h2 id="article-related-heading">{messages.poradna.relatedArticlesTitle}</h2>
      <ul className="article-related-articles-list">
        {tool && (
          <li className="article-related-articles-item" data-article-tool>
            <a href={localizeHref(tool.href, locale)} className="article-related-articles-link">
              {tool.title}
            </a>
            <p className="muted">{tool.excerpt}</p>
          </li>
        )}
        {related.map((item) => (
          <li key={item.slug} className="article-related-articles-item">
            <a href={item.href} className="article-related-articles-link">
              {item.title}
            </a>
            {item.excerpt ? <p className="muted">{item.excerpt}</p> : null}
          </li>
        ))}
      </ul>
      <p>
        <a href={articlesHref} className="text-link">
          {messages.poradna.allArticles}
        </a>
      </p>
    </section>
  );
}
