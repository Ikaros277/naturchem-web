import "@/app/sales.generated.css";
import { notFound } from "next/navigation";
import { locales, isLocale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import { pageMetadata, localizedCanonical } from "@/lib/i18n/metadata-helpers";
import { JsonLd } from "@/components/Schema";
import { guides, guideLabels } from "@/lib/equipment-guides";
import { contactCategoryUrl } from "@/lib/contact-url";
import { equipment } from "@/lib/i18n/equipment";
import styles from "../../equipment.module.css";

type Props = { params: Promise<{ locale: string; topic: string }> };
export const dynamicParams = false;
export const revalidate = false;
export function generateStaticParams() {
  return locales.flatMap(locale => guides.map(g => ({ locale, topic: g.slug })));
}

async function resolve(params: Props["params"]) {
  const { locale, topic } = await params;
  if (!isLocale(locale)) notFound();
  const guide = guides.find(g => g.slug === topic);
  if (!guide) notFound();
  return { locale, guide, article: guide[locale], path: "/prodej/radce/" + topic };
}

export async function generateMetadata({ params }: Props) {
  const { locale, path, article } = await resolve(params);
  return pageMetadata({ locale, path, title: article.title, description: article.lead, ogType: "article" });
}

export default async function EquipmentAdvice({ params }: Props) {
  const { locale, guide, article, path } = await resolve(params);
  const local = (url: string) => localizeHref(url, locale);
  const [label, example, sources, quote] = guideLabels[locale];
  return <main className={styles.guide}>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "TechArticle", headline: article.title,
      description: article.lead, inLanguage: locale, mainEntityOfPage: localizedCanonical(path, locale),
      publisher: { "@type": "Organization", name: "NATURCHEM, s.r.o." } }} />
    <article>
      <a href={local("/prodej")}>{equipment(locale).label}</a>
      <h1>{article.title}</h1>
      <p>{article.lead}</p>
      {article.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
      <aside><h2>{example}</h2><p>{article.example}</p></aside>
      <p>{article.takeaway}</p>
      <div className={styles.guideActions}>
        <a className="button primary" href={local(contactCategoryUrl("pristroj", equipment(locale).brief))}>{quote}</a>
        <a href={local("/prodej/pcf-elettronica/" + guide.target)}>{article.cta}</a>
      </div>
      <h2>{sources}</h2>
      <ul>{guide.refs.map(([href, name]) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
      <h2>{label}</h2>
      {guides.filter(g => g !== guide).map(g => <p key={g.slug}><a href={local("/prodej/radce/" + g.slug)}>{g[locale].title}</a></p>)}
    </article>
  </main>;
}
