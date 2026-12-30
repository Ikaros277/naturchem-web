import { OperationBrief } from "./OperationBrief";
import { faqAnswerToParagraphs } from "@/components/FaqAccordionList";
import { buildFaqPageJsonLd } from "@/lib/faq-jsonld";
import type { FaqItem } from "@/lib/faq";
import type { SectorDetailPageData } from "@/lib/sector-pages";
import { IndexCard } from "@/components/IndexCard";
import { OverviewGridCell } from "@/components/OverviewGridCell";
import { PageCtaStrip } from "@/components/PageCtaStrip";
import { PageHeroBand } from "@/components/PageHeroBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SectorFaqTeaser } from "@/components/SectorFaqTeaser";
import { WorkProcessTimeline } from "@/components/WorkProcessTimeline";
import { JsonLd } from "@/components/Schema";
import { getPageCtaPresets } from "@/lib/i18n/cta-i18n";
import { getMessages } from "@/lib/i18n/get-messages";
import { getProvozyNavLabel } from "@/lib/i18n/content";
import { localizedCanonical } from "@/lib/i18n/metadata-helpers";
import { localizeHref } from "@/lib/i18n/navigation";
import { getSectorCopy } from "@/lib/i18n/sector-copy-i18n";
import type { Locale } from "@/lib/i18n/locales";
import { sectorProcessSteps } from "@/lib/i18n/work-process-i18n";
import { contactCategoryUrl } from "@/lib/contact-url";
import { getSeoLandingsForSector } from "@/lib/seo-landing-service-links";
import { getPageHeroTheme } from "@/lib/hero-images";
import { getSectorHeroImageConfig, hasSectorPhoto } from "@/lib/custom-hero-photos";
import { getServiceCategoryFromHref } from "@/lib/service-categories";
import { getServiceDetailCopy } from "@/lib/i18n/service-detail-copy";
import { getSiteServices } from "@/lib/i18n/content";
import { siteUrl } from "@/lib/site";

/** Relevant follow-ups are separate from the services the customer actually requests. */
const sectorQuestions: Record<string, { before: string; label: string; href: string }[]> = {
  automotive: [
    { before: "Ruční nářadí a vozíky: ", label: "měření vibrací", href: "/sluzby/mereni-vibraci" },
    { before: "Průvan a teplota u linky: ", label: "měření mikroklimatu", href: "/sluzby/mereni-mikroklimatu" }
  ],
  lakovny: [{ before: "Laky a tužidla s diisokyanáty: ", label: "měření expozice při práci", href: "/sluzby/mereni-diisokyanatu" }],
  drevozpracujici: [{ before: "Prach při řezání a broušení: ", label: "měření prašnosti na pracovišti", href: "/mereni-prasnosti" }],
  sklarstvi: [{ before: "Práce u pece: ", label: "posouzení tepelné zátěže", href: "/sluzby/mereni-tepelna-chladova-zatez" }],
  kotelny: [{ before: "Hluk ventilátorů v okolí kotelny: ", label: "měření hluku", href: "/sluzby/mereni-hluku" }],
  "bioplyn-biometan": [{ before: "Kogenerační jednotka v provozu: ", label: "měření emisí", href: "/mereni-emisi-bioplynovych-stanic" }],
  "odpady-recyklace": [
    { before: "Rozšíření areálu: ", label: "společné posouzení ovzduší a hluku", href: "/sluzby/imisni-dopady" },
    { before: "Obsluha nakladače: ", label: "měření celkových vibrací u řidiče", href: "/sluzby/mereni-vibraci" }
  ],
  "zemedelske-provozy": [{ before: "Sušení plodin: ", label: "měření emisí sušáren", href: "/mereni-emisi-susaren" }],
  svarovny: [{ before: "Nové pracoviště: ", label: "měření pro kategorizaci prací", href: "/mereni-pracovniho-prostredi-kategorizace-praci" }]
};

type Props = {
  locale: Locale;
  title: string;
  slug: string;
  intro: string;
  typicalProblems: SectorDetailPageData["typicalProblems"];
  relatedServices: SectorDetailPageData["relatedServices"];
  docs: string[];
  process: string[];
  outputs: string[];
  pitfalls: string[];
  faq: { q: string; a: string }[];
};

export async function SectorPage(props: Props) {
  const { locale } = props;
  const copy = getSectorCopy(locale);
  const detailCopy = getServiceDetailCopy(locale);
  const serviceCatalog = await getSiteServices(locale);
  const messages = await getMessages(locale);
  const provozyNavLabel = await getProvozyNavLabel(locale);
  const pageCtaPresets = getPageCtaPresets(locale);
  const link = (href: string) => localizeHref(href, locale);
  const sectorPath = `/provozy-a-technologie/${props.slug}`;
  const url = `${siteUrl}${link(sectorPath)}/`.replace(/([^:]\/)\/+/g, "$1");
  // A sector describes the site, not a customer's choice of every related service.
  const prompt = locale === "cs" ? "místo provozu a popis požadavku"
    : locale === "de" ? "Standort und Beschreibung Ihres Anliegens"
    : "site location and what you need";
  const contactHref = link(contactCategoryUrl("nevim", `${props.title} – ${prompt}:`));
  const heroTheme = getPageHeroTheme(sectorPath);
  const sectorHeroImage = hasSectorPhoto(props.slug)
    ? getSectorHeroImageConfig(props.slug).src
    : undefined;
  const processSteps = sectorProcessSteps(props.process, locale);
  const seoLandingLinks = await getSeoLandingsForSector(sectorPath, locale, 2);

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: copy.breadcrumbHome, item: localizedCanonical("/", locale) },
      {
        "@type": "ListItem",
        position: 2,
        name: provozyNavLabel,
        item: localizedCanonical("/provozy-a-technologie", locale)
      },
      { "@type": "ListItem", position: 3, name: props.title, item: url }
    ]
  };

  const relatedServiceListData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.relatedListName(props.title),
    itemListElement: props.relatedServices.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteUrl}${link(service.href)}/`.replace(/([^:]\/)\/+/g, "$1")
    }))
  };

  const faqItems: FaqItem[] = props.faq.map((item) => ({
    q: item.q,
    paragraphs: faqAnswerToParagraphs(item.a)
  }));

  return (
    <main className="page sector-detail-page">
      <JsonLd data={breadcrumbData} />
      <JsonLd data={relatedServiceListData} />
      {faqItems.length > 0 ? <JsonLd data={buildFaqPageJsonLd(faqItems)} /> : null}
      <PageHeroBand
        locale={locale}
        theme={heroTheme}
        imageSrc={sectorHeroImage}
        breadcrumbs={[
          { name: copy.breadcrumbHome, href: link("/") },
          { name: provozyNavLabel, href: link("/provozy-a-technologie") },
          { name: props.title }
        ]}
      >
        <header className="page-header service-hero service-hero--photo">
          <h1>{props.title}</h1>
          <p className="page-lead">{props.intro}</p>
          <div className="sector-hero-actions">
            <a href={contactHref} className="button primary">{detailCopy.inquiry}</a>
            <a href="#podklady" className="sector-docs-link">{detailCopy.docs} <span aria-hidden="true">↓</span></a>
          </div>
          <p className="sector-response">{detailCopy.responseFull}</p>
        </header>
      </PageHeroBand>

      <section id="podklady" className="service-overview-section section-surface page-below-fold" aria-label={copy.overviewHeading}>
        <div className="container">
          <h2 className="service-overview-title">{copy.overviewHeading}</h2>
          <div className="service-overview-layout">
            <div className="service-overview-panel">
              <div className="service-overview-grid">
                <OverviewGridCell icon="audience-prumysl" title={copy.typicalProblems}>
                  <ul className="check-list">
                    {[...props.typicalProblems, ...(locale === "cs" ? sectorQuestions[props.slug] ?? [] : [])].map(item =>
                      typeof item === "string" ? <li key={item}>{item}</li> :
                        <li key={item.href}>{item.before}<a href={link(item.href)}>{item.label}</a></li>
                    )}
                  </ul>
                </OverviewGridCell>

                <OverviewGridCell icon="pillar-dokumentace" title={copy.docs} className="sector-documents-cell">
                  <ul className="check-list">
                    {props.docs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </OverviewGridCell>

                <OverviewGridCell icon="process-vystup" title={copy.outputs}>
                  <ul className="check-list">
                    {props.outputs.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </OverviewGridCell>

                <OverviewGridCell icon="process-posouzeni" title={copy.pitfalls}>
                  <ul className="check-list">
                    {props.pitfalls.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </OverviewGridCell>
              </div>
            </div>
          </div>
        </div>
      </section>

      {locale === "cs" && <OperationBrief slug={props.slug} title={props.title} docs={props.docs} />}
      <section
        className="section content-block container sector-process-section typicke-zakazky-process page-below-fold"
        aria-labelledby="sector-process-heading"
      >
        <details className="sector-process-disclosure">
          <summary id="sector-process-heading">{copy.processHeading}</summary>
          <WorkProcessTimeline steps={processSteps} processAria={messages.common.cooperationProcess} />
        </details>
      </section>

      <div className="container page-inner page-below-fold">
        <section className="content-block">
          <h2>{copy.relatedServices}</h2>
          <div className="sector-related-list">
            {seoLandingLinks.map((landing) => (
              <IndexCard
                key={landing.href}
                href={link(landing.href)}
                title={landing.title}
                cta={copy.viewService}
                className="service-related-card sector-related-card"
              >
                <p className="muted">{landing.description}</p>
              </IndexCard>
            ))}
            {props.relatedServices.map((service) => (
              <IndexCard
                key={service.href}
                href={link(service.href)}
                title={service.title}
                cta={copy.viewService}
                className="service-related-card sector-related-card"
                serviceCategory={getServiceCategoryFromHref(service.href)}
                icon={<ServiceIcon href={service.href} variant="inline" size={20} />}
              >
                <p className="muted">{service.description ?? serviceCatalog.find(item => item.href === service.href)?.short}</p>
              </IndexCard>
            ))}
          </div>
        </section>

        <SectorFaqTeaser locale={locale} items={props.faq} />

        <PageCtaStrip {...pageCtaPresets.sectorDetail} primaryHref={contactHref} />
      </div>
    </main>
  );
}
