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
  careerPagePath,
  type CareerOpening
} from "@/lib/careers";
import { localizedCanonical, pageMetadata } from "@/lib/i18n/metadata-helpers";
import { localizeHref } from "@/lib/i18n/navigation";
import { company } from "@/lib/site";
import type { Locale } from "@/lib/i18n/locales";
import { recruitment } from "@/lib/i18n/recruitment";
import { WorkPhotos } from "./WorkPhotos";
import styles from "./career.module.css";

type Props = { params: Promise<{ locale: string }> };

import { careerContent, type CareerContent } from "@/lib/i18n/careers";
import { locales, isLocale } from "@/lib/i18n/locales";

export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = careerContent[locale];
  return pageMetadata({ locale, path: careerPagePath, absoluteTitle: ui.title, description: ui.description });
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {down ? <path d="M12 5v14m-6-6 6 6 6-6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
    </svg>
  );
}

function JobCard({ opening, featured, ui, locale }: { locale: Locale; ui: CareerContent; opening: CareerOpening; featured: boolean }) {
  const headingId = `${opening.id}-heading`;
  return (
    <article id={opening.id} tabIndex={-1} aria-labelledby={headingId} className={featured ? styles.featured : styles.opening}>
      <header className={styles.roleHeader}>
        <p className={styles.roleArea}>{opening.area}</p>
        <h3 id={headingId}>{opening.title}</h3>
        <p className={styles.roleDescription}>{opening.description}</p>
        <strong className={styles.roleTerms}>{recruitment[locale].terms}</strong>
        {featured && <p className={styles.roleDescription}>{recruitment[locale].physical}</p>}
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
        <section aria-label={ui.work}>
          <h4>{ui.work}</h4>
          <ul>{opening.work.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section aria-label={ui.requirements}>
          <h4>{ui.requirements}</h4>
          <ul>{opening.requirements.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>
      <div className={styles.roleFooter}>
        <a href={localizeHref(careerPagePath + "/" + opening.id, locale)} className={styles.detailLink}>
          {recruitment[locale].more} <Arrow />
        </a>
        <a
          href={careerApplicationHref(opening, ui.label)}
          data-contact-context="recruitment"
          className={featured ? styles.primaryLink : styles.secondaryLink}
          aria-label={`${ui.send} – ${opening.title}`}
        >
          {ui.send} <Arrow />
        </a>
      </div>
    </article>
  );
}

export default async function CareerPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = careerContent[locale];
  const copy = recruitment[locale];
  const heroPhoto = getAuthenticPhoto("homepage-mereni");
  const pageUrl = localizedCanonical(careerPagePath, locale);

  return (
    <main className={styles.page} aria-labelledby="kariera-heading">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: localizedCanonical("/", locale) },
          { "@type": "ListItem", position: 2, name: ui.label, item: pageUrl }
        ]
      }} />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Breadcrumbs items={[{ name: ui.home, href: localizeHref("/", locale) }, { name: ui.label }]} breadcrumbsAria={ui.crumbs} />
            <p className={styles.eyebrow}>{ui.label} · {careerLocation}</p>
            <h1 id="kariera-heading">{copy.heading}</h1>
            <p className={styles.intro}>{copy.intro}</p>
            <nav className={styles.jumpLinks} aria-label={ui.jump}>
              {ui.openings.map((opening, index) => (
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
              <figcaption>{heroPhoto.caption[locale]} · {ui.photo}</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <div className={`container ${styles.pageBody}`}>
        <section aria-labelledby="volne-pozice" className={styles.positions}>
          <div className={styles.sectionHeading}>
            <h2 id="volne-pozice" tabIndex={-1}>{ui.roles}</h2>
            <p>{company.labAddress.street}, {careerLocation}</p>
          </div>
          <div className={styles.openings}>
            {ui.openings.map((opening) => (
              <JobCard locale={locale} ui={ui} key={opening.id} opening={opening} featured={opening.id === "merici-technik"} />
            ))}
          </div>
        </section>

        <WorkPhotos locale={locale} />
        <section id="nabor" tabIndex={-1} className={styles.contact} aria-labelledby="nabor-heading">
          <div>
            <h2 id="nabor-heading">{ui.apply}</h2>
            <p>{ui.instructions}</p>
            <p>{copy.note}</p>
          </div>
          <div className={styles.contactLinks}>
            <a href={`mailto:${careerEmail}`} data-contact-context="recruitment">{careerEmail}</a>
            {ui.openings.map(job => <a key={job.id} data-contact-context="recruitment"
              href={careerApplicationHref(job, copy.subject)}>{copy.question} – {job.jumpLabel}</a>)}
          </div>
        </section>
      </div>
    </main>
  );
}
