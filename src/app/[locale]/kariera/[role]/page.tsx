import "@/app/company.generated.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/Schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AuthenticPhoto } from "@/components/AuthenticPhoto";
import { getAuthenticPhoto } from "@/lib/authentic-photos";
import { careerApplicationHref, careerEmail, careerLocation, careerOpenings, careerPagePath } from "@/lib/careers";
import { careerContent } from "@/lib/i18n/careers";
import { recruitment } from "@/lib/i18n/recruitment";
import { locales, isLocale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import { localizedCanonical, pageMetadata } from "@/lib/i18n/metadata-helpers";
import { company, siteUrl } from "@/lib/site";
import styles from "../career.module.css";

type Props = { params: Promise<{ locale: string; role: string }> };
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return locales.flatMap(locale => careerOpenings.map(job => ({ locale, role: job.id })));
}

async function vacancy(params: Props["params"]) {
  const { locale, role } = await params;
  if (!isLocale(locale)) notFound();
  const ui = careerContent[locale];
  const job = ui.openings.find(item => item.id === role);
  if (!job) notFound();
  return { locale, ui, job, path: careerPagePath + "/" + role, copy: recruitment[locale] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, job, path } = await vacancy(params);
  return pageMetadata({ locale, path, title: job.title + " – " + careerLocation, description: job.description });
}

// Never use a deploy date as the date the employer first posted a vacancy.
const posted: Partial<Record<string, string>> = {
  // First publication of these listings on this site (7cc19e2).
  "merici-technik": "2026-12-07", "zivotni-prostredi": "2026-12-07"
};

export default async function RolePage({ params }: Props) {
  const { locale, ui, job, path, copy } = await vacancy(params);
  const field = job.id === "merici-technik";
  const photo = getAuthenticPhoto(field ? "mereni-emisi" : "mereni-nove-haly");
  const place = company.labAddress;
  const url = localizedCanonical(path, locale);
  const back = localizeHref(careerPagePath, locale);
  const apply = careerApplicationHref(job, ui.label);
  const ask = careerApplicationHref(job, copy.subject);
  const datePosted = posted[job.id];
  const description = [job.description, ...job.work, ...job.requirements, job.onboarding?.description,
    job.onboarding?.note, copy.terms, field && copy.physical, copy.example[field ? 0 : 1]].filter(Boolean).map(t => "<p>" + t + "</p>").join("");
  return <main className={styles.page}>
    {datePosted && <JsonLd data={{
      "@context": "https://schema.org", "@type": "JobPosting",
      title: job.title, datePosted, description, url,
      employmentType: ["FULL_TIME", "PART_TIME"],
      hiringOrganization: { "@type": "Organization", name: company.name, sameAs: siteUrl },
      jobLocation: { "@type": "Place", address: {
        "@type": "PostalAddress", streetAddress: place.street, addressLocality: place.city,
        postalCode: place.postalCode, addressCountry: "CZ"
      } }
    }} />}
    <section className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <Breadcrumbs breadcrumbsAria={ui.crumbs} items={[
            { name: ui.home, href: localizeHref("/", locale) }, { name: ui.label, href: back }, { name: job.jumpLabel }
          ]} />
          <p className={styles.eyebrow}>{careerLocation}</p>
          <h1>{job.title}</h1>
          <p className={styles.intro}>{job.description}</p>
          <p className={styles.conditions}>{copy.terms}</p>
          <div className={styles.jumpLinks}>
            <a href={apply} className={styles.heroLink} data-contact-context="recruitment">{ui.send}</a>
            <a href={ask} className={styles.heroSecondary} data-contact-context="recruitment">{copy.question}</a>
          </div>
        </div>
        {photo && <figure className={styles.figure}>
          <div className={styles.photoFrame}><AuthenticPhoto src={photo.src} position={photo.position} priority /></div>
          <figcaption>{photo.caption[locale]}</figcaption>
        </figure>}
      </div>
    </section>
    <div className={`container ${styles.pageBody}`}>
      <article className={styles.featured}>
        <header className={styles.roleHeader}>
          <h2>{copy.day}</h2>
          <p className={styles.example}>{copy.example[field ? 0 : 1]}</p>
          {field && <p className={styles.example}>{copy.physical}</p>}
        </header>
        {job.onboarding && <div className={styles.onboarding}>
          <div><strong>{job.onboarding.heading}</strong><p>{job.onboarding.description}</p></div>
          <span>{job.onboarding.note}</span>
        </div>}
        <div className={styles.roleBody}>
          <section><h2>{ui.work}</h2><ul>{job.work.map(t => <li key={t}>{t}</li>)}</ul></section>
          <section><h2>{ui.requirements}</h2><ul>{job.requirements.map(t => <li key={t}>{t}</li>)}</ul></section>
        </div>
      </article>
      <section id="nabor" tabIndex={-1} className={styles.contact}>
        <div><h2>{ui.apply}</h2><p>{ui.instructions}</p><p>{copy.note}</p><p>{place.street}, {careerLocation}</p></div>
        <div className={styles.contactLinks}>
          <a data-contact-context="recruitment" href={apply}>{ui.send} – {careerEmail}</a>
          <a data-contact-context="recruitment" href={ask}>{copy.question}</a>
          <a href={back}>{ui.roles}</a>
        </div>
      </section>
    </div>
  </main>;
}
