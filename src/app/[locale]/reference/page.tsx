import { PracticeNav } from "@/components/PracticeNav";
import "@/app/references.generated.css";
import type { Metadata } from "next";
import { PageHeroBand } from "@/components/PageHeroBand";
import { PageCtaStrip } from "@/components/PageCtaStrip";
import { ReferenceExamplesIndex } from "@/components/ReferenceExamplesIndex";
import { ReferencePhotoShowcase } from "@/components/ReferencePhotoShowcase";
import { referencePhotographs } from "@/lib/reference-photographs";
import { JsonLd } from "@/components/Schema";
import { getPageCtaPresets } from "@/lib/i18n/cta-i18n";
import { getReferenceContent, getReferenceExampleGroups } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/get-messages";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { localizeHref } from "@/lib/i18n/navigation";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { ClientLogosGrid } from "@/components/ClientLogosGrid";
import { LocaleLink } from "@/lib/i18n/locale-link";
import { toReferenceExampleListingMap } from "@/lib/reference-example-listing";
import { siteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const messages = await getMessages(locale);
  return pageMetadata({
    locale,
    path: "/reference",
    absoluteTitle: messages.reference.metaTitle,
    description: messages.reference.metaDescription
  });
}

export default async function ReferencePage({ params }: Props) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const messages = await getMessages(locale);
  const reference = await getReferenceContent(locale);
  const exampleGroups = await getReferenceExampleGroups(locale);
  const completeExamplesById = reference.getReferenceExamplesById();
  const examplesById = toReferenceExampleListingMap(completeExamplesById);
  const featuredIds = referencePhotographs.map(photo => photo.exampleId);
  const pageCtaPresets = getPageCtaPresets(locale);
  const link = (href: string) => localizeHref(href, locale);
  const pageUrl = `${siteUrl}${link("/reference")}/`.replace(/([^:]\/)\/+/g, "$1");

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: messages.common.breadcrumbHome, item: `${siteUrl}${link("/")}/` },
      { "@type": "ListItem", position: 2, name: messages.reference.breadcrumb, item: pageUrl }
    ]
  };

  return (
    <main className="section reference-page premium-page">
      <JsonLd data={breadcrumbData} />
      <PageHeroBand
        locale={locale}
        theme="mereni-emisi"
        breadcrumbs={[
          { name: messages.common.breadcrumbHome, href: link("/") },
          { name: messages.reference.breadcrumb }
        ]}
      >
        <header className="premium-page-hero page-hero--photo">
          <h1>{messages.reference.pageTitle}</h1>
          <p className="page-lead">{reference.referenceIntro}</p>
        </header>
      </PageHeroBand>
      {locale === "cs" && <PracticeNav current="reference" />}

      <ReferencePhotoShowcase examplesById={completeExamplesById} locale={locale} />

      <section className={`section content-block container${locale === "cs" ? "" : " page-first-section"}`} id="zakaznici">
        <h2>{messages.reference.customersTitle}</h2>
        <p className="muted section-intro">{reference.referenceCustomersIntro}</p>
        <ClientLogosGrid expandable />
        <div className="btn-row">
          <a className="button secondary" href={link("/o-spolecnosti-naturchem#tym")}>
            {locale === "cs" ? "Kdo na zakázkách pracuje" : locale === "de" ? "Unser Team" : "Meet the team"}
          </a>
          <a className="button secondary" href={link("/akreditace-autorizace-dokumenty")}>
            {locale === "cs" ? "Akreditace a autorizace" : locale === "de" ? "Akkreditierung und Zulassungen" : "Accreditation and authorisations"}
          </a>
        </div>
      </section>

      <section className="section section-surface accordion-index-surface content-block container" id="priklady">
        <h2>{reference.referenceExamplesHeading}</h2>
        <ReferenceExamplesIndex examplesById={examplesById} groups={exampleGroups} locale={locale} featuredIds={featuredIds} />
      </section>

      <section className="section content-block container satisfaction-survey-teaser">
        <article className="card satisfaction-survey-teaser-card">
          <h2>{messages.reference.surveyTeaserTitle}</h2>
          <p className="muted">{messages.reference.surveyTeaserText}</p>
          <div className="btn-row">
            <LocaleLink href="/dotaznik-spokojenosti" className="button secondary">
              {messages.reference.surveyTeaserLink}
            </LocaleLink>
          </div>
        </article>
      </section>

      <PageCtaStrip {...pageCtaPresets.reference} className="container" />
    </main>
  );
}
