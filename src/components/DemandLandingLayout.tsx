import type { ReactNode } from "react";
import { contactUrl } from "@/lib/contact-url";
import { FieldGuide } from "./FieldGuide";
import { PracticeCases } from "./PracticeCases";
import { ServicePoradnaTeaser } from "@/components/ServicePoradnaTeaser";
import { Breadcrumbs } from "./Breadcrumbs";
import { HeroPhoto } from "./HeroPhoto";
import { FaqAccordionList } from "./FaqAccordionList";
import { ServiceIcon } from "./ServiceIcon";
import { ServiceDrawing } from "./ServiceDrawing";
import { AccreditedMeasurementScope } from "./AccreditedMeasurementScope";
import { ApprovalMeasurementDiagram } from "./ApprovalMeasurementDiagram";
import { WorkProcessTimeline } from "./WorkProcessTimeline";
import { getAuthenticPhoto } from "@/lib/authentic-photos";
import { archivedPractice } from "@/lib/archived-practice";
import { getLandingBlocks, getLandingTopic } from "@/lib/landing-blocks";
import { getServiceCategoryFromHref } from "@/lib/service-categories";
import { getServiceHeroTheme } from "@/lib/hero-images";
import { getServiceDetailCopy } from "@/lib/i18n/service-detail-copy";
import { getSeoLandingCopy } from "@/lib/i18n/seo-landing-i18n";
import { getWorkProcessCopy } from "@/lib/i18n/work-process-i18n";
import { getSiteServices } from "@/lib/i18n/content";
import { emissionAuthorizationSource } from "@/lib/verified-accreditation-scope";
import { localizeHref } from "@/lib/i18n/navigation";
import { renderRichText, splitLeadSentence, stripRichText } from "@/lib/rich-text";
import type { SeoLanding } from "@/lib/seo-landings";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./service-detail.module.css";

const exampleBriefs: Record<string, string> = {
  "mereni-emisi-kotelen": "Po výměně hořáku potřebujeme změřit jeden ze dvou kotlů. Druhý kotel zůstává v záloze.",
  "mereni-emisi-lakoven": "V lakovně máme dvě kabiny se samostatnými výduchy. Druhá kabina se používá jen v ranní směně.",
  "mereni-emisi-bioplynovych-stanic": "Kogenerační jednotky pracují střídavě. Potřebujeme domluvit měření obou ještě před plánovanou odstávkou.",
  "mereni-emisi-dieselagregat": "Záložní agregát spouštíme jen při zkouškách. Potřebujeme sladit termín měření se zátěžovou zkouškou.",
  "mereni-emisi-susaren": "V sušárně střídáme dva materiály. Potřebujeme určit, při kterém režimu naplánovat měření.",
  "mereni-emisi-drevozpracujicich-provoze": "Po připojení nové brusky na společné odsávání potřebujeme změřit prašnost na výduchu za filtrem.",
};

type Props = { landing: SeoLanding; locale: Locale; schemas: ReactNode; contactHref: string; briefLabel?: string; faq: { question: string; answer: string }[] };

/** One visual system, while every approved technical paragraph stays server-rendered. */
export async function DemandLandingLayout({ landing, locale, schemas, contactHref, briefLabel, faq }: Props) {
  const ui = getServiceDetailCopy(locale);
  const copy = getSeoLandingCopy(locale);
  const process = getWorkProcessCopy(locale);
  const topic = getLandingTopic(landing.slug);
  const blocks = getLandingBlocks(locale, topic);
  const sourceTest = topic === "emise" && !["ispop-rocni-hlaseni-emise", "podklady-pro-cizp"].includes(landing.slug);
  const services = await getSiteServices(locale);
  const service = services.find(item => item.href === landing.serviceHref);
  const category = getServiceCategoryFromHref(landing.serviceHref) ?? "docs";
  const href = (path: string) => localizeHref(path, locale);
  const theme = landing.heroTheme ?? getServiceHeroTheme(landing.slug);
  const photo = getAuthenticPhoto(theme);
  const docsSection = landing.sections.find(section => /poslat|send|unterlagen/i.test(section.heading ?? ""))
    ?? landing.sections.find(section => /podklady|documents/i.test(section.heading ?? ""));
  const docsChecklist = locale === "cs" ? docsSection?.checklist : undefined;
  const overview = landing.sections.filter(section => section !== docsSection)
    .slice(0, locale === "cs" && landing.slug === "pro-stavebni-firmy" ? 3 : 2);
  const categorisation = landing.slug === "mereni-pracovniho-prostredi-kategorizace-praci";
  const pump = locale === "cs" && landing.slug === "mereni-hluku-tepelneho-cerpadla-vzt";
  const metals = locale === "cs" && landing.slug === "mereni-tezkych-kovu-emise";
  const regional = locale === "cs" && ["mereni-hluku-praha", "mereni-hluku-havlickuv-brod", "mereni-hluku-ceske-budejovice"].includes(landing.slug);
  const localNoise = locale === "cs" && landing.slug === "mereni-hluku-ceske-budejovice";
  const kolaudace = locale === "cs" && landing.slug === "mereni-pro-kolaudaci";
  const hall = locale === "cs" && landing.slug === "mereni-nove-haly";
  // Keep the opening paragraph and its links together; disclose only the remaining text.
  const sections = landing.sections.filter(section => section !== docsSection).flatMap(section => {
    if (kolaudace || !overview.includes(section)) return [section];
    const paragraphs = section.paragraphs.slice(1);
    return paragraphs.length ? [{ ...section, paragraphs }] : [];
  });
  const title = kolaudace ? "Měření pro kolaudaci"
    : hall ? "Měření nové výrobní haly" : landing.h1;
  const intro = kolaudace ? "Podle zadání změříme hluk, osvětlení nebo podmínky na pracovišti. Výsledky předáme v protokolech z měření."
    : hall ? "Pro novou výrobní halu navrhneme rozsah měření podle technologie, pracovišť a požadavku KHS."
    : landing.slug === "autorizovana-osoba-mereni-emisi" && locale === "cs"
      ? "Naši autorizaci najdete v registru Ministerstva životního prostředí. Přehled akreditovaných metod uvádí příloha osvědčení laboratoře."
    : splitLeadSentence(landing.intro)?.lead ?? stripRichText(landing.intro);
  const contactLabel = briefLabel ?? copy.inquiryLabels[landing.slug] ?? service?.contactCta ?? ui.inquiry;
  const categoryLabel = category === "measurement" ? ui.measurement : category === "studies" ? ui.studies : ui.docsCategory;

  return <main className={`${styles.page} seo-demand-page${kolaudace ? " " + styles.approvalPilot : ""}`} data-service-layout="compact" data-category={category} data-approval-pilot={kolaudace ? "schematic" : undefined}>
    {schemas}
    <section className={styles.hero} aria-labelledby="service-title">
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <Breadcrumbs breadcrumbsAria={ui.breadcrumbs} items={[{ name: copy.breadcrumbHome, href: href("/") }, { name: copy.breadcrumbServices, href: href("/sluzby") }, { name: title }]} />
          <p className={styles.eyebrow}>{landing.eyebrow ?? categoryLabel}</p>
          <h1 id="service-title" className={title.length > 38 ? styles.longTitle : undefined}>{title}</h1>
          <p className={styles.lead}>{intro}</p>
          <div className={styles.heroActions}>
            <a href={contactHref} className={`button ${styles.inquiry}`}><span>{contactLabel}<small>{ui.response}</small></span><span aria-hidden="true">→</span></a>
            <a href="#podklady" className={styles.textLink}>{ui.docs} <span aria-hidden="true">↓</span></a>
          </div>
          {localNoise ? <div className={styles.regionalLinks}>
            <a href={href("/sluzby/hlukove-studie")} className={styles.textLink} data-regional-study-link>Hlukové studie pro plánovaný provoz</a>
            <a href={href("/sluzby/mereni-vibraci")} className={styles.textLink}>Měření vibrací na pracovišti</a>
          </div> : null}
          {!kolaudace && landing.highlights?.length ? <ul className={styles.highlights}>{landing.highlights.map(item => <li key={item}>{item}</li>)}</ul> : null}
        </div>
        <div className={styles.photo}><HeroPhoto theme={theme} priority />{photo ? <span className={styles.photoCaption}>{photo.caption[locale]}</span> : null}</div>
      </div>
    </section>
    <div className={styles.credentials}><div className={`container ${styles.credentialInner}`}>
      <p><span className={styles.seal} aria-hidden="true">✓</span>{category === "measurement" ? ui.lab : categoryLabel}</p>
      {landing.slug === "autorizovana-osoba-mereni-emisi" && locale === "cs" && (
        <a href={emissionAuthorizationSource.registry} target="_blank" rel="noopener noreferrer">NATURCHEM v registru MŽP</a>
      )}
      <a href={href("/akreditace-autorizace-dokumenty")}>{blocks.credentials.link}</a>
    </div></div>
    <div className={`container ${styles.body}`}>
      {pump && <nav className={styles.routes} aria-label="Podle fáze instalace">
        <a href="#podklady">Zařízení už běží – měření hluku a protokol</a>
        <a href={href("/sluzby/hlukove-studie")}>Instalaci plánujeme – výpočet hluku před montáží</a>
      </nav>}
      {metals && <nav className={styles.routes} aria-label="Místo odběru kovů" data-metals-routes>
        <a href={href(contactUrl("Měření emisí", "Potřebujeme změřit kovy na výduchu. Technologie, počet výduchů a sledované kovy:"))}>Kovy na výduchu technologie</a>
        <a href={href(contactUrl("Měření pracovního prostředí", "Potřebujeme měření kovů v pracovním ovzduší. Profese, materiál a délka práce:"))}>Kovy v pracovním ovzduší</a>
      </nav>}
      {regional && <nav className={styles.routes} aria-label="Účel měření hluku">
        <a href={href("/mereni-hluku-ke-kolaudaci")}>Podklady ke kolaudaci</a>
        <a href={href("/poradna/cena-hlukove-studie-podklady-nabidka")}>Cena studie před stavbou</a>
        <a href={href("/mereni-hluku-tepelneho-cerpadla-vzt")}>Hluk čerpadla a vzduchotechniky</a>
        <a href={href("/sluzby/pracovni-prostredi")}>Hluk při práci</a>
      </nav>}
      {(hall || kolaudace) && <p className={styles.studyScope}>
        <strong>Osvětlení výrobní haly. </strong>
        Před montáží porovnáme návrhy pomocí <a href={href("/sluzby/vypocty-osvetleni")}>výpočtu osvětlení</a>.
        Po instalaci ověříme <a href={href("/sluzby/mereni-osvetleni")}>osvětlení pracovních ploch měřením</a>.
      </p>}
      <section className={styles.overview} aria-labelledby="service-overview-heading" id={kolaudace ? "rozsah-mereni" : undefined}>
        <div className={styles.offer}>
          <h2 id="service-overview-heading" className={!kolaudace && (!landing.overviewHeading || landing.overviewHeading === title) ? "sr-only" : undefined}>{kolaudace ? "Co při kolaudaci měříme" : landing.overviewHeading ?? title}</h2>
          {kolaudace ? <ApprovalMeasurementDiagram /> : <div className={styles.features}>{overview.map((section, index) => <div className={styles.feature} key={section.heading ?? index}>
            <ServiceDrawing slug={landing.slug} category={category} index={index} />
            <div><h3>{section.heading}</h3><p>{renderRichText(section.paragraphs[0] ?? "")}</p>
              {categorisation && index === 0 ? <p className={styles.contextNote} data-service-context="workplace-factors">
                {locale === "cs" ? <>Při práci v horku Vám pomůže <a href={href("/sluzby/mereni-mikroklimatu")}>měření mikroklimatu</a>, u řidičů vozíků a obsluhy ručního nářadí <a href={href("/sluzby/mereni-vibraci")}>měření vibrací</a>.</>
                  : locale === "de" ? <>Bei Hitze am Arbeitsplatz helfen <a href={href("/sluzby/mereni-mikroklimatu")}>Klimamessungen</a>, bei der Arbeit mit Gabelstaplern oder Handwerkzeugen <a href={href("/sluzby/mereni-vibraci")}>Vibrationsmessungen</a>.</>
                  : <>For hot workplaces, see <a href={href("/sluzby/mereni-mikroklimatu")}>microclimate measurements</a>. For forklift drivers and power tool users, see <a href={href("/sluzby/mereni-vibraci")}>vibration measurements</a>.</>}
              </p> : null}
              {locale === "cs" && section.nextStep ? <a href={href(section.nextStep.href)} className={styles.textLink} data-landing-next-step={section.nextStep.href}>{section.nextStep.label}</a> : null}
            </div>
          </div>)}</div>}
          {!kolaudace ? <a href={href(landing.serviceHref)} className={styles.textLink}>{service?.title ?? copy.generalServicePage}</a> : null}
          {pump && <details className={styles.lightingExample}>
            <summary>Co najdete v protokolu z měření hluku</summary>
            <p>U výsledku je důležité znát polohu měřicího místa a provozní režim jednotky. Při porovnání před úpravou a po ní proto uveďte, kdy zařízení pracuje na běžný a kdy na snížený výkon.</p>
            <dl>
              <dt>Místo měření</dt><dd>Kde jsme měřili a jak je místo situované vůči jednotce.</dd>
              <dt>Provoz při měření</dt><dd>Které zařízení bylo v chodu a jaké další zdroje hluku se v okolí projevovaly.</dd>
              <dt>Výsledky</dt><dd>Naměřené hodnoty a jejich vyhodnocení pro posuzovaný režim.</dd>
            </dl>
          </details>}
          {locale === "cs" && exampleBriefs[landing.slug] && <p className={styles.situations}>
            <strong>Příklad zadání</strong> „{exampleBriefs[landing.slug]}“
          </p>}
          {hall ? <p className={styles.situations}>
            <a className={styles.textLink} href={href("/reference#reference-hala-pp")} data-landing-case-link="hala-pp">
              Ukázka měření ve výrobním provozu
            </a>
          </p> : null}
        </div>
        {kolaudace ? <section className={styles.approvalCase} aria-labelledby="kolaudace-reference-title">
          <div>
            <p className={styles.eyebrow}>{archivedPractice.hallLighting.operationType}</p>
            <h3 id="kolaudace-reference-title">{archivedPractice.hallLighting.title}</h3>
          </div>
          <div className={styles.approvalStory}>
            <p>{archivedPractice.hallLighting.summary}</p>
            <p>V místech budoucích pracovišť jsme měřili ve výšce 85 cm, na průchozích trasách u podlahy. Výsledky popisují <strong>osvětlení ze svítidel haly</strong>. Vlastní osvětlení strojů v nich ještě není zahrnuto.</p>
          </div>
          <div className={styles.approvalCaseOutput}>
            <ServiceIcon icon="posudek" size={34} variant="plain" />
            <span><small>Výstup zakázky</small><strong>{archivedPractice.hallLighting.output}</strong></span>
          </div>
        </section> : null}
        <aside className={styles.inquiryPanel} id="podklady" aria-labelledby="service-docs-heading">
          <div className={styles.panelText}>
            <div className={styles.panelHeading}><ServiceIcon icon="process-vystup" variant="plain" size={30} /><h2 id="service-docs-heading">{ui.docs}</h2></div>
            {pump && <p><strong>Cena měření</strong> závisí na počtu měřicích míst a provozních režimech. Při stížnosti uveďte, odkud a kdy je zařízení slyšet. Fotografii umístění jednotky můžete přiložit přímo k zadání.</p>}
            {docsSection && docsChecklist ? <>
              <ul data-landing-docs-checklist>{docsSection.paragraphs.map(text => <li key={text}>{renderRichText(text)}</li>)}</ul>
              <p>{docsChecklist.note}</p>
            </> : docsSection ? docsSection.paragraphs.map(text => <p className={styles.docsParagraph} key={text}>{renderRichText(text)}</p>) : topic ? <p>{blocks.send[topic]}</p> : <p>{landing.intro}</p>}
            {locale === "cs" && (sourceTest || hall || kolaudace) && <p className={styles.response}>Pokud termín spěchá, napište nám místo a datum. Další podklady můžete doplnit později.</p>}
          </div>
          <div className={styles.panelAction}>
            <a href={contactHref} className={styles.panelCta}>{contactLabel}</a><p className={styles.response}>{ui.responseFull}</p>
          </div>
        </aside>
      </section>
      {locale === "cs" && <PracticeCases slug={landing.slug} />}
      {locale === "cs" && <FieldGuide slug={landing.slug} />}
      <ServicePoradnaTeaser locale={locale} serviceSlug={landing.slug} existing={landing.relatedLinks} />
      {locale === "cs" && categorisation ? <AccreditedMeasurementScope kind="workplace" title="Akreditovaná měření pro podklady ke kategorizaci" /> : null}
      <section className={styles.detailsSection} aria-labelledby="service-details-heading">
        <h2 className="sr-only" id="service-details-heading">{ui.details}</h2>
        <div className={faq.length ? styles.detailsGrid : styles.detailsGridSolo}>
        <div className={styles.disclosures}>
          {sections.map((section, index) => <details key={section.heading ?? index}>
            <summary><ServiceIcon icon={index === 0 ? "process-rozsah" : "process-posouzeni"} size={22} className={styles.disclosureIcon} /><span>{section.heading ?? title}</span></summary>
            <div className={styles.detailBody}>
              {section.paragraphs.map(text => <p key={text}>{renderRichText(text)}</p>)}
              {kolaudace && section.nextStep ? <a href={href(section.nextStep.href)} className={styles.textLink} data-landing-next-step={section.nextStep.href}>{section.nextStep.label}</a> : null}
            </div>
          </details>)}
          <details><summary><ServiceIcon icon="process-vystup" size={22} className={styles.disclosureIcon} /><span>{ui.scopeAndOutputs}</span></summary><div className={styles.detailBody}>
            <p>{renderRichText(landing.intro)}</p>
            {kolaudace ? <p><a href={href(landing.serviceHref)}>Rozsah měření pracovního prostředí</a></p> : null}
            {topic && topic !== "studie" && category === "measurement" ? <><h3>{blocks.measured.title}</h3><p>{blocks.measured[topic]}</p></> : null}
            {topic === "emise" && category === "measurement" ? <p>{blocks.breadth.text} <a href={href("/provozy-a-technologie")}>{blocks.breadth.linkLabel}</a>.</p> : null}
          </div></details>
          {category === "measurement" && (sourceTest || topic === "hluk" || topic === "pracovni") ? <details><summary><ServiceIcon icon="posudek" size={22} className={styles.disclosureIcon} /><span>{blocks.termsTitle}</span></summary><div className={styles.detailColumns}>{[blocks.price, blocks.timing, blocks.scope].map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></details> : null}
          <details><summary><ServiceIcon icon="process-posouzeni" size={22} className={styles.disclosureIcon} /><span>{process.heading}</span></summary><div className={styles.detailBody}><WorkProcessTimeline steps={process.steps} processAria={process.heading} /></div></details>
        </div>
        {faq.length ? <div className={styles.faq}><h3><ServiceIcon icon="faq" size={24} className={styles.faqIcon} />{ui.faq}</h3><FaqAccordionList locale={locale} items={faq.map(item => ({ q: item.question, paragraphs: [item.answer] }))} /></div> : null}
        </div>
        {landing.sources?.length ? <div className={styles.sources}><h3>{landing.sourcesHeading}</h3><ul>{landing.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a>{source.description ? <p>{source.description}</p> : null}</li>)}</ul></div> : null}
      </section>
      {landing.relatedLinks?.length ? <nav className={styles.related} aria-label={ui.related}><h2>{ui.related}</h2><ul>{landing.relatedLinks.map(item => <li key={item.href}><a href={href(item.href)}><ServiceIcon href={item.href} size={24} className={styles.relatedIcon} /><span className={styles.relatedTitle}>{item.label}</span></a></li>)}</ul></nav> : null}
      {landing.oboryHref ? <p><a href={href(landing.oboryHref)} className={styles.textLink}>{copy.relatedFacility}</a></p> : null}
    </div>
  </main>;
}
