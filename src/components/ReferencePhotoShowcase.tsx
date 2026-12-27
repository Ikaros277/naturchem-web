import { photoCopy, showcase } from "@/lib/i18n/reference-photos";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import { contactUrl } from "@/lib/contact-url";
import { isValidContactService } from "@/lib/contact-services";
import { getContactServiceChoice } from "@/lib/i18n/contact-inquiry-i18n";
import { serviceEnquiry } from "@/lib/i18n/service-enquiry";
import { getCzechServiceSearchSupport } from "@/lib/service-search-support";
import { getServiceInquiryIntent } from "@/lib/service-commercial-intent";
import { caseMeasurement } from "@/lib/case-measurement";
import type { ReferenceExample } from "@/lib/reference-content";
import { getReferencePhotographSources, referencePhotographs } from "@/lib/reference-photographs";
import { ReferenceHashTarget } from "./ReferenceHashTarget";
import styles from "./reference-photo-showcase.module.css";

const featuredIds = ["hala-pp", "tcp-hluk", "kovovyroba-vibrace"];
const moreId = "dalsi-fotograficke-reference";

function ReferencePhotoCard({ photo: original, example, locale }: { locale: Locale; photo: (typeof referencePhotographs)[number]; example: ReferenceExample }) {
  const photo = photoCopy(original, locale);
  const ui = showcase[locale];
  const sources = getReferencePhotographSources(photo);
  const enquiry = example.id === "kovovyroba-vibrace"
    ? caseMeasurement("mereni-vibraci-ruce", locale)
    : undefined;
  const slug = example.href.replace(/^\/sluzby\//, "");
  if (!isValidContactService(example.contactService)) throw Error("Unknown photo service: " + example.id);
  // The paint shop has its own service page but shares the workplace form option.
  const serviceLabel = slug === "mereni-diisokyanatu"
    ? ui.diisocyanates
    : getContactServiceChoice(locale, example.contactService).label;
  const brief = locale === "cs"
    ? getCzechServiceSearchSupport(slug)?.contactMessage ?? getServiceInquiryIntent(slug)?.contactMessage
    : serviceEnquiry(slug, locale);
  const sizes = "(max-width: 767px) calc(100vw - 40px), " +
    (featuredIds.includes(example.id) ? "(max-width: 1260px) 48vw, 600px" : "(max-width: 1023px) calc((100vw - 72px) / 2), 371px");
  return <article id={"reference-" + example.id} className={styles.card} data-photographic-reference={example.id}>
    <figure className={styles.figure} data-photo-relationship={photo.relationship}>
      <picture><source type="image/avif" srcSet={sources.avifSrcSet} sizes={sizes} />
        {/* Pre-exported photographs: no on-demand transforms. */}
        <img src={sources.src} srcSet={sources.srcSet} sizes={sizes} width={sources.width} height={sources.height} alt={photo.alt} loading="lazy" fetchPriority="low" decoding="async" />
      </picture><figcaption>{photo.caption}</figcaption>
    </figure>
    <div className={styles.body}>
      <p className={styles.category}>{example.tags.slice(0, 2).join(" · ")}{!photo.region ? <span className={styles.year}>{photo.year}</span> : null}</p>
      <h3>{example.title}</h3>
      {photo.region ? (
        <p className={styles.context} data-reference-context={example.id}>
          {original.region === "Jihočeský kraj" ? (
            <a href={localizeHref("/jihocesky-kraj", locale)}>{photo.region}</a>
          ) : <span>{photo.region}</span>}
          <span aria-hidden="true">·</span><span>{photo.year}</span>
        </p>
      ) : null}
      <p className={styles.description}>{example.scope.charAt(0).toUpperCase() + example.scope.slice(1)}</p>
      <div className={styles.output}><span>{ui.output}</span><p>{example.output}</p></div>
      <details className={styles.details}>
        <summary>{ui.details}</summary>
        <p>{example.text}</p>
        <p><strong>{ui.site}</strong> {example.operationType}</p>
      </details>
      <div className={styles.actions}>
        <a href={localizeHref(example.href, locale)} className={styles.service}>{serviceLabel}</a>
        <a href={localizeHref(enquiry?.href ?? contactUrl(example.contactService, brief), locale)} className={styles.inquiry} aria-label={ui.inquiry + ": " + example.title}>{ui.inquiry} <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </article>;
}

/** All nine evidenced cases remain in HTML; deeper reading is optional, not a client gallery. */
export function ReferencePhotoShowcase({ examplesById, locale = "cs" }: { locale?: Locale; examplesById: Map<string, ReferenceExample> }) {
  const ui = showcase[locale];
  const featured = featuredIds.map(id => referencePhotographs.find(photo => photo.exampleId === id)!);
  const remaining = referencePhotographs
    .filter(photo => !featuredIds.includes(photo.exampleId))
    .sort((a, b) => b.year - a.year);
  const render = (photo: (typeof referencePhotographs)[number]) => {
    const example = examplesById.get(photo.exampleId);
    if (!example) throw new Error("Missing photographed reference: " + photo.exampleId);
    return <ReferencePhotoCard key={example.id} photo={photo} example={example} locale={locale} />;
  };
  return <section className="section content-block container" id="fotograficke-reference" aria-labelledby="reference-photo-heading">
    <ReferenceHashTarget groupIds={[moreId]} />
    <div className={styles.heading}><h2 id="reference-photo-heading">{ui.title}</h2>
      <a href="#priklady" className={styles.overview}>{ui.overview} <span aria-hidden="true">↓</span></a>
    </div>
    <nav className={styles.shortcuts} aria-label={ui.nav}><a href="#reference-hala-pp">{ui.workplace}</a><a href="#reference-tcp-hluk">{ui.noise}</a><a href="#reference-kovovyroba-vibrace">{ui.vibration}</a><a href="#reference-lak-automotive-emise">{ui.emissions}</a><a href="#studie-posudky">{locale === "cs" ? "Studie a posudky" : locale === "de" ? "Studien und Gutachten" : "Studies and assessments"}</a><a href="#eia-povolovani">{locale === "cs" ? "EIA a povolení" : locale === "de" ? "UVP und Genehmigungen" : "EIA and permits"}</a><a href={"#" + moreId}>{ui.all} ({referencePhotographs.length})</a></nav>
    <div className={`${styles.grid} ${styles.featured}`}>{featured.map(render)}</div>
    <details id={moreId} className={styles.more}>
      <summary>{ui.more} <span>{remaining.length} {ui.projects}</span></summary>
      <div className={styles.grid}>{remaining.map(render)}</div>
    </details>
  </section>;
}
