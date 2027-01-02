import { localizeHref } from "@/lib/i18n/navigation";
import { contactUrl } from "@/lib/contact-url";
import { routing } from "./routing";
import type { Locale } from "@/lib/i18n/locales";
import type { GuideDraft } from "@/lib/guide-handoff";
import type { Guidance } from "./results";
import { guideEvent } from "./guide-progress";
import styles from "./guide.module.css";

type Service = NonNullable<Guidance["service"]>;
type Choice = { label: string; tip: string; service?: Service };
type Group = { title: string; options: Choice[] };

export function nextQuestions(locale: Locale, id: string, path: string[] = []): Group[] {
  const t = (cs: string, en: string, de: string) => locale === "cs" ? cs : locale === "en" ? en : de;
  const option = (label: string, tip: string, service?: Service) => ({ label, tip, service });
  const permit = option(t("Povolení provozu", "Operating permit", "Betriebsgenehmigung"),
    t("Porovnejte seznam zařízení v povolení se skutečným stavem. Označte změny výkonu a odsávání.", "Compare the equipment list with the plant. Flag capacity and extraction changes.", "Vergleichen Sie die Geräteliste mit dem Bestand. Markieren Sie Änderungen an Leistung und Absaugung."), "povoleni");
  const emissions = option(t("Měření emisí", "Emission measurement", "Emissionsmessung"),
    t("K výduchu přiřaďte zařízení a poslední protokol. Na výduchu měříme látky za chodu zařízení. Domluvte přístup s obsluhou.", "Match outlets to equipment and reports. We test at the outlet during operation. Arrange access with the operator.", "Ordnen Sie Austritte, Anlagen und Berichte zu. Wir messen am Austritt im Betrieb. Vereinbaren Sie den Zugang."), "emise");
  const records = option(t("Evidence a hlášení ISPOP", "Records and ISPOP filings", "Aufzeichnungen und ISPOP-Meldungen"),
    t("Rozlište uložený formulář a potvrzení o podání. Uveďte provozovnu a ohlašovací rok.", "Distinguish a saved form from a submission receipt. Identify the site and reporting year.", "Unterscheiden Sie Entwurf und Eingangsbestätigung. Geben Sie Standort und Berichtsjahr an."), "ispop");
  const work = option(t("Práce lidí a směny", "Work tasks and shifts", "Tätigkeiten und Schichten"),
    t("Pro každou profesi sepište činnosti a jejich délku. Odlište práci u stroje od přípravy a úklidu.", "List tasks and durations for each job. Separate machine time from preparation and cleaning.", "Listen Sie je Beruf Tätigkeiten und Dauer auf. Trennen Sie Maschinenzeit, Vorbereitung und Reinigung."), "prace");
  const project = option(t("Projekt nebo rozšíření areálu", "Project or site expansion", "Projekt oder Standorterweiterung"),
    t("Vyznačte v mapě současný a plánovaný stav, dopravu a nejbližší obytné domy.", "Mark existing and planned operations, traffic and nearby homes on a map.", "Markieren Sie Bestand, Planung, Verkehr und die nächsten Wohnhäuser auf einer Karte."), "dopady");
  const noise = option(t("Hluk v okolí provozu", "Noise near the site", "Lärm in der Umgebung"),
    t("Zapište, kdy a kde je hluk slyšet a které stroje běží. Měříme například před oknem domu v době, kdy je zařízení v provozu.", "Note where and when noise occurs and which machines run. We measure, for example, outside a window during operation.", "Notieren Sie Ort, Zeit und laufende Maschinen. Wir messen etwa vor dem Fenster während des Betriebs."), "hluk");
  if (id === "zadani") {
    const group = (options: Choice[]) => [{
      title: t("Která slova poznáváte ve výzvě?", "Which terms appear in the request?", "Welche Begriffe stehen im Schreiben?"), options
    }];
    const study = option(t("Hluková studie nebo výpočet", "Noise study or prediction", "Schallprognose oder Berechnung"),
      t("U plánovaného provozu označte zdroje, jejich souběh a nejbližší obytné domy. Výpočet může porovnat varianty ještě před instalací.", "For a planned site, mark sources, simultaneous operation and nearby homes. Modelling can compare designs before installation.", "Kennzeichnen Sie Quellen, gleichzeitigen Betrieb und Wohnhäuser. Die Prognose kann Varianten vor dem Einbau vergleichen."), "studie");
    const workplaceNoise = option(t("Hluk na pracovišti", "Workplace noise", "Arbeitsplatzlärm"),
      t("Uveďte profesi a dobu u každého stroje. Při běžné práci změříme hluk poblíž ucha pracovníka.", "List the job and time at each machine. We measure noise near the worker’s ear during normal tasks.", "Nennen Sie Beruf und Zeiten je Maschine. Wir messen den Schall nahe am Ohr bei der üblichen Arbeit."), "hluk");
    if (path.includes("vyzvaHluk")) return group([noise, study, workplaceNoise]);
    if (path.includes("vyzvaPrace")) return group([work, workplaceNoise,
      option(t("Prach nebo chemické látky", "Dust or chemicals", "Staub oder Chemikalien"),
        t("Sepište materiály, délku práce a způsob odsávání. Při osobním odběru vzorkujeme vzduch v blízkosti obličeje pracovníka.", "List materials, task times and extraction. For personal sampling we collect air near the worker’s face.", "Notieren Sie Stoffe, Tätigkeitsdauer und Absaugung. Bei personenbezogenen Messungen nehmen wir Luftproben in Gesichtsnähe."), "prace"),
      option(t("Vibrace", "Vibration", "Vibrationen"), t("Uveďte nástroj nebo stroj a dobu práce. Vibrace měříme snímačem u rukojeti, na sedadle nebo pod nohama obsluhy.", "List tools or machines and hours of use. We measure vibration at the handle, on the seat or underfoot.", "Nennen Sie Geräte und Einsatzzeiten. Wir messen Schwingungen am Griff, am Sitz oder auf der Standfläche."), "vibrace")]);
    if (path.includes("vyzvaOvzdusi") || path.includes("hlaseni")) return group([records,emissions,permit]);
    if (path.includes("vyzvaProjekt")) return group([study,
      option(t("Rozptylová studie", "Dispersion study", "Ausbreitungsrechnung"),
        t("Připravte umístění výduchů a rozlište stávající a nové zdroje.", "Locate outlets and separate existing and new sources.", "Markieren Sie Austritte und trennen Sie vorhandene und geplante Quellen."), "rozptyl"),
      option(t("EIA nebo oznámení záměru", "EIA or project notification", "UVP oder Vorhabenanzeige"), project.tip, "eia")]);
  }
  if (id === "kontrolaCizp") return [{
    title: t("Který doklad inspekce požaduje?", "Which records did the inspector request?", "Welche Nachweise fordert die Inspektion?"),
    options: [records, emissions, permit, option(t("Provozní řád", "Operating rules", "Betriebsordnung"),
      t("Připravte poslední schválenou verzi a popis skutečného provozu v kontrolovaném období.", "Gather the last approved version and describe operations in the period under review.", "Halten Sie die zuletzt genehmigte Fassung und eine Betriebsbeschreibung für den Prüfzeitraum bereit."), "rad")]
  }];
  if (id === "prestavba") return [{
    title: t("Co se ve výrobě změní?", "What will change in production?", "Was ändert sich in der Produktion?"),
    options: [work, option(t("Nové stroje nebo odsávání", "New equipment or extraction", "Neue Maschinen oder Absaugung"),
      t("Zakreslete nové stroje, odtahy a jejich napojení na stávající výduchy. Uveďte, které původní stroje zůstanou v provozu.", "Mark new equipment and extraction connections to existing outlets. List old machines remaining in operation.", "Zeichnen Sie neue Maschinen und Anschlüsse an vorhandene Abluftleitungen ein. Nennen Sie weiterbetriebene Maschinen."), "povoleni"),
      option(t("Noční provoz nebo doprava", "Night operation or traffic", "Nachtbetrieb oder Verkehr"),
        t("Uveďte počet jízd a souběh zařízení zvlášť ve dne a v noci. Dopady lze porovnat před instalací.", "List trips and simultaneous equipment use separately for day and night. Compare scenarios before installation.", "Erfassen Sie Fahrten und gleichzeitigen Betrieb getrennt für Tag und Nacht. Vergleichen Sie Varianten vor dem Einbau."), "studie"),project]
  }];
  if (id === "prevzeti") return [{ title: t("Co potřebujete při předání prověřit?", "What needs checking at handover?", "Was ist bei der Übergabe zu prüfen?"), options: [permit, emissions, records, work] }];
  if (id === "konzultace" || id === "zadani") return [{
    title: t("Čeho se požadavek týká?", "What does the request concern?", "Worum geht es bei Ihrer Anfrage?"),
    options: [work, noise, project, permit, records, option(t("Kolaudace", "Occupancy approval", "Bauabnahme"),
      t("Oddělte podmínky ke stavbě od měření při běžné práci. Uveďte, kdy bude technologie v provozu.", "Separate building conditions from workplace measurements. Note when equipment will be operating.", "Trennen Sie Bauauflagen und Arbeitsplatzmessungen. Geben Sie den Betriebsbeginn der Anlagen an."), "kolaudace")]
  }];
  if (["eiaNovy","eiaMaly","eiaZmena"].includes(id)) return [
    { title: t("Co připravujete?", "What are you planning?", "Was planen Sie?"), options: [
      option(t("Výrobu nebo sklad", "Production or storage", "Produktion oder Lager"),
        t("Uveďte druh výrobku, kapacitu za den či rok a jednotku. Plocha haly sama výrobní kapacitu neurčuje.", "Specify the product, capacity per day or year and unit. Floor area alone does not describe output.", "Nennen Sie Produkt, Tages- oder Jahreskapazität und Einheit. Die Fläche allein beschreibt die Leistung nicht.")),
      option(t("Zpracování materiálu nebo odpadu", "Material or waste processing", "Material- oder Abfallbehandlung"),
        t("Rozlište množství přijaté za rok a největší zásobu v areálu v jeden okamžik.", "Distinguish annual input from maximum stock held at one time.", "Trennen Sie Jahresdurchsatz und maximale gleichzeitige Lagermenge.")),
      option(t("Jiný záměr", "Another project", "Anderes Vorhaben"),
        t("Popište účel, velikost a etapy. U změny napište kapacitu před úpravou i po ní ve stejných jednotkách.", "Describe purpose, size and phases. Compare current and planned capacities in the same units.", "Beschreiben Sie Zweck, Größe und Etappen. Vergleichen Sie Kapazitäten in derselben Einheit."))
    ] },
    { title: t("Jaké podklady už máte?", "What do you have so far?", "Welche Unterlagen liegen vor?"), options: [
      option(t("Znám místo", "Site identified", "Standort bekannt"),
        t("Pomůže obec, číslo parcely nebo zákres hranic a příjezdové cesty. Uveďte i navazující části areálu.", "Provide the municipality, parcel or sketch of boundaries and access roads. Include related facilities.", "Nennen Sie Gemeinde, Flurstück oder Skizze mit Grenzen und Zufahrt. Berücksichtigen Sie verbundene Anlagen.")),
      option(t("Mám vyjádření úřadu", "Authority response", "Behördenschreiben"),
        t("Přiložte zadání s datem doručení. Uveďte, zda se projekt od vydání vyjádření změnil.", "Attach the request and receipt date. Note whether the design has changed since then.", "Fügen Sie das Schreiben mit Eingangsdatum bei. Nennen Sie spätere Projektänderungen.")),
      option(t("Teprve vybíráme lokalitu", "Comparing sites", "Standortsuche"),
        t("U každé varianty popište využití okolí a napojení na dopravu. Bez umístění a kapacity nelze dát spolehlivý závěr.", "Describe nearby land use and access for each option. Site and capacity are needed for a reliable assessment.", "Beschreiben Sie Umgebung und Zufahrt jeder Variante. Für eine belastbare Einschätzung fehlen noch Standort und Kapazität."))
    ] }
  ];
  return [];
}

export function GuideChoices({ groups, picks, change, locale }: {
  groups: Group[]; picks: Choice[]; change: (value: Choice[]) => void; locale: Locale;
}) {
  if (!groups.length) return null;
  return <section className={styles.guideChoices}>
    <p>{locale === "cs" ? "Vyberte, co se Vás týká. Výběr je nepovinný a přeneseme ho do poptávky." :
      locale === "en" ? "Optional. Selected items will be included in your enquiry." : "Freiwillig. Ihre Auswahl übernehmen wir in die Anfrage."}</p>
    {groups.map(group => <fieldset key={group.title}>
      <legend>{group.title}</legend>
      {group.options.map(option => {
        const checked = picks.some(p => p.label === option.label);
        return <label key={option.label}>
          <input type="checkbox" checked={checked} onChange={() => {
            change(checked ? picks.filter(p => p.label !== option.label) : [...picks, option]);
            if (!checked) guideEvent("guide_refine");
          }} />
          <span>{option.label}{checked && <small>{option.tip}</small>}</span>
        </label>;
      })}
    </fieldset>)}
    {picks.map(p => p.service && <a key={p.label} href={localizeHref(routing[p.service][0] + "/",locale)}>
      {locale === "cs" ? "Naše služba" : locale === "en" ? "Our service" : "Unsere Leistung"} · {p.label} →
    </a>)}
  </section>;
}

export type Picks = Choice[];

export function withPicks(draft: GuideDraft, picks: Picks, locale: Locale, id: string): GuideDraft {
  if (id === "kontrolaCizp") draft = { ...draft, services: ["Jiný požadavek"] };
  if (!picks.length) return draft;
  const requested = picks.flatMap(p => p.service ? [routing[p.service][1]] : []);
  const services = [...new Set([...requested, ...draft.services.filter(s => !requested.length || s !== "Jiný požadavek")])];
  const title = locale === "cs" ? "Vybrané oblasti" : locale === "en" ? "Selected topics" : "Ausgewählte Themen";
  return { services, message: draft.message.trimEnd() + "\n\n" + title + "\n– " + picks.map(p => p.label).join("\n– ") + "\n" };
}

export function draftHref(draft: GuideDraft, locale: Locale) {
  return localizeHref(contactUrl(draft.services[0]).replace("#","&from=pruvodce#"), locale);
}
