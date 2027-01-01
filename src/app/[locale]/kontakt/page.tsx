import "@/app/contact.generated.css";
import type { Metadata } from "next";
import { ContactFormSection } from "@/components/ContactFormSection";
import { ContactPageHeroMedia } from "@/components/ContactPageMedia";
import { ContactQuickLinks } from "@/components/ContactQuickLinks";
import { CopyContact } from "@/components/CopyContact";
import { PageHeroBand } from "@/components/PageHeroBand";
import { ServiceIcon } from "@/components/ServiceIcon";
import { company, getCompanyOffices, siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/Schema";
import { getPageHeroTheme } from "@/lib/hero-images";
import "../contact-forms.css";
import { getPriorityContactServiceChoices } from "@/lib/i18n/contact-inquiry-i18n";
import { getMessages } from "@/lib/i18n/get-messages";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { localizeHref } from "@/lib/i18n/navigation";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { buildContactPageJsonLd } from "@/lib/organization-jsonld";
import { ScopedMessagesProvider } from "@/lib/i18n/locale-context";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const messages = await getMessages(locale);
  return pageMetadata({
    locale,
    path: "/kontakt",
    absoluteTitle: messages.contact.metaTitle,
    description: messages.contact.metaDescription
  });
}

const companyOffices = getCompanyOffices();
const localNoisePages: Record<string, string> = {
  "České Budějovice": "/mereni-hluku-ceske-budejovice/",
  "Havlíčkův Brod": "/mereni-hluku-havlickuv-brod/",
  "Praha 5": "/mereni-hluku-praha/"
};
const primaryPhoneHref = `tel:${company.phones[0].replaceAll(" ", "")}`;

export default async function Page({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const serviceChoices = getPriorityContactServiceChoices(locale);
  const messages = await getMessages(locale);
  const link = (href: string) => localizeHref(href, locale);
  const billingDetails = [company.name, company.address.street,
    company.address.postalCode + " " + company.address.city,
    messages.common.ico + ": " + company.ico, messages.common.dic + ": " + company.dic].join("\n");
  const pageUrl = `${siteUrl}${link("/kontakt")}/`.replace(/([^:]\/)\/+/g, "$1");

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: messages.common.breadcrumbHome, item: `${siteUrl}${link("/")}/` },
      { "@type": "ListItem", position: 2, name: messages.contact.eyebrow, item: pageUrl }
    ]
  };

  const heroTheme = getPageHeroTheme("/kontakt");

  return (
    <main className="section contact-page premium-page">
      <JsonLd data={buildContactPageJsonLd(locale)} />
      <JsonLd data={breadcrumbData} />
      <PageHeroBand
        locale={locale}
        theme={heroTheme}
        breadcrumbs={[
          { name: messages.common.breadcrumbHome, href: link("/") },
          { name: messages.contact.eyebrow }
        ]}
        className="page-hero-band--contact"
        plain
      >
        <div className="contact-hero-grid">
          <header className="premium-page-hero contact-hero page-hero--photo">
            <div>
              <p className="eyebrow">{messages.contact.eyebrow}</p>
              <h1>{messages.contact.title}</h1>
              <p className="page-lead">{messages.contact.lead}</p>
              <ContactQuickLinks writtenFirst={locale === "de"} phoneLabel={messages.contact.phone} emailLabel={messages.contact.email} />
              <a className="contact-form-jump" href="#poptavkovy-formular">
                {messages.contactForm.formTitle} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </header>
          <ScopedMessagesProvider messages={{ contact: messages.contact }}>
            <ContactPageHeroMedia />
          </ScopedMessagesProvider>
        </div>
      </PageHeroBand>

      <section
        className="section content-block container page-first-section contact-form-section"
        aria-labelledby="poptavka-heading"
      >
        <article className="card contact-form-panel contact-page-card">
          <ScopedMessagesProvider messages={{ contactForm: messages.contactForm }}>
            <ContactFormSection serviceChoices={serviceChoices} />
          </ScopedMessagesProvider>
        </article>
      </section>

      <section className="section content-block container contact-company-section contact-page-last-section">
        <article className="card contact-info-panel contact-page-card">
          <h2>{messages.contact.detailsTitle}</h2>
          <ScopedMessagesProvider messages={{ contactForm: messages.contactForm }}>
          <div className="contact-company-grid">
            <div className="contact-company-column">
              <h3 className="contact-column-head contact-column-head--panel">
                <ServiceIcon icon="contact-building" variant="inline" size={20} />
                {messages.contact.company}
              </h3>
              <div className="contact-panel-body">
                <strong>{company.name}</strong>
                <span className="contact-info-meta">
                  <span>{messages.common.ico}: {company.ico} <CopyContact label={messages.common.ico} value={company.ico} /></span>
                  <span>{messages.common.dic}: {company.dic} <CopyContact label={messages.common.dic} value={company.dic} /></span>
                </span>
                <CopyContact billing value={billingDetails} />
              </div>
            </div>
            <div className="contact-company-column">
              <h3 className="contact-column-head contact-column-head--panel">
                <ServiceIcon icon="contact-user" variant="inline" size={20} />
                {messages.contact.contactPerson}
              </h3>
              <div className="contact-channel-list">
                <div className="contact-channel-block">
                  <span className="contact-info-label">{messages.contact.contactPersonLabel}</span>
                  <strong>{company.person}</strong>
                </div>
                <div className="contact-channel-block">
                  <span className="contact-info-label">{messages.contact.phone}</span>
                  <p className="contact-channel-lines">
                    <span><a href={primaryPhoneHref}>{company.phones[0]}</a> <CopyContact label={company.phones[0]} value={company.phones[0]} /></span>
                    <span><a href={`tel:${company.phones[1].replaceAll(" ", "")}`}>{company.phones[1]}</a> <CopyContact label={company.phones[1]} value={company.phones[1]} /></span>
                  </p>
                </div>
                <div className="contact-channel-block">
                  <span className="contact-info-label">{messages.contact.email}</span>
                  <span><a href={`mailto:${company.email}`}>{company.email}</a> <CopyContact label={messages.contact.email} value={company.email} /></span>
                </div>
              </div>
            </div>
            <div className="contact-company-column contact-company-column--offices">
              <h3 className="contact-column-head contact-column-head--panel">
                <ServiceIcon icon="contact-map-pin" variant="inline" size={20} />
                {messages.contact.offices}
              </h3>
              <ul className="contact-office-list">
                {companyOffices.map((office) => (
                  <li
                    key={office.label}
                    className={office.isRegisteredOffice ? "contact-office-item contact-office-item--registered" : "contact-office-item"}
                  >
                    {office.isRegisteredOffice && <span className="contact-office-label">{messages.contact.registeredOffice}</span>}
                    <strong>{office.label}</strong>
                    <span>
                      {office.street}, {office.postalCode} {office.city}
                    </span>
                    {office.city === company.labAddress.city && (
                      <a href={link("/jihocesky-kraj")}>
                        {locale === "cs" ? "Měření a studie v Jihočeském kraji" : locale === "de" ? "Messungen und Studien in Südböhmen" : "Measurements and studies in South Bohemia"}
                      </a>
                    )}
                    {locale === "cs" && localNoisePages[office.city] && (
                      <a href={localNoisePages[office.city]}>
                        Měření hluku – {office.city === "Praha 5" ? "Praha" : office.city}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </ScopedMessagesProvider>
        </article>
      </section>
    </main>
  );
}
