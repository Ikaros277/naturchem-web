import { ServiceIcon } from "@/components/ServiceIcon";
import { contactCategoryUrl } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./homepage.module.css";

const situationPaths = [
  {
    href: "/mereni-pro-kolaudaci", photo: "/hero/authentic-2026-10/prumyslova-hala-card-384.webp",
    smallPhoto: "/hero/authentic-2026-10/prumyslova-hala-card-192.webp", width: 384, height: 216, position: "58% center"
  },
  {
    href: "/mereni-pracovniho-prostredi-kategorizace-praci", photo: "/hero/authentic-2026-10-06/rucni-bruska-card-384.webp",
    smallPhoto: "/hero/authentic-2026-10-06/rucni-bruska-card-192.webp", width: 384, height: 216, position: "65% 42%"
  },
  {
    href: "/pro-stavebni-firmy", photo: "/hero/service-cards-2026-10/eia-oznameni-zameru-320.webp",
    smallPhoto: null, width: 320, height: 180, position: "48% 65%"
  }
] as const;
const situationPhotoSizes = "(max-width: 359px) 90px, (max-width: 599px) 130px, (max-width: 767px) 240px, (max-width: 1023px) 100px, 153px";
const copy = {
  cs: { kicker: "Spolupráce", needsTitle: "Měření a podklady podle situace", audiences: ["Podniky a BOZP","Externí ekologové","Projektanti a investoři"],
    summaries: [
      "Vyberte typ provozu a zjistěte, jaká měření připadají v úvahu.",
      "Pro Vaše klienty zajistíme měření a připravíme podklady pro jednání s úřady.",
      "K projektu dodáme i jedinou přílohu, třeba rozptylovou studii k navržené kotelně."
    ],
    actions: ["Vybrat provoz","Technické přílohy"],
    partnerLink: "Projednat spolupráci", partnerMessage: "Poptávka spolupráce pro klienta externího ekologa / environmentální firmy.\nPožadovaný rozsah a termín: ", items: [
    ["Měření pro kolaudaci", "Protokoly podle projektu nebo požadavku úřadu."],
    ["Kategorizace prací", "Měření hluku, prachu a dalších faktorů práce."],
    ["Dokumentace k projektu", "Studie, posudky a EIA pro povolovací řízení."]
  ]},
  en: { kicker: "Working with us", needsTitle: "Measurements and documents for your project", audiences: ["Businesses and EHS teams","Environmental consultants","Designers and investors"],
    summaries: [
      "Find measurements relevant to your type of operation.",
      "We measure on your clients’ sites and prepare reports for the authorities.",
      "We can supply an individual technical report, such as a dispersion study for a proposed boiler plant."
    ],
    actions: ["Explore industries","Technical reports"],
    partnerLink: "Discuss cooperation", partnerMessage: "Cooperation inquiry for a client of an environmental consultant / service provider.\nRequired scope and deadline: ", items: [
    ["Building approval measurements", "Reports for your project or the authority's requirements."],
    ["Work categorisation", "Measurements of noise, dust and other workplace factors."],
    ["Project documentation", "Studies, expert reports and EIA for permitting."]
  ]},
  de: { kicker: "Zusammenarbeit", needsTitle: "Messungen und Unterlagen für Ihr Vorhaben", audiences: ["Betriebe und Arbeitsschutz","Externe Umweltberater","Planer und Investoren"],
    summaries: [
      "Welche Messungen passen zu Ihrem Betrieb? Wählen Sie Ihre Branche.",
      "Wir messen bei Ihren Kunden vor Ort und erstellen Unterlagen für die Behörden.",
      "Wir erstellen auch einzelne Fachbeiträge, etwa eine Ausbreitungsrechnung für eine geplante Heizzentrale."
    ],
    actions: ["Branche wählen","Fachbeiträge ansehen"],
    partnerLink: "Zusammenarbeit besprechen", partnerMessage: "Anfrage zur Zusammenarbeit für einen Kunden eines Umweltberaters / Umweltdienstleisters.\nGewünschter Umfang und Termin: ", items: [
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
        <h2 className={styles.cooperationTitle} id="home-demand-paths-heading">{content.kicker}</h2>
        <ul className={styles.audienceList}>
          {content.audiences.map((title, index) => {
            const partner = index === 1;
            const target = partner ? contactCategoryUrl("nevim", content.partnerMessage)
              : index === 0 ? "/provozy-a-technologie" : "/sluzby/technicke-prilohy";
            return (
              <li key={title} className={styles.audienceItem} data-b2b-role={index === 0 ? "business_ehs" : partner ? "environmental_partner" : "project_public_sector"}>
                <a className={styles.audienceLink} href={localizeHref(target, locale)} data-b2b-audience={partner ? "environmental_partner" : undefined}>
                  <span className={styles.audienceIcon} aria-hidden="true"><ServiceIcon icon={index === 0 ? "audience-prumysl" : partner ? "posudek" : "audience-investor"} size={38} /></span>
                  <strong className={styles.audienceTitle}>{title}</strong>
                  <span className={styles.audienceSummary}>{content.summaries[index]}</span>
                  <span className={styles.audienceAction}>{partner ? content.partnerLink : content.actions[index === 0 ? 0 : 1]}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Keep the three entry points ahead of the photo in reading and mobile order. */
export function HomeSituationPaths({ locale }: { locale: Locale }) {
  const content = copy[locale];
  return (
    <nav className={styles.needsNav} aria-labelledby="home-needs-heading" data-service-placement="home_situation_paths">
      <h2 id="home-needs-heading">{content.needsTitle}</h2>
      <ul className={styles.situationGrid}>
        {content.items.map(([title, description], index) => {
          const entry = situationPaths[index];
          return (
            <li key={entry.href}>
              <a href={localizeHref(entry.href, locale)} className={styles.situation}>
                <span className={styles.situationBody}>
                  <strong>{title}</strong>
                  <span className={styles.situationDescription}>{description}</span>
                </span>
                <span className={styles.situationMedia} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Pre-sized static WebP, with no runtime transformations. */}
                  <img
                    src={entry.photo}
                    srcSet={entry.smallPhoto ? `${entry.smallPhoto} 192w, ${entry.photo} 384w` : undefined}
                    sizes={entry.smallPhoto ? situationPhotoSizes : undefined}
                    alt=""
                    width={entry.width}
                    height={entry.height}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    style={{ objectPosition: entry.position }}
                  />
                </span>
                <span className={styles.situationArrow} aria-hidden="true">
                  <svg width="19" height="19" viewBox="0 0 24 24" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 12h14m-5.5-5.5 5.5 5.5-5.5 5.5" />
                  </svg>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
