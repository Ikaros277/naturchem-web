import "@/app/other.generated.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/Schema";
import { ServiceIcon } from "@/components/ServiceIcon";
import { company, siteUrl } from "@/lib/site";
import { locales, isLocale, type Locale } from "@/lib/i18n/locales";
import { localizedCanonical, pageMetadata } from "@/lib/i18n/metadata-helpers";
import { localizeHref } from "@/lib/i18n/navigation";
import { photoCopy } from "@/lib/i18n/reference-photos";
import { referencePhotographs, getReferencePhotographSources } from "@/lib/reference-photographs";
import { regionalCopy, regionalPath } from "./content";
import { DistrictEnquiry, ProjectEnquiry } from "./DistrictEnquiry";
import s from "./region.module.css";

type Props = { params: Promise<{ locale: string }> };
export const revalidate = false;
export const dynamicParams = false;
export const generateStaticParams = () => locales.map(locale => ({ locale }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { title, description } = regionalCopy(locale);
  return pageMetadata({ locale, path: regionalPath, title, description, ogImage: "/reference/authentic-2026-10-08/hala-mikroklima-960.webp" });
}

function Photo({ id, locale, hero = false }: { id: string; locale: Locale; hero?: boolean }) {
  const photo = referencePhotographs.find(p => p.exampleId === id);
  if (!photo?.region || photo.region !== "Jihočeský kraj") throw Error("Missing regional photograph: " + id);
  const source = getReferencePhotographSources(photo);
  const sizes = "(max-width: 760px) 100vw, (max-width: 1280px) 48vw, 600px";
  return (
    <picture>
      <source type="image/avif" srcSet={source.avifSrcSet} sizes={sizes} />
      <img src={source.src} srcSet={source.srcSet} sizes={sizes} alt={photoCopy(photo, locale).alt}
        width={source.width} height={source.height} loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} />
    </picture>
  );
}

export default async function SouthBohemia({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = regionalCopy(locale);
  const link = (path: string) => localizeHref(path, locale);
  const url = localizedCanonical(regionalPath, locale);
  const phone = "tel:" + company.phones[0].replaceAll(" ", "");
  const casePaths: Record<string, string> = {
    "hala-pp": "/reference#reference-hala-pp",
    "rozptyl-recyklace": "/sluzby/rozptylove-studie",
    "osvetleni-hala-kolaudace": "/mereni-pro-kolaudaci"
  };
  return (
    <main className={s.page}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", name: ui.title, url,
        description: ui.description, inLanguage: locale, publisher: { "@id": siteUrl + "/#organization" },
        about: { "@id": siteUrl + "/#localbusiness" },
        spatialCoverage: { "@type": "AdministrativeArea", name: "Jihočeský kraj" },
        mainEntity: { "@type": "ItemList", itemListElement: ui.groups.flatMap(group => group.links)
          .map(([path, name], i) => ({ "@type": "ListItem", position: i + 1, name, url: localizedCanonical(path, locale) })) },
        breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: ui.home, item: localizedCanonical("/", locale) },
          { "@type": "ListItem", position: 2, name: ui.region, item: url }
        ] }
      }} />
      <header className={s.hero}>
        <div className={s.wrap}>
          <div className={s.intro}>
            <Breadcrumbs breadcrumbsAria={ui.bread} items={[{ name: ui.home, href: link("/") }, { name: ui.region }]} />
            <h1>{ui.title}</h1>
            <p>{ui.intro}</p>
            <div className={s.actions}>
              <a href="#poptavka" className={s.cta}>{ui.quote}</a>
              {locale === "de" ? <a href={`mailto:${company.email}`}>{company.email}</a> : <a href={phone}>{company.phones[0]}</a>}
            </div>
          </div>
          <figure><Photo id="hala-pp" locale={locale} hero /><figcaption>{ui.photo}</figcaption></figure>
        </div>
      </header>
      <div className={s.wrap}>
        {locale === "de" && (
          <section className={s.crossBorder} id="projekt-tschechien">
            <div>
              <h2>Projekte in Tschechien für Unternehmen aus Oberösterreich und Bayern</h2>
              <p>Sie planen von Linz, Wels, Freistadt oder Passau aus einen Produktionsstandort in Südböhmen?
                Für die Planung erstellen wir <a href={link("/sluzby/hlukove-studie")}>Schallgutachten</a> und{" "}
                <a href={link("/sluzby/rozptylove-studie")}>Ausbreitungsrechnungen</a>.
                Für bestehende Anlagen bieten wir <a href={link("/sluzby/mereni-emisi")}>Emissionsmessungen</a> und{" "}
                <a href={link("/sluzby/pracovni-prostredi")}>Messungen am Arbeitsplatz</a> an.</p>
              <p>Schreiben Sie uns auf Deutsch. Für den ersten Kontakt genügen der Standort in Tschechien
                und der aktuelle Planungsstand. Ein Schreiben der Behörde können Sie beilegen.
                Die Kommunikation auf Deutsch erfolgt ausschließlich schriftlich.</p>
            </div>
            <a href="#poptavka" className={s.cta}>Projekt in Südböhmen anfragen</a>
          </section>
        )}
        <section className={s.offer}>
          <h2>{ui.offer}</h2>
          <div className={s.cards}>
            {ui.groups.map(group => <article key={group.title} id={group.anchor}>
              <ServiceIcon href={group.links[0][0]} size={35} variant="plain" />
              <h3>{group.title}</h3>
              <p>{group.text}</p>
              <details><summary>{group.hint}</summary>
                <ul>{group.notes.map(note => <li key={note}>{note}</li>)}</ul>
              </details>
              <div>{group.links.map(([path, label]) => <a href={link(path)} key={path}>{label}</a>)}</div>
            </article>)}
          </div>
        </section>
        <DistrictEnquiry locale={locale}>
          <section className={s.cases}>
            <h2>{ui.projects}</h2>
            <div className={s.stories}>
              <article id="kovovyroba-vibrace">
                <Photo id="kovovyroba-vibrace" locale={locale} />
                <div><small>{ui.region}, 2025</small>
                  <h3><a href={link("/reference#reference-kovovyroba-vibrace")}>{ui.featured}</a></h3>
                  <p>{ui.story}</p>
                  <ProjectEnquiry service="Měření vibrací">{ui.vibrationQuote}</ProjectEnquiry>
                </div>
              </article>
              <div>{ui.examples.map(([id, year, title, text, service, label]) => <article key={id} id={id}>
                <small>{ui.region}, {year}</small>
                <h3><a href={link(casePaths[id])}>{title}</a></h3>
                <p>{text}</p>
                <ProjectEnquiry service={service}>{label}</ProjectEnquiry>
              </article>)}
                <a href={link("/reference")}>{ui.more}</a>
              </div>
            </div>
          </section>
        </DistrictEnquiry>
        <section className={s.contact}>
          <div><h2>{ui.contact}</h2><p>{company.labAddress.street}, {company.labAddress.postalCode} {company.labAddress.city}</p>
            <a href={link("/kontakt")}>{ui.directions}</a></div>
          <div><a href={phone}>{company.phones[0]}{locale === "de" ? " (nicht auf Deutsch)" : ""}</a><a href={"mailto:" + company.email}>{company.email}</a>
            <a href={link("/akreditace-autorizace-dokumenty")}>{ui.proof}</a></div>
          <a className={s.cta} href="#poptavka">{ui.quote}</a>
        </section>
      </div>
    </main>
  );
}
