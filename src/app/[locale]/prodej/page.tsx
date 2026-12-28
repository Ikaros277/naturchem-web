import "@/app/sales.generated.css";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StaticContentImage } from "@/components/StaticContentImage";
import { getPcfCategoryImageSrc } from "@/lib/sales-category-images";
import { contactCategoryUrl } from "@/lib/contact-url";
import { equipment, equipmentGroups } from "@/lib/i18n/equipment";
import { guides, guideLabels } from "@/lib/equipment-guides";
import styles from "./equipment.module.css";
import type { Metadata } from "next";

import { PageCtaStrip } from "@/components/PageCtaStrip";

import { JsonLd } from "@/components/Schema";

import { WorkProcessTimeline } from "@/components/WorkProcessTimeline";
import { getPageCtaPresets } from "@/lib/i18n/cta-i18n";
import { getSalesContent } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/get-messages";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { localizeHref } from "@/lib/i18n/navigation";
import { isLocale, type Locale } from "@/lib/i18n/locales";

import { getSalesInquiryStepIconKey } from "@/lib/service-icons";
import { siteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const copy = equipment(locale);
  return pageMetadata({
    locale,
    path: "/prodej",
    absoluteTitle: copy.meta,
    description: copy.lead
  });
}

export default async function ProdejPage({ params }: Props) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const messages = await getMessages(locale);
  const sales = await getSalesContent(locale);
  const pageCtaPresets = getPageCtaPresets(locale);
  const link = (href: string) => localizeHref(href, locale);
  const copy = equipment(locale);
  const base = "/prodej/pcf-elettronica/";
  const pageUrl = `${siteUrl}${link("/prodej")}/`.replace(/([^:]\/)\/+/g, "$1");
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: messages.common.breadcrumbHome, item: `${siteUrl}${link("/")}` },
      { "@type": "ListItem", position: 2, name: messages.sales.breadcrumb, item: pageUrl }
    ]
  };

  const webPageData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: copy.title,
    url: pageUrl,
    description: copy.lead
  };

  return (
    <main className={`premium-page sales-page ${styles.store}`}>
      <JsonLd data={breadcrumbData} />
      <JsonLd data={webPageData} />
      <section className={styles.hero}>
        <div className={`container ${styles.split}`}>
          <div>
            <Breadcrumbs breadcrumbsAria={copy.label} items={[{ name: messages.common.breadcrumbHome, href: link("/") }, { name: copy.label }]} />
            <p className={styles.kicker}>PCF Elettronica</p>
            <h1>{copy.title}</h1>
            <p className={styles.lead}>{copy.lead}</p>
            <div className={styles.actions}>
              <a className="button primary" href={link(contactCategoryUrl("pristroj", copy.brief))}>{copy.help}</a>
              <a href={link(base + "portable-monitors")}>{copy.compare}</a>
            </div>
          </div>
          <a className={styles.feature} href={link(base + "mod-2005-for-total-voc")}>
            <StaticContentImage src="/graphics/pcf-elettronica/mod-2005-for-total-voc.jpg" alt="" priority
              sizes="(max-width: 760px) 42vw, 390px" width={440} height={224} className="sales-product-figure-img" />
            <span><strong>PCF 2005</strong>{copy.example}</span>
          </a>
        </div>
      </section>
      <section className={`container ${styles.range}`}>
        <h2>{copy.categories}</h2>
        <div className={styles.grid}>
          {equipmentGroups.map((id, i) => <a key={id} href={link(base + id)}>
            <StaticContentImage src={getPcfCategoryImageSrc(id)!} alt="" width={136} height={110}
              className="sales-category-list-thumb-img" sizes="(max-width: 500px) 80px, 118px" />
            <span><strong>{copy.groups[i][0]}</strong>{copy.groups[i][1]}</span>
          </a>)}
        </div>
        <a className={styles.brand} href={link("/prodej/pcf-elettronica")}>{copy.brand}</a>
      </section>
      <section
        className="section content-block container sales-cooperation-process"
        aria-labelledby="sales-cooperation-heading"
      >
        <h2 id="sales-cooperation-heading">{copy.support}</h2>
        <WorkProcessTimeline
          steps={sales.hub.cooperationSteps}
          processAria={messages.common.cooperationProcess}
          iconForStep={getSalesInquiryStepIconKey}
        />
      </section>

      <section className={`container ${styles.reading}`}>
        <h2>{guideLabels[locale][0]}</h2>
        <div>{guides.map(g => <a key={g.slug} href={link("/prodej/radce/" + g.slug)}>{g[locale].title}</a>)}</div>
      </section>
      <PageCtaStrip {...pageCtaPresets.sales} className="container" />
    </main>
  );
}

