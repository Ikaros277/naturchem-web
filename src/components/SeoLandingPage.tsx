import { DemandLandingLayout } from "@/components/DemandLandingLayout";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordionList } from "@/components/FaqAccordionList";
import { PageCtaStrip } from "@/components/PageCtaStrip";
import { JsonLd } from "@/components/Schema";
import { getCtaCopy } from "@/lib/i18n/cta-i18n";
import { getMessages } from "@/lib/i18n/get-messages";
import { localizeHref } from "@/lib/i18n/navigation";
import { getSeoLandingCopy } from "@/lib/i18n/seo-landing-i18n";
import type { Locale } from "@/lib/i18n/locales";
import { contactCategoryUrl, contactUrl } from "@/lib/contact-url";
import { getExtraLandingFaq } from "@/lib/landing-blocks";
import { renderRichText, stripRichText } from "@/lib/rich-text";
import type { SeoLanding } from "@/lib/seo-landings";
import { company, siteUrl } from "@/lib/site";

const specificBriefs: Record<string, string> = {
  "autorizovana-osoba-mereni-emisi": "Poptávám autorizované měření emisí. Provozovna a typ zdroje:",
  "mereni-emisi-kotelen": "Poptávám měření emisí kotelny. Místo, palivo a typ kotle:",
  "mereni-emisi-lakoven": "Poptávám měření emisí z lakovny. Místo, druh lakování a výduchy:",
  "mereni-emisi-bioplynovych-stanic": "Poptávám měření emisí bioplynové stanice. Místo a typ jednotky:",
  "mereni-emisi-drevozpracujicich-provoze": "Poptávám měření emisí z odsávání při zpracování dřeva. Provoz a výduchy:",
  "mereni-emisi-dieselagregat": "Poptávám měření emisí dieselagregátu. Místo, typ a způsob využití (např. záložní zdroj):",
  "mereni-emisi-susaren": "Poptávám měření emisí ze sušárny. Místo, sušený materiál a palivo:",
  "ispop-rocni-hlaseni-emise": "Poptávám roční hlášení emisí do ISPOP. Provozovna a ohlašovaný rok:",
  "mereni-prasnosti": "Poptávám měření prašnosti na pracovišti. Místo, činnost a zpracovávaný materiál:",
  "mereni-hluku-ceske-budejovice": "Poptávám měření hluku. Obec, zdroj hluku a účel měření:",
  "mereni-hluku-tepelneho-cerpadla-vzt": "Poptávám měření hluku zařízení. Typ zařízení, obec a doba provozu:",
  "mereni-pracovniho-prostredi-kategorizace-praci": "Potřebujeme měření pro kategorizaci prací. Místo, profese a činnosti během směny:",
  "rozptylova-studie-povoleni": "Poptávám rozptylovou studii pro povolení provozu. Místo, zdroj a plánovaná změna:"
};

// Where one page covers different assignments, carry the subject, not a guessed service.
const openBriefs: Record<string, string> = {
  "pro-stavebni-firmy": "Poptávám podklady pro stavbu. Místo, fáze projektu a požadavek:",
  "podklady-pro-khs": "Potřebujeme podklady pro hygienickou stanici. Provozovna a požadavek KHS:",
  "podklady-pro-cizp": "Potřebujeme podklady pro ČIŽP nebo krajský úřad. Zdroj a požadavek úřadu:",
  "mereni-tezkych-kovu-emise": "Poptávám měření kovů. Místo odběru (výduch nebo pracoviště) a sledované látky:"
};

type Props = {
  landing: SeoLanding;
  locale: Locale;
};

export async function SeoLandingPage({ landing, locale }: Props) {
  const messages = await getMessages(locale);
  const copy = getSeoLandingCopy(locale);
  const ctaCopy = getCtaCopy(locale);
  const link = (href: string) => localizeHref(href, locale);
  const pageUrl = `${siteUrl}${link(`/${landing.slug}`)}/`.replace(/([^:]\/)\/+/g, "$1");
  const brief = locale === "cs" ? openBriefs[landing.slug] : undefined;
  const contactHref = link(brief
    ? contactCategoryUrl("nevim", brief)
    : contactUrl(landing.contactService, locale === "cs" ? specificBriefs[landing.slug] : undefined));

  const serviceData = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: landing.h1,
    name: landing.h1,
    provider: { "@id": `${siteUrl}/#organization`, "@type": "Organization", name: company.name },
    areaServed: landing.areaServed
      ? { "@type": landing.areaServed.type, name: landing.areaServed.name }
      : { "@type": "Country", name: "Czech Republic" },
    url: pageUrl,
    description: stripRichText(landing.intro)
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: copy.breadcrumbHome, item: `${siteUrl}${link("/")}/`.replace(/([^:]\/)\/+/g, "$1") },
      { "@type": "ListItem", position: 2, name: copy.breadcrumbServices, item: `${siteUrl}${link("/sluzby")}/`.replace(/([^:]\/)\/+/g, "$1") },
      { "@type": "ListItem", position: 3, name: landing.h1, item: pageUrl }
    ]
  };

  const allFaq = [...(landing.faq ?? []), ...getExtraLandingFaq(landing.slug, locale)];

  const faqData = allFaq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: allFaq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer }
        }))
      }
    : null;

  const entitySummary = copy.entitySummary
    .replace("{company}", company.name)
    .replace("{service}", landing.h1);

  if (landing.layout === "demand") {
    return <DemandLandingLayout landing={landing} locale={locale} contactHref={contactHref} faq={allFaq} schemas={<>
      <JsonLd data={serviceData} /><JsonLd data={breadcrumbData} />{faqData ? <JsonLd data={faqData} /> : null}
    </>} />;
  }

  return (
    <main className="container section seo-demand-landing">
      <JsonLd data={serviceData} />
      <JsonLd data={breadcrumbData} />
      {faqData ? <JsonLd data={faqData} /> : null}
      <Breadcrumbs
        breadcrumbsAria={messages.common.breadcrumbsAria}
        items={[
          { name: copy.breadcrumbHome, href: link("/") },
          { name: copy.breadcrumbServices, href: link("/sluzby") },
          { name: landing.h1 }
        ]}
      />
      <h1>{landing.h1}</h1>
      <p className="seo-landing-entity-summary">{entitySummary}</p>
      <p className="page-lead">{landing.intro}</p>

      {landing.sections.map((section) => (
        <section key={section.heading ?? section.paragraphs[0]?.slice(0, 40)} className="content-block">
          {section.heading ? <h2>{section.heading}</h2> : null}
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 48)}>{renderRichText(p)}</p>
          ))}
        </section>
      ))}

      {landing.relatedLinks?.length ? (
        <section className="content-block seo-demand-related" aria-labelledby="seo-related-heading">
          <h2 id="seo-related-heading">{copy.relatedSolutions}</h2>
          <div className="seo-demand-related-grid">
            {landing.relatedLinks.map((item) => (
              <Link key={item.href} href={link(item.href)} className="card seo-demand-related-card">
                <strong>{item.label}</strong>
                <span>{item.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {landing.faq?.length ? (
        <section className="content-block seo-demand-faq" aria-labelledby="seo-demand-faq-heading">
          <h2 id="seo-demand-faq-heading">{copy.faqTitle}</h2>
          <FaqAccordionList
            items={landing.faq.map((item) => ({ q: item.question, paragraphs: [item.answer] }))}
          />
        </section>
      ) : null}

      <PageCtaStrip
        text={copy.ctaText}
        primaryLabel={ctaCopy.globalCta}
        primaryHref={contactHref}
        secondaryLabel={copy.generalServicePage}
        secondaryHref={link(landing.serviceHref)}
        className="content-block"
      />
      {landing.oboryHref ? (
        <p className="content-block">
          <Link href={link(landing.oboryHref)}>{copy.relatedFacility}</Link>
        </p>
      ) : null}
    </main>
  );
}
