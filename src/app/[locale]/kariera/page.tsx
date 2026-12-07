import "@/app/company.generated.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuthenticPhoto } from "@/components/AuthenticPhoto";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/Schema";
import { getAuthenticPhoto } from "@/lib/authentic-photos";
import {
  careerApplicationHref,
  careerEmail,
  careerLocation,
  careerOpenings,
  careerPagePath,
  type CareerOpening
} from "@/lib/careers";
import { localizedCanonical, pageMetadata } from "@/lib/i18n/metadata-helpers";
import { localizeHref } from "@/lib/i18n/navigation";
import { company, siteUrl } from "@/lib/site";
import styles from "./career.module.css";

type Props = { params: Promise<{ locale: string }> };

const description = "Měřicí technik a odborná práce na studiích v Českých Budějovicích. Přehled práce, zaškolení technika a kontakt pro přihlášení.";

export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "cs" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).locale !== "cs") notFound();
  const metadata = pageMetadata({
    locale: "cs",
    path: careerPagePath,
    absoluteTitle: "Volné pozice v Českých Budějovicích | NATURCHEM",
    description,
    availableLocales: ["cs"]
  });
  return {
    ...metadata,
    openGraph: metadata.openGraph ? { ...metadata.openGraph, alternateLocale: undefined } : undefined
  };
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {down ? <path d="M12 5v14m-6-6 6 6 6-6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
    </svg>
  );
}

function JobCard({ opening, featured }: { opening: CareerOpening; featured: boolean }) {
  const headingId = `${opening.id}-heading`;
  return (
    <article id={opening.id} tabIndex={-1} aria-labelledby={headingId} className={featured ? styles.featured : styles.opening}>
      <header className={styles.roleHeader}>
        <p className={styles.roleArea}>{opening.area}</p>
        <h3 id={headingId}>{opening.title}</h3>
        <p className={styles.roleDescription}>{opening.description}</p>
      </header>
      {opening.onboarding ? (
        <section className={styles.onboarding} aria-labelledby={`${opening.id}-onboarding`}>
          <div>
            <h4 id={`${opening.id}-onboarding`}>{opening.onboarding.heading}</h4>
            <p>{opening.onboarding.description}</p>
          </div>
          <span>{opening.onboarding.note}</span>
        </section>
      ) : null}
      <div className={styles.roleBody}>
        <section aria-label="Náplň práce">
          <h4>Náplň práce</h4>
          <ul>{opening.work.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section aria-label="Předpoklady pro pozici">
          <h4>Předpoklady pro pozici</h4>
          <ul>{opening.requirements.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      <div className={styles.roleFooter}>
        <span className={styles.roleLocation}>{careerLocation}</span>
        <a
          href={careerApplicationHref(opening)}
          data-contact-context="recruitment"
          className={featured ? styles.primaryLink : styles.secondaryLink}
          aria-label={`Poslat životopis – ${opening.title}`}
        >
          Poslat životopis <Arrow />
        </a>
      </div>
    </article>
  );
}

export default async function CareerPage({ params }: Props) {
  if ((await params).locale !== "cs") notFound();
  const heroPhoto = getAuthenticPhoto("homepage-mereni");
  const pageUrl = localizedCanonical(careerPagePath, "cs");

  return (
    <main className={styles.page} aria-labelledby="kariera-heading">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Úvod", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Kariéra", item: pageUrl }
        ]
      }} />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Breadcrumbs items={[{ name: "Úvod", href: "/" }, { name: "Kariéra" }]} breadcrumbsAria="Drobečková navigace" />
            <p className={styles.eyebrow}>Kariéra · {careerLocation}</p>
            <h1 id="kariera-heading">Volné pracovní pozice</h1>
            <p className={styles.intro}>Hledáme posilu pro měření v průmyslových provozech a pro práci na odborných studiích v oblasti životního prostředí.</p>
            <nav className={styles.jumpLinks} aria-label="Přejít na pracovní pozici">
              {careerOpenings.map((opening, index) => (
                <a key={opening.id} href={`#${opening.id}`} className={index === 0 ? styles.heroLink : styles.heroSecondary}>
                  {opening.jumpLabel} <Arrow down />
                </a>
              ))}
            </nav>
          </div>
          {heroPhoto ? (
            <figure className={styles.figure}>
              <div className={styles.photoFrame}>
                <AuthenticPhoto src={heroPhoto.src} position={heroPhoto.position} priority />
              </div>
              <figcaption>{heroPhoto.caption.cs} · Fotografie NATURCHEM</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <div className={`container ${styles.pageBody}`}>
        <section aria-labelledby="volne-pozice" className={styles.positions}>
          <div className={styles.sectionHeading}>
            <h2 id="volne-pozice" tabIndex={-1}>Koho hledáme</h2>
            <p>{company.labAddress.street}, {careerLocation}</p>
          </div>
          <div className={styles.openings}>
            {careerOpenings.map((opening) => (
              <JobCard key={opening.id} opening={opening} featured={opening.id === "merici-technik"} />
            ))}
          </div>
        </section>

        <section className={styles.contact} aria-labelledby="nabor-heading">
          <div>
            <h2 id="nabor-heading">Přihláška e-mailem</h2>
            <p>Pošlete nám krátké představení a životopis. Tlačítko u každé nabídky předvyplní název pozice do předmětu e-mailu.</p>
          </div>
          <div className={styles.contactLinks}>
            <a href={`mailto:${careerEmail}`} data-contact-context="recruitment">{careerEmail}</a>
            <a href={localizeHref("/o-spolecnosti-naturchem", "cs")}>O společnosti NATURCHEM <Arrow /></a>
          </div>
        </section>
      </div>
    </main>
  );
}
