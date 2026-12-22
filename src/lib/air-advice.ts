import {planText, type PlanLanguage} from "./air-calendar";
import type { AirGoal } from "./air-calendar";
import type { DutyAnswers, DutyCard } from "./air-operator-rules";
import type { ContactServiceOption } from "./contact-services";
import { permitContext } from "./air-permit-context";

export function goalLabels(lang:PlanLanguage) {
  const t=planText(lang);
  return {
  permit: t("Potřebuji povolení provozu?", "Do I need an operating permit?", "Brauche ich eine Betriebsgenehmigung?"),
  dates: t("Kdy mám měřit emise?", "When must I measure emissions?", "Wann muss ich Emissionen messen lassen?"),
  limits: t("Jaký limit platí pro můj výduch?", "Which limit applies to my outlet?", "Welcher Grenzwert gilt für meine Austrittsstelle?"),
  change: t("Plánuji nový zdroj nebo změnu", "I am planning a new installation or a change", "Ich plane eine neue Anlage oder eine Änderung"),
  all: t("Chci projít povinnosti zdroje", "Review my obligations", "Meine Pflichten prüfen")
} satisfies Record<AirGoal,string>;
}
export const goals=goalLabels("cs");

export type Advice = { title:string; action:string; help:string; button:string; service:ContactServiceOption };
export function airAdvice(cards: DutyCard[], a: DutyAnswers, goal: AirGoal,lang:PlanLanguage="cs"): Advice {
  const t=planText(lang);
  const p = cards.find(c=>c.id === "periodic");
  const limit = cards.find(c=>c.id === "limits");
  const priority = cards.find(c=>c.id === "permitNext") ?? cards.find(c=>c.id === "version");
  const permit = permitContext(a);
  const scope = a.operatingScope;
  const consult = (title:string, action:string, help:string, button:string, service:ContactServiceOption="Povolení provozu zdroje") =>
    ({title,action,help,button,service});
  if (scope==="missing" || permit==="absent" || permit==="unconfirmed" && !scope && priority?.id==="permitNext") {
    const planning = a.stage==="new";
    return consult(planning ? t("Povolení před spuštěním zdroje","Permit before start-up","Genehmigung vor Inbetriebnahme") : t("Povolení provozu zdroje","Operating permit","Betriebsgenehmigung"),
      priority?.text ?? cards[0].text,
      t("Podle popisu technologie, projektované kapacity a odtahů prověříme zařazení. Pokud potřebujete povolení, připravíme žádost.", "We will check classification using the process description, design capacity and extraction layout. If a permit is required, we can prepare the application.", "Wir prüfen die Einstufung anhand von Verfahren, Auslegungskapazität und Absaugung. Bei Genehmigungspflicht bereiten wir den Antrag vor."),
      planning ? t("Probrat povolení před spuštěním", "Discuss a permit before commissioning", "Genehmigung vor Inbetriebnahme klären") : t("Prověřit zařazení a povolení", "Check classification and permit", "Einstufung und Genehmigung klären"));
  }
  if (priority || cards[0]?.id==="classification" && cards.length===1)
    return consult(cards[0].headline,cards[0].text,t("Projdeme s Vámi popis zařízení a doplníme podklady pro posouzení.", "We can review your equipment description and help complete the supporting documents.", "Wir gehen mit Ihnen die Anlagenbeschreibung durch und ergänzen die Unterlagen."),t("Upřesnit podklady", "Review the documents", "Unterlagen klären"));
  if (scope==="multiple" || scope==="uncertain")
    return consult(scope==="uncertain" ? t("Rozsah posuzovaného zdroje","Scope of the installation","Umfang der Anlage") : t("Více zařízení v jedné provozovně", "Several units at one site", "Mehrere Anlagen an einem Standort"),t("Zařazení může záviset na součtu příkonů nebo kapacit a na tom, kudy odcházejí emise.", "Classification may depend on the combined rated input or capacity and how emissions are discharged.", "Die Einstufung kann von der gesamten Feuerungswärmeleistung oder Kapazität und der Abgasführung abhängen."),
      t("Prověříme zařazení a sčítání zdrojů. Určíme, pro které zařízení a výduch má smysl porovnávat limity.", "We will check classification and aggregation and identify the applicable units and outlets for comparing limits.", "Wir prüfen die Einstufung und Zusammenrechnung und klären, für welche Anlagen und Austrittsstellen die Grenzwerte gelten."),t("Probrat uspořádání provozu", "Discuss the site layout", "Anlagenanordnung besprechen"));
  if (scope==="change" || a.stage==="change" || a.stage==="new")
    return consult(t("Spuštění nebo změna zdroje", "Starting or modifying a source", "Inbetriebnahme oder Änderung"),t("Před spuštěním může být potřeba nové nebo změněné povolení. Pro první měření platí samostatná lhůta, pokud se na změnu vztahuje.", "A new or amended permit may be needed before start-up. A separate deadline applies if initial testing is required.", "Vor dem Start kann eine neue oder geänderte Genehmigung nötig sein. Für eine erforderliche Erstmessung gilt eine eigene Frist."),
      t("Porovnáme návrh s podmínkami povolení. Prověříme, zda potřebujete změnu rozhodnutí a první měření.", "We will compare the proposal with the permit and check whether an amendment and initial testing are required.", "Wir vergleichen Ihr Vorhaben mit dem Bescheid und prüfen, ob eine Änderung der Genehmigung und eine Erstmessung erforderlich sind."),t("Probrat plánovanou změnu", "Discuss the proposal", "Vorhaben besprechen"));
  if (permit==="unread" || a.permit==="specific" || a.permit==="integrated" || goal==="permit")
    return consult(t("Rozsah povolení provozu", "Scope of the permit", "Umfang der Genehmigung"),
      t("Pro každý výduch mohou platit jiné limity a jiný způsob zjišťování emisí. Rozhoduje platné povolení včetně jeho změn.", "Limits and monitoring methods may differ by outlet. The current permit including amendments applies.", "Grenzwerte und Überwachungsverfahren können je Auslass abweichen. Maßgeblich ist die Genehmigung einschließlich aller Änderungen."),
      t("Porovnáme rozhodnutí se skutečným provozem a vysvětlíme Vám postup pro jednotlivé látky.", "We will compare the permit with actual operations and explain the requirements for each pollutant.", "Wir vergleichen den Bescheid mit dem tatsächlichen Betrieb und erläutern die Anforderungen für die einzelnen Stoffe."),t("Prověřit podmínky povolení", "Review permit conditions", "Genehmigungsauflagen prüfen"),
      a.permit==="integrated"?"IPPC a integrovaná povolení":"Povolení provozu zdroje");
  if (goal==="limits" && limit && limit.state==="rule")
    return consult(limit.headline, limit.text+t(" Pro porovnání musí jít o stejnou látku, výduch, jednotky a vztažné podmínky.", " A comparison requires the same pollutant, outlet, units and reference conditions.", " Für den Vergleich müssen Stoff, Auslass, Einheiten und Bezugsbedingungen übereinstimmen."),
      t("Projdeme tabulku z povolení a výsledky protokolu. Vysvětlíme Vám, které hodnoty lze porovnat.", "We will compare the permit table and measurement report and explain which values are comparable.", "Wir prüfen die Tabelle im Bescheid und den Messbericht und erläutern, welche Werte vergleichbar sind."),t("Prověřit limit výduchu", "Check the outlet limit", "Grenzwert prüfen"),"Měření emisí");
  if (goal==="limits" && limit) return consult(limit.headline,limit.text,t("Projdeme podklady k výduchu a upřesníme, které limity se na něj vztahují.", "We will review your outlet data and clarify the applicable limits.", "Wir prüfen Ihre Angaben zur Austrittsstelle und klären die geltenden Grenzwerte."),t("Prověřit podmínky výduchu", "Check outlet conditions", "Auflagen für die Austrittsstelle prüfen"),"Odborné posudky");
  if (p?.period==="calculate" || p?.period==="materialsCalculation" || p?.period==="reserveCalculation")
    return consult(p.headline,p.text,
      t("Projdeme provozní evidenci a podmínky rozhodnutí. Pomůžeme Vám s výpočtem a podklady pro hlášení.", "We will review the operating records and permit and help with the calculation and reporting documents.", "Wir prüfen Betriebsaufzeichnungen und Auflagen und helfen bei der Berechnung und den Meldeunterlagen."),t("Probrat výpočet emisí", "Discuss emission calculations", "Emissionsberechnung besprechen"),"ISPOP");
  if (p?.period==="continuousLaw" || p?.period==="continuousPermit" || p?.statutoryContinuous)
    return consult(t("Kontinuální měření emisí", "Continuous monitoring", "Kontinuierliche Messung"),t("U kontinuálního měření záleží také na termínech ověření a kalibrace pro konkrétní látky a výduchy.", "Verification and calibration dates matter for each monitored substance and outlet.", "Auch die Prüf- und Kalibriertermine für die einzelnen Stoffe und Auslässe sind relevant."),
      t("Prověříme rozsah povinností a vysvětlíme, které látky ještě vyžadují samostatné měření.", "We will check your obligations and identify pollutants that still require separate testing.", "Wir klären Ihre Pflichten und prüfen, welche Stoffe zusätzlich einzeln gemessen werden müssen."),t("Probrat rozsah kontroly", "Discuss monitoring", "Überwachungsumfang besprechen"),"Měření emisí");
  if (p?.state==="rule" && (p.period==="annual" || p.period==="threeYears" || p.period==="threeParameter"))
    return consult(p.headline, t("Termín dalšího měření závisí na dni posledního měření a podmínkách pro konkrétní látku a výduch. Před měřením je třeba počítat s časem na ohlášení.", "The next test depends on the last test date and the requirements for that pollutant and outlet. Allow time for advance notification.", "Der nächste Termin richtet sich nach dem letzten Messtag und den Vorgaben für Stoff und Auslass. Die Vorankündigungsfrist ist einzuplanen."),
      t("Porovnáme povolení s posledním protokolem, upřesníme termín a domluvíme s Vámi autorizované měření.", "We will compare your permit with the latest report, check the timing and arrange authorised testing with you.", "Wir vergleichen Genehmigung und letzten Bericht, prüfen die Frist und vereinbaren mit Ihnen eine autorisierte Messung."),t("Probrat termín měření", "Discuss a test date", "Messtermin besprechen"),"Měření emisí");
  const first = p ?? cards[0];
  return consult(first.headline,first.text,t("Projdeme popis technologie a podklady k výduchu. Upřesníme, které povinnosti se na Vás vztahují.", "We will review the process description and outlet data to clarify your obligations.", "Wir prüfen Ihre Verfahrensbeschreibung und die Daten der Austrittsstelle und klären Ihre Pflichten."),t("Upřesnit podmínky zdroje", "Clarify my obligations", "Pflichten klären"),"Odborné posudky");
}
