import type { ReactNode } from "react";
import { AssignmentExample } from "./AssignmentExample";
import { FieldGuide } from "./FieldGuide";
import { PracticeCases } from "./PracticeCases";
import { ServicePoradnaTeaser } from "@/components/ServicePoradnaTeaser";
import { ContextualPageLinks, noiseAreas } from "@/components/ContextualPageLinks";
import type { ServicePageProps } from "./ServicePage";
import type { FaqItem } from "@/lib/faq";
import { Breadcrumbs } from "./Breadcrumbs";
import { HeroPhoto } from "@/components/HeroPhoto";
import { InlineEmphasis } from "./InlineEmphasis";
import { FaqAccordionList, type FaqAccordionUiLabels } from "./FaqAccordionList";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceDrawing } from "./ServiceDrawing";
import { localizeHref } from "@/lib/i18n/navigation";
import { getServiceCopy } from "@/lib/i18n/service-copy-i18n";
import { getServiceDetailCopy } from "@/lib/i18n/service-detail-copy";
import { jointWorkplaceEnquiry } from "@/lib/i18n/service-enquiry";
import { getServiceCategoryFromHref } from "@/lib/service-categories";
import { getServiceHeroTheme } from "@/lib/hero-images";
import { getAuthenticPhoto } from "@/lib/authentic-photos";
import { company } from "@/lib/site";
import type { ServiceEvidence } from "@/lib/service-search-support";
import type { ServiceCommercialIntent, ServiceQuoteGuide } from "@/lib/service-commercial-intent";
import { getServiceOverview } from "@/lib/service-overviews";
import { referencePhotographs, getReferencePhotographSources } from "@/lib/reference-photographs";
import { EmissionsServiceDetails } from "./EmissionsServiceDetails";
import { AccreditedMeasurementScope } from "./AccreditedMeasurementScope";
import styles from "./service-detail.module.css";

type Props = {
  content: ServicePageProps;
  contactHref: string;
  contactLabel: string;
  faqItems: FaqItem[];
  relatedItems: { title: string; href: string }[];
  schemas: ReactNode;
  evidence?: ServiceEvidence;
  commercialIntent?: ServiceCommercialIntent;
  quoteBasis?: string;
  quoteGuide?: ServiceQuoteGuide;
  faqUiLabels?: FaqAccordionUiLabels;
};

function DetailList({ items }: { items: string[] }) {
  return <ul>{items.map(item => <li key={item}><InlineEmphasis text={item} /></li>)}</ul>;
}

// Keep the approved introduction as the single source for visible text and schema.
const workplaceFactors = new Map([
  ["hluk", "/sluzby/mereni-hluku/"],
  ["vibrace", "/sluzby/mereni-vibraci/"],
  ["prach", "/mereni-prasnosti/"],
  ["mikroklima", "/sluzby/mereni-mikroklimatu/"],
  ["osvětlení", "/sluzby/mereni-osvetleni/"],
]);

function WorkplaceIntro({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|\p{L}+)/gu).map((part, index) => {
    const target = workplaceFactors.get(part);
    if (target) return <a key={index} href={target}>{part}</a>;
    return part.startsWith("**") ? <InlineEmphasis key={index} text={part} /> : part;
  });
}

const alternativeAssignments: Record<string, [string, string, string]> = {
  "sluzby/technicke-prilohy": ["Porovnáváte několik variant projektu?", "/sluzby/modelove-vypocty", "Modelové výpočty hluku a rozptylu"],
  "sluzby/hlukove-studie": ["Další možnosti:", "/sluzby/akusticke-posudky", "akustický posudek uvnitř budovy"],
  "sluzby/rozptylove-studie": ["Řešíte u stejného záměru také hluk?", "/sluzby/imisni-dopady", "Společné posouzení hluku a imisí"],
  "sluzby/vypocty-osvetleni": ["Potřebujete protokol po montáži?", "/sluzby/mereni-osvetleni", "Měření osvětlení na místě"],
  "sluzby/mereni-osvetleni": ["Předáváte novou halu?", "/mereni-pro-kolaudaci", "Měření pro kolaudaci"],
  "sluzby/mereni-tepelna-chladova-zatez": ["Potřebujete znát teplotu, vlhkost a proudění vzduchu?", "/sluzby/mereni-mikroklimatu", "Měření mikroklimatu"],
  "sluzby/odborne-posudky": ["Jak zdroj ovlivní ovzduší v okolí?", "/sluzby/rozptylove-studie", "Rozptylová studie"],
  "sluzby/ippc-integrovana-povoleni": ["Řešíte samostatné povolení zdroje ovzduší?", "/sluzby/povoleni-provozu", "Povolení provozu zdroje"],
  "sluzby/eia-oznameni-zameru": ["Oznámení už má svého zpracovatele?", "/sluzby/technicke-prilohy", "Jednotlivé přílohy k projektu a EIA"],
  "sluzby/zjistovaci-rizeni-eia": ["Potřebujete zpracovat celé oznámení?", "/sluzby/eia-oznameni-zameru", "Oznámení záměru EIA"],
  "sluzby/ispop": ["Připravujete roční hlášení za zdroje ovzduší?", "/ispop-rocni-hlaseni-emise", "Roční hlášení emisí"],
  "sluzby/mereni-mikroklimatu": ["Práce u pece nebo v chladu", "/sluzby/mereni-tepelna-chladova-zatez", "Tepelná a chladová zátěž"],
  "sluzby/akusticke-posudky": ["Hluk z plánované strojovny u okolních domů", "/sluzby/hlukove-studie", "Hluková studie pro venkovní prostor"],
  "sluzby/modelove-vypocty": ["Potřebujete přílohu k projektu?", "/sluzby/technicke-prilohy", "Technické přílohy pro projektanty"],
  "sluzby/imisni-dopady": ["Zadáváte posouzení pouze pro ovzduší?", "/sluzby/rozptylove-studie", "Samostatná rozptylová studie"],
  "sluzby/provozni-rady": ["Měníte také technologii zdroje?", "/sluzby/povoleni-provozu", "Změna povolení provozu"],
  "sluzby/eia-posudky-poradenstvi": ["Potřebujete jen oznámení záměru?", "/sluzby/eia-oznameni-zameru", "Zpracování oznámení EIA"],

};

/** Shared server-rendered layout with an explicit, service-specific presentation option. */
export function ServiceDetailLayout({ content, contactHref, contactLabel, faqItems, relatedItems: related, schemas, evidence, commercialIntent, quoteBasis, quoteGuide, faqUiLabels }: Props) {
  const { locale } = content;
  const href = (path: string) => localizeHref(path, locale);
  const copy = getServiceCopy(locale);
  const ui = getServiceDetailCopy(locale);
  const category = getServiceCategoryFromHref("/" + content.slug);
  const emissions = locale === "cs" && content.slug === "sluzby/mereni-emisi";
  const editorialEmissions = emissions && content.detailPresentation === "emissions-editorial";
  const photo = getAuthenticPhoto(getServiceHeroTheme(content.slug));
  const evidencePhoto = referencePhotographs.find(item => item.exampleId === evidence?.photographId);
  const evidenceSources = evidencePhoto ? getReferencePhotographSources(evidencePhoto) : undefined;
  const workplace = locale === "cs" && content.slug === "sluzby/pracovni-prostredi";
  const permit = locale === "cs" && content.slug === "sluzby/povoleni-provozu";
  const vibration = content.slug === "sluzby/mereni-vibraci";
  const noise = content.slug === "sluzby/mereni-hluku";
  // The regional links have their own visible navigation, outside the disclosure.
  const relatedItems = noise
    ? related.filter(item => !noiseAreas.some(area => area.href === item.href.replace(/\/$/, "")))
    : related;
  const jointInquiry = vibration ? jointWorkplaceEnquiry(locale) : null;
  const labLabel = vibration ? ui.lab + " " + ui.labLocation : ui.lab;
  const alternative = locale === "cs" ? alternativeAssignments[content.slug] : undefined;
  const decisionFirst = workplace || (locale === "cs" && content.slug === "sluzby/mereni-mikroklimatu");
  const overview = commercialIntent ?? (locale === "cs" ? getServiceOverview(content.slug) : undefined);
  const features = overview ? overview.features : emissions ? [
    { title: "První měření", text: "Z popisu zařízení a dostupné dokumentace určíme rozsah měření. Předem posoudíme měřicí místo a domluvíme provozní režim." },
    { title: "Opakované měření", text: "Máte starší protokol? Porovnáme ho s platným povolením a ověříme, co se od posledního měření změnilo." },
    { title: "Vyhodnocení a protokol", text: "Výsledky porovnáme s emisními limity a podmínkami povolení. V protokolu uvedeme naměřené hodnoty a jejich vyhodnocení." },
  ] : [
    { title: content.scopeHeading ?? copy.scopeHeading, text: content.scope.slice(0, 2).join(". ") },
    { title: copy.whenNeededHeading, text: content.whenNeeded[0] },
    { title: copy.outputsHeading, text: content.outputs.slice(0, 2).join("; ") },
  ];
  return (
    <main className={styles.page} data-service-layout="compact" data-category={category} data-service-presentation={decisionFirst ? "decision-first" : undefined}>
      {schemas}
      <section className={styles.hero} aria-labelledby="service-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <Breadcrumbs breadcrumbsAria={ui.breadcrumbs} items={[
              { name: copy.breadcrumbHome, href: href("/") }, { name: copy.breadcrumbServices, href: href("/sluzby") }, { name: content.title },
            ]} />
            <p className={styles.eyebrow} data-service-coverage="CZ">{ui.coverage[category ?? "docs"]}</p>
            <h1 id="service-title" className={content.title.length > 38 ? styles.longTitle : undefined}>{content.title}</h1>
            <p className={styles.lead}>{workplace ? <WorkplaceIntro text={content.intro} /> : <InlineEmphasis text={content.intro} />}</p>
            <div className={styles.heroActions}>
              <a className={`button ${styles.inquiry}`} href={contactHref}>
                <span>{contactLabel}<small>{ui.response}</small></span><span aria-hidden="true">↗</span>
              </a>
              <a className={styles.textLink} href="#podklady">{quoteGuide ? "Cena a podklady" : ui.docs} <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className={styles.photo} aria-hidden={photo ? undefined : true}>
            <HeroPhoto theme={getServiceHeroTheme(content.slug)} priority />
            {photo ? <span className={styles.photoCaption}>{photo.caption[locale]}</span> : null}
          </div>
        </div>
      </section>
      <div className={styles.credentials}>
        <div className={`container ${styles.credentialInner}`}>
          {category === "studies" && (evidence || content.outputs[0]) ? (
            <p className={styles.studyProof}>
              <ServiceIcon icon="process-vystup" variant="plain" size={24} />
              {evidence
                ? <a href="#ukazka-realizace">Naše realizace: {evidence.title}</a>
                : <span>{copy.outputsHeading}: <InlineEmphasis text={content.outputs[0]} /></span>}
            </p>
          ) : <p><span className={styles.seal} aria-hidden="true">✓</span><span>{category === "measurement" ? labLabel : company.name}</span></p>}
          {vibration
            ? <a href={href("/akreditace-autorizace-dokumenty#mereni-vibraci")}>{copy.vibrationScopeLink}</a>
            : <a href={href("/akreditace-autorizace-dokumenty")}>{copy.accreditationLink}</a>}
          {locale === "de"
            ? <a href={`mailto:${company.email}`}>{company.email}</a>
            : <a href={`tel:${company.phones[0].replace(/\s/g, "")}`}>{company.phones[0]}</a>}
        </div>
      </div>
      <div className={`container ${styles.body}`}>
        {locale === "cs" && noise && <nav className={styles.routes} aria-label="Měření podle situace">
          <a href={href("/mereni-hluku-tepelneho-cerpadla-vzt")}>Čerpadlo, VZT a stížnosti okolí</a>
          <a href={href("/mereni-hluku-ke-kolaudaci")}>Hluk ke kolaudaci</a>
          <a href={href("/sluzby/pracovni-prostredi")}>Hluk na pracovišti</a>
        </nav>}
        {locale === "cs" && content.slug === "sluzby/hlukove-studie" && <p className={styles.studyScope}>
          <strong>Kolik stojí hluková studie?</strong>{" "}
          {quoteBasis}
        </p>}
        {editorialEmissions && <nav className={styles.routes} aria-label="Měření podle provozu">
          <a href={href("/mereni-emisi-kotelen")}>Měření emisí kotelen</a>
          <a href={href("/mereni-emisi-lakoven")}>Měření emisí lakoven</a>
          <a href="#service-details-heading">Další zdroje a měřené látky</a>
        </nav>}
        {workplace ? <>
          <nav className={styles.routes} aria-label="Výběr podle zadání">
            <a href={href("/mereni-pracovniho-prostredi-kategorizace-praci")}>Potřebuji zařadit práci do kategorie</a>
            <a href="#akreditovany-rozsah">Vím, co potřebuji změřit</a>
            <a href={href("/podklady-pro-khs")}>Mám požadavek od hygieny</a>
          </nav>
          <AccreditedMeasurementScope kind="workplace" title="Akreditovaná měření a odběry" />
        </> : null}
        <section className={styles.overview} aria-labelledby="service-overview-heading">
          {workplace ? <h2 className="sr-only" id="service-overview-heading">Příklad měření a podklady k nabídce</h2> : <div className={styles.offer}>
            <h2 id="service-overview-heading">{decisionFirst ? "Měření a výstupy pro Váš provoz" : overview?.heading ?? (emissions ? "Měření emisí v provozu" : copy.overviewHeading)}</h2>
            <div className={styles.features}>
              {decisionFirst ? <>
                <div className={styles.feature}><ServiceDrawing slug={content.slug} category={category} index={0} /><div className={styles.featureList}><h3>{content.scopeHeading ?? copy.scopeHeading}</h3><DetailList items={content.scope} /></div></div>
                <div className={styles.feature}><ServiceDrawing slug={content.slug} category={category} index={1} /><div className={styles.featureList}><h3>{copy.outputsHeading}</h3><DetailList items={content.outputs} /></div></div>
              </> : features.filter(item => item.text).map((item, index) => <div className={styles.feature} key={item.title}>
                <ServiceDrawing slug={content.slug} category={category} index={index} />
                <div><h3>{item.title}</h3><p><InlineEmphasis text={item.text} /></p>
                  {locale === "cs" && content.slug === "sluzby/mereni-hluku" && item.title === "Na pracovišti" ? <p className={styles.contextNote}>
                    U brusičů a řidičů vozíků můžete poptat i <a href={href("/sluzby/mereni-vibraci/#podklady")}>měření vibrací</a>.
                  </p> : null}
                  {permit && item.title === "Odborné podklady" ? <p className={styles.contextNote} data-service-context="dispersion">
                    Pokud potřebujete posoudit vliv zdroje na kvalitu ovzduší v okolí, zpracujeme <a href={href("/sluzby/rozptylove-studie")}>rozptylovou studii</a>.
                  </p> : null}
                </div>
              </div>)}
            </div>
            {locale === "cs" && content.slug === "sluzby/vypocty-osvetleni" && (
              <details className={styles.lightingExample}>
                <summary>Modelový příklad: vyšší regály ve skladové hale</summary>
                <p>Ve skladu se mají zvýšit regály. Projektant potřebuje vědět, zda mohou svítidla zůstat na původních místech.</p>
                <dl>
                  <dt>Původní poloha svítidel</dt>
                  <dd>Do půdorysu s novými regály vyznačíme osvětlenost v uličkách a na místech, kde pracovníci čtou štítky.</dd>
                  <dt>Přesun svítidel nad uličky</dt>
                  <dd>U stejných regálů porovnáme druhé rozmístění svítidel. V obou variantách hodnotíme stejná pracovní místa.</dd>
                </dl>
                <p>Ze dvou výkresů a průvodní zprávy projektant pozná, kterým místům přesun pomůže a kde připadá v úvahu místní přisvětlení.</p>
              </details>
            )}
            {alternative && <p className={styles.situations}>
              <strong>{alternative[0]}</strong><a href={href(alternative[1])}>{alternative[2]}</a>
              {content.slug === "sluzby/hlukove-studie" && <> nebo <a href={href("/sluzby/mereni-hluku")}>měření současného stavu</a></>}
              {content.slug === "sluzby/rozptylove-studie" && <>. Můžeme zajistit i <a href={href("/sluzby/povoleni-provozu")}>zpracování žádosti o povolení provozu</a>.</>}
              {content.slug === "sluzby/mereni-osvetleni" && <>. Před montáží Vám pomůže <a href={href("/sluzby/vypocty-osvetleni")}>výpočet osvětlení</a>.</>}
            </p>}
            {locale === "cs" && content.slug === "sluzby/mereni-hluku" ? <p className={styles.situations}>
              U plánované změny můžeme měření současného stavu doplnit o <a href={href("/sluzby/hlukove-studie")}>hlukovou studii</a>. Pro hluk mezi místnostmi nabízíme <a href={href("/sluzby/akusticke-posudky")}>akustický posudek</a>.
            </p> : content.slug === "sluzby/mereni-hluku" ? <p className={styles.situations}>
              <strong>{ui.noiseHint}</strong><a href={href("/sluzby/hlukove-studie")}>{ui.noiseLink} →</a>
            </p> : null}
            {locale === "cs" && ["sluzby/chemicke-latky", "sluzby/mereni-diisokyanatu"].includes(content.slug) &&
              <p className={styles.situations}>
                <strong>Další služby pro práci s chemikáliemi</strong>
                <a href={href("/sluzby/bezpecnostni-listy")}>Bezpečnostní listy</a>, <a href={href("/sluzby/skoleni-chemicke-legislativy")}>školení pracovníků</a>, <a href={href("/sluzby/pracovni-prostredi")}>měření expozice při práci</a>
              </p>}
          </div>}
          {evidence && !editorialEmissions ? <aside id="ukazka-realizace" className={styles.evidence} aria-label="Ukázka realizace" data-service-evidence>
              {evidencePhoto && evidenceSources ? <figure className={styles.evidenceFigure} data-service-reference-photo={evidencePhoto.exampleId}>
                <picture>
                  <source type="image/avif" srcSet={evidenceSources.avifSrcSet} sizes="(max-width: 720px) calc(100vw - 84px), (max-width: 1100px) 44vw, 560px" />
                  {/* Existing immutable static variants; no runtime image transformations. */}
                  <img src={evidenceSources.src} srcSet={evidenceSources.srcSet} sizes="(max-width: 720px) calc(100vw - 84px), (max-width: 1100px) 44vw, 560px" width={evidenceSources.width} height={evidenceSources.height} alt={evidencePhoto.alt} loading="lazy" decoding="async" fetchPriority="low" />
                </picture>
                <figcaption>{evidencePhoto.caption}</figcaption>
              </figure> : null}
              <div className={styles.evidenceCopy}>
              <p className={styles.eyebrow}>Z naší praxe</p>
              {locale === "cs" && evidencePhoto?.region ? <p className={styles.evidenceContext} data-reference-context={evidencePhoto.exampleId}><span>{evidencePhoto.region}</span><span aria-hidden="true">·</span><span>{evidencePhoto.year}</span></p> : null}
              <h3>{evidence.title}</h3>
              <p>{evidence.summary}</p>
              <p className={styles.evidenceOutput}><strong>Výstup:</strong> {evidence.output}</p>
              {locale === "cs" && content.slug === "sluzby/rozptylove-studie" && (
                <p>U podobného projektu nám pošlete situační výkres, plánovanou kapacitu linky a počet jízd za den. <a className={styles.textLink} href={href("/akreditace-autorizace-dokumenty")}>Naše oprávnění</a></p>
              )}
              {evidence.referenceHref ? <a className={styles.textLink} href={href(evidence.referenceHref)}>Naše realizace <span aria-hidden="true">→</span></a> : null}
              </div>
          </aside> : null}
          <aside className={styles.inquiryPanel} id="podklady" aria-labelledby="service-docs-heading">
            <div className={styles.panelText}>
              <div className={styles.panelHeading}>
                <ServiceIcon icon="process-vystup" variant="plain" size={30} />
                <h2 id="service-docs-heading">{ui.docs}</h2>
              </div>
              {quoteBasis ? <>
                <p className={styles.quoteBasis} data-service-quote-basis>{locale === "cs" && content.slug === "sluzby/hlukove-studie"
                  ? "Pošlete nám situaci stavby, polohu zdrojů hluku a jejich provozní dobu. U čerpadla přiložte technický list, u areálu také počet jízd ve dne a v noci."
                  : quoteBasis}</p>
                <details className={styles.optionalDocs}>
                  <summary>Co se k nabídce ještě hodí</summary>
                  <DetailList items={content.docs} />
                  {editorialEmissions && <p className={styles.requestTiming}>Uveďte také požadovaný termín měření.</p>}
                </details>
              </> : <DetailList items={content.docs} />}
              {locale === "cs" && <AssignmentExample slug={content.slug} />}
            </div>
            <div className={styles.panelAction}>

              {quoteGuide ? <a className={styles.quoteGuide} href={href(quoteGuide.href)} data-service-quote-guide>{quoteGuide.label}</a> : null}
              <a className={styles.panelCta} href={contactHref}>{contactLabel}<span aria-hidden="true">→</span></a>
              {jointInquiry && <a className={styles.quoteGuide} href={href(jointInquiry.href)} data-joint-workplace-inquiry>{jointInquiry.label}</a>}
              <p className={styles.response}>{ui.responseFull}</p>
              {jointInquiry && <a className={styles.quoteGuide} href={jointInquiry.file} download>{jointInquiry.template}</a>}
            </div>
          </aside>
        </section>
        {locale === "cs" && <PracticeCases slug={content.slug} />}
      {locale === "cs" && <FieldGuide slug={content.slug} />}
        {editorialEmissions ? <EmissionsServiceDetails whenNeeded={content.whenNeeded} evidence={evidence} faqItems={faqItems} faqUiLabels={faqUiLabels} /> : <section className={styles.detailsSection} aria-labelledby="service-details-heading">
          <h2 className="sr-only" id="service-details-heading">{ui.details}</h2>
          <div className={faqItems.length ? styles.detailsGrid : styles.detailsGridSolo}>
          <div className={styles.disclosures}>
            {!decisionFirst || workplace ? <details><summary><ServiceIcon icon="process-rozsah" size={22} className={styles.disclosureIcon} /><span>{ui.scopeAndOutputs}</span></summary><div className={styles.detailColumns}>
              <div><h3>{content.scopeHeading ?? copy.scopeHeading}</h3><DetailList items={content.scope} /></div>
              <div><h3>{copy.outputsHeading}</h3><DetailList items={content.outputs} /></div>
            </div></details> : null}
            {content.whenNeeded.length ? <details><summary><ServiceIcon icon="process-posouzeni" size={22} className={styles.disclosureIcon} /><span>{copy.whenNeededHeading}</span></summary><div className={styles.detailBody}>

              <DetailList items={content.whenNeeded} /></div></details> : null}
            {content.practicalSituations?.length || content.commonMistakes?.length ? <details>
              <summary><ServiceIcon icon="contact-building" size={22} className={styles.disclosureIcon} /><span>{decisionFirst ? "Další situace a příprava pracoviště" : ui.preparation}</span></summary>
              <div className={styles.detailColumns}>
                {content.practicalSituations?.length ? <div><h3>{ui.situations}</h3><DetailList items={content.practicalSituations} /></div> : null}
                {content.commonMistakes?.length ? <div><h3>{copy.mistakesHeading}</h3><DetailList items={content.commonMistakes} /></div> : null}
              </div>
            </details> : null}
          </div>
          {faqItems.length ? <div className={styles.faq}>
            <h3><ServiceIcon icon="faq" size={24} className={styles.faqIcon} />{ui.faq}</h3>
            <FaqAccordionList items={faqItems} locale={locale} uiLabels={faqUiLabels} />
            <a className={styles.textLink} href={href(content.faqCategoryId ? "/faq#" + content.faqCategoryId : "/faq")}>{ui.allFaq} <span aria-hidden="true">→</span></a>
          </div> : null}
          </div>
        </section>}
        <ServicePoradnaTeaser locale={locale} serviceSlug={content.slug} existing={relatedItems} />
        {!editorialEmissions && content.slug === "sluzby/mereni-emisi" ? <ContextualPageLinks locale={locale} topic="emissions" /> : null}
        {noise ? <ContextualPageLinks locale={locale} topic="noise" /> : null}
        {relatedItems.length ? <nav className={styles.related} aria-label={ui.related}>
          <h2>{ui.related}</h2>
          <ul>{relatedItems.slice(0, 3).map(item => <li key={item.href}><a href={href(item.href)}><ServiceIcon href={item.href} size={24} className={styles.relatedIcon} /><span className={styles.relatedTitle}>{item.title}</span></a></li>)}</ul>
          {relatedItems.length > 3 ? <details className={styles.moreRelated}>
            <summary>{ui.moreRelated}</summary>
            <ul>{relatedItems.slice(3).map(item => <li key={item.href}><a href={href(item.href)}>{item.title}<span aria-hidden="true">↗</span></a></li>)}</ul>
          </details> : null}
        </nav> : null}
      </div>
    </main>
  );
}
