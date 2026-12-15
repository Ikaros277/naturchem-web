import { HomeStudyGraphic } from "@/components/HomeStudyGraphic";
import { localizeHref } from "@/lib/i18n/navigation";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./homepage.module.css";
import { getAuthenticPhoto } from "@/lib/authentic-photos";

const servicePaths = ["mereni-emisi", "mereni-hluku", "pracovni-prostredi", "hlukove-studie", "rozptylove-studie", "eia-posudky-poradenstvi"] as const;
const copy = {
  cs: [
    ["Měření emisí", "Kotelny, lakovny a výrobní linky"],
    ["Měření hluku", "Hluk na pracovišti i v okolí provozu"],
    ["Pracovní prostředí", "Hluk, prach a chemické látky"],
    ["Hlukové studie", "Akustické výpočty pro Váš projekt"],
    ["Rozptylové studie", "Posouzení vlivu na ovzduší"],
    ["EIA a dokumentace", "Oznámení záměru a odborné posudky"]
  ],
  en: [
    ["Emission measurements", "Boiler plants, paint shops and production lines"],
    ["Noise measurements", "Noise at work and around the premises"],
    ["Workplace environment", "Noise, dust and chemical substances"],
    ["Noise studies", "Acoustic calculations for your project"],
    ["Dispersion studies", "Assessment of air quality impacts"],
    ["EIA and documentation", "Project notifications and expert reports"]
  ],
  de: [
    ["Emissionsmessungen", "Kesselanlagen, Lackierereien und Fertigungslinien"],
    ["Lärmmessungen", "Lärm am Arbeitsplatz und in der Umgebung"],
    ["Arbeitsumfeld", "Lärm, Staub und chemische Stoffe"],
    ["Lärmstudien", "Akustische Berechnungen für Ihr Projekt"],
    ["Ausbreitungsstudien", "Bewertung der Luftqualitätsauswirkungen"],
    ["UVP und Dokumentation", "Vorhabenanzeigen und Gutachten"]
  ]
} as const;

export function HomeServiceIndex({ locale }: { locale: Locale }) {
  return (
    <ul className={styles.servicesGrid}>
      {servicePaths.map((slug, index) => {
        const [title, description] = copy[locale][index];
        const href = `/sluzby/${slug}`;
        const photo = getAuthenticPhoto(slug);
        const cardSrc = photo ? `${photo.base}-card-384.webp` : `/hero/${slug}-card.webp`;
        const smallSrc = photo ? `${photo.base}-card-192.webp` : `/hero/${slug}-card-192.webp`;
        return (
          <li key={slug}>
            <a className={`${styles.serviceCard} ${index < 3 ? styles.measurementCard : styles.studyCard} ${index === 5 ? styles.documentationCard : ""}`} href={localizeHref(href, locale)} data-service-placement="home_service_index">
              {index < 3 ? (
                <div className={styles.servicePhoto} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Pre-sized card WebP; no runtime image transformations. */}
                  <img
                    src={cardSrc}
                    srcSet={`${smallSrc} 192w, ${cardSrc} 384w`}
                    sizes="(max-width: 767px) 96px, (max-width: 1024px) 30vw, 280px"
                    alt=""
                    width={384}
                    height={216}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    style={{ objectPosition: photo?.cardPosition ?? photo?.position }}
                  />
                  <span className={styles.measureBadge} aria-hidden="true">
                    <svg viewBox="0 0 152 90">
                      <use href={`/graphics/home-symbols-20261215.svg#${["plant", "sound", "lab"][index]}`} />
                      {index === 0 ? <path data-motif="plume" d="M57 13c6-10 14 2 23-5m5 14c10-8 18 4 30-7" fill="none" stroke="currentColor" strokeWidth="2.3"/> :
                       index === 1 ? <>
                         <use data-motif="rotor" href="/graphics/home-symbols-20261215.svg#rotor"/>
                         <path data-motif="hum" d="M105 34q12 11 0 22m9-30q20 19 0 38m8-47q30 28 0 56" fill="none" stroke="currentColor" strokeWidth="3" />
                       </> : <g fill="#fff">
                         <circle data-motif="bubble" cx="105" cy="63" r="3" opacity="0"/>
                         <circle data-motif="bubble" cx="52" cy="64" r="3.5"/>
                         <circle data-motif="bubble" cx="65" cy="59" r="2"/>
                         <circle data-motif="bubble" cx="85" cy="34" r="4" fill="#ffc568" stroke="#173d4d"/>
                       </g>}
                    </svg>
                  </span>
                </div>
              ) : (
                <div className={styles.studyGraphic}>
                  <HomeStudyGraphic kind={index === 3 ? "noise" : index === 4 ? "air" : "plan"} />
                </div>
              )}
              <div className={styles.serviceBody}>
                <div className={styles.serviceTitle}><h3>{title}</h3></div>
                <p>{description}</p>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
