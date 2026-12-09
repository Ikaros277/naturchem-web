import { ServiceIcon } from "@/components/ServiceIcon";
import { contactCategoryUrl } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./homepage.module.css";

const campaignPaths = ["/mereni-pro-kolaudaci", "/mereni-pracovniho-prostredi-kategorizace-praci", "/pro-stavebni-firmy"];
const copy = {
  cs: { title: "Pro podniky, projektanty a ekology", kicker: "Spolupráce", needsTitle: "Měření a podklady podle situace", audiences: [
    "Podniky a specialisté EHS / BOZP",
    "Externí ekologové a environmentální firmy",
    "Projektanti, investoři a veřejná správa"
  ], partnerTitle: "Měření a podklady pro Vaše klienty", partnerLink: "Projednat spolupráci", partnerMessage: "Poptávka spolupráce pro klienta externího ekologa / environmentální firmy.\nPožadovaný rozsah a termín: ", items: [
    ["Měření pro kolaudaci", "Protokoly podle projektu nebo požadavku úřadu."],
    ["Kategorizace prací", "Měření hluku, prachu a dalších faktorů práce."],
    ["Dokumentace k projektu", "Studie, posudky a EIA pro povolovací řízení."]
  ]},
  en: { title: "For businesses, designers and environmental consultants", kicker: "Working with us", needsTitle: "Measurements and documents for your project", audiences: [
    "Businesses and EHS specialists",
    "Environmental consultants and service providers",
    "Designers, investors and public authorities"
  ], partnerTitle: "Measurements and documents for your clients", partnerLink: "Discuss cooperation", partnerMessage: "Cooperation inquiry for a client of an environmental consultant / service provider.\nRequired scope and deadline: ", items: [
    ["Building approval measurements", "Reports for your project or the authority's requirements."],
    ["Work categorisation", "Measurements of noise, dust and other workplace factors."],
    ["Project documentation", "Studies, expert reports and EIA for permitting."]
  ]},
  de: { title: "Für Unternehmen, Planer und Umweltberater", kicker: "Zusammenarbeit", needsTitle: "Messungen und Unterlagen für Ihr Vorhaben", audiences: [
    "Unternehmen und EHS-Fachkräfte",
    "Externe Umweltberater und Umweltdienstleister",
    "Planer, Investoren und öffentliche Verwaltung"
  ], partnerTitle: "Messungen und Unterlagen für Ihre Kunden", partnerLink: "Zusammenarbeit besprechen", partnerMessage: "Anfrage zur Zusammenarbeit für einen Kunden eines Umweltberaters / Umweltdienstleisters.\nGewünschter Umfang und Termin: ", items: [
    ["Messungen zur Bauabnahme", "Protokolle nach Projekt oder Behördenvorgabe."],
    ["Arbeitskategorisierung", "Messungen von Lärm, Staub und weiteren Arbeitsplatzfaktoren."],
    ["Projektunterlagen", "Studien, Gutachten und UVP für Genehmigungen."]
  ]}
} as const;

export function HomeDemandPaths({ locale }: { locale: Locale }) {
  const content = copy[locale];
  return (
    <section className={`${styles.section} ${styles.b2bSection}`} aria-labelledby="home-demand-paths-heading">
      <div className={styles.container}>
        <header className={styles.b2bIntro}>
          <span className={styles.b2bKicker}>{content.kicker}</span>
          <h2 id="home-demand-paths-heading">{content.title}</h2>
        </header>
        <ul className={styles.audienceList}>
          {content.audiences.map((title, index) => (
            <li key={title} className={styles.audienceItem} data-b2b-role={index === 0 ? "business_ehs" : index === 1 ? "environmental_partner" : "project_public_sector"}>
              <span className={styles.audienceIcon} aria-hidden="true"><ServiceIcon icon={index === 0 ? "audience-prumysl" : index === 1 ? "posudek" : "audience-investor"} size={30} /></span>
              <strong className={styles.audienceTitle}>{title}</strong>
            </li>
          ))}
        </ul>
        <div className={styles.partnerRow}>
          <span>{content.partnerTitle}</span>
          <a className={styles.partnerLink} href={localizeHref(contactCategoryUrl("nevim", content.partnerMessage), locale)} data-b2b-audience="environmental_partner">
            {content.partnerLink}
          </a>
        </div>
      </div>
    </section>
  );
}

/** Existing situation links, placed before the service catalog rather than repeated. */
export function HomeSituationPaths({ locale }: { locale: Locale }) {
  const content = copy[locale];
  return (
    <section className={`${styles.section} ${styles.needsSection}`} aria-labelledby="home-needs-heading">
      <div className={styles.container}>
        <nav className={styles.needsNav} aria-labelledby="home-needs-heading" data-service-placement="home_situation_paths">
          <h2 id="home-needs-heading">{content.needsTitle}</h2>
          <ul className={styles.situationGrid}>
            {content.items.map(([title, description], index) => (
              <li key={campaignPaths[index]}>
                <a href={localizeHref(campaignPaths[index], locale)} className={styles.situation}>
                  <span className={styles.situationIcon} aria-hidden="true"><ServiceIcon icon={index === 0 ? "contact-building" : index === 1 ? "pracovni-prostredi" : "posudek"} size={22} variant="plain" /></span>
                  <div className={styles.situationBody}>
                    <strong>{title}</strong>
                    <span className={styles.situationDescription}>{description}</span>
                  </div>
                  <span className={styles.situationArrow} aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
