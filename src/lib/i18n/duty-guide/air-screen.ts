import { assessBoiler, type BoilerAnswers } from "@/lib/boiler-guide";
import { assessSource, getSourceQuantity, needsIndustrialScope, sourceFamilies, type SourceAnswers } from "@/lib/stationary-source-guide";
import { activities, parameters } from "./air-activities";

export type Language = "en" | "de";
type Pair = readonly [string, string];
export type Answers = BoilerAnswers & SourceAnswers;
export type Field = keyof Answers;
export type AirScreen = {
  title: string; detail?: string; code?: string;
  input?: { key: "quantity" | "quantityAlt" | "power"; units: string[]; list: boolean };
  choices?: { label: string; answer: Answers }[];
  limits?: { conditional: boolean };
  invalid?: boolean;
  boiler?: boolean;
};
export function airScreen(locale: Language, mode: "source" | "boiler", a: Answers, date: string): AirScreen {
  const t = (en: string, de: string) => locale === "de" ? de : en;
  const choose = <K extends Field>(key: K, title: string, labels: Record<Extract<Answers[K],string>, Pair>, detail?: string) => ({
    title, detail, choices: Object.keys(labels).map(id => ({
      label: labels[id as Extract<Answers[K],string>][locale === "en" ? 0 : 1], answer: { [key]: id }
    }))
  });
  const uncertain = ["I’m not sure", "Ich bin mir nicht sicher"] as const;
  const review = (detail: string, code?: string) => ({
    title: t("Individual assessment needed", "Individuelle Prüfung erforderlich"), detail, code
  });
  const expired = t("Please specify the period and equipment when you contact us.", "Bitte nennen Sie uns den Zeitraum und die Anlage.");
  if (mode === "boiler") {
    const r = assessBoiler(a, date);
    if (r.kind === "question") {
      switch (r.question) {
        case "source": return choose("source",t("What equipment is on site?", "Welche Anlagen gibt es am Standort?"), {
          single: ["One stand-alone natural gas boiler only", "Ein einzelner Kessel nur für Erdgas"],
          multiple: ["Several combustion units, including standby units", "Mehrere Feuerungsanlagen, auch Reserveanlagen"],
          other: ["Another fuel or type of equipment", "Anderer Brennstoff oder Anlagentyp"], unsure: uncertain
        });
        case "power": return {
          title: t("What is the rated thermal input?", "Wie hoch ist die Feuerungswärmeleistung?"),
          detail: t("Use the fuel input on the data sheet, not the useful heat output.", "Verwenden Sie die Wärmeleistung des zugeführten Brennstoffs laut Datenblatt, nicht die Nutzwärmeleistung."),
          input: { key: "power", units: ["kW", "MW"], list: false }, invalid: r.invalidPower
        };
        case "commissioning": return choose("commissioning", t("When was the boiler commissioned?", "Wann wurde der Kessel in Betrieb genommen?"), {
          newer: ["On or after 20 December 2018", "Ab dem 20. Dezember 2018"],
          older: ["Before 20 December 2018", "Vor dem 20. Dezember 2018"],
          planned: ["Not yet commissioned", "Noch nicht in Betrieb genommen"], unknown: uncertain
        });
        case "operation": return choose("operation", t("How does the boiler operate?", "Wie wird der Kessel betrieben?"), {
          regular: ["Regular operation, more than 500 hours per year", "Regelbetrieb, mehr als 500 Stunden pro Jahr"],
          special: ["Up to 500 hours per year, standby or special operation", "Bis zu 500 Stunden pro Jahr, Reserve- oder Sonderbetrieb"], unknown: uncertain
        }, t("Use the rolling average over three calendar years.", "Maßgeblich ist der gleitende Durchschnitt über drei Kalenderjahre."));
        case "permit": return choose("permit", t("Does a valid operating permit cover this boiler?", "Gilt für diesen Kessel eine gültige Betriebsgenehmigung?"), {
          yes: ["Yes", "Ja"], no: ["No", "Nein"], unknown: uncertain
        });
      }
    }
    if (r.kind === "below-threshold") return {
      title: t("Below the threshold for code 1.1", "Unter dem Schwellenwert für Code 1.1"),
      detail: t("This applies to the single boiler described. If you add another unit, check whether inputs must be combined.", "Das gilt für den einzelnen Kessel. Bei einer Erweiterung ist zu prüfen, ob die Leistungen zusammenzurechnen sind.")
    };
    if (r.kind === "review") return review({
      date: expired,
      multiple: t("List all units, fuel inputs and stacks so we can check aggregation.", "Nennen Sie alle Anlagen, Feuerungswärmeleistungen und Schornsteine. Wir prüfen die Zusammenrechnung."),
      other: t("Specify the fuel and equipment type. The natural gas table does not cover this case.", "Bitte nennen Sie Brennstoff und Anlagentyp. Die Erdgastabelle ist hier nicht anwendbar."),
      "source-unknown": t("A plant diagram will help us identify the units.", "Anhand eines Anlagenschemas können wir die einzelnen Feuerungen bestimmen."),
      "power-unknown": t("Send us the boiler data sheet to identify the fuel input.", "Anhand des Kesseldatenblatts ermitteln wir die Feuerungswärmeleistung."),
      "too-large": t("This check covers up to 5 MW. Provide the input and commissioning date.", "Diese Prüfung reicht bis 5 MW. Bitte nennen Sie Leistung und Inbetriebnahmedatum.")
    }[r.reason]);
    const { limits, code } = r;
    if (limits.kind === "review") return review({
      "exact-threshold": t("At exactly 300 kW the boiler falls under code 1.1. The first column in Table 3.1.1 starts above 300 kW. Check the applicable conditions separately.", "Bei genau 300 kW fällt der Kessel unter Code 1.1. Die erste Spalte der Tabelle 3.1.1 beginnt oberhalb von 300 kW. Die einschlägigen Bedingungen sind gesondert zu prüfen."),
      older: t("For older boilers we need the first commissioning date and any modifications.", "Bei älteren Kesseln benötigen wir die erste Inbetriebnahme und Angaben zu Umbauten."),
      planned: t("Check permitting requirements at the design stage. Please provide the fuel specification and rated input.", "Klären Sie die Genehmigung bereits bei der Planung. Nennen Sie Brennstoff und Feuerungswärmeleistung."),
      "commissioning-unknown": t("Look for the commissioning date in the handover record.", "Das Datum der Inbetriebnahme finden Sie häufig im Übergabeprotokoll."),
      special: t("Send us the operating logs and purpose of the boiler to check the applicable regime.", "Senden Sie uns Betriebsstunden und Einsatzzweck zur Prüfung der Sonderregelung."),
      "operation-unknown": t("Check operating hours and whether the boiler serves as a backup.", "Prüfen Sie die Betriebsstunden und ob der Kessel als Reserve dient.")
    }[limits.reason], code);
    if (limits.permit !== "yes") return review(limits.permit === "no"
      ? t("Contact the regional authority about the operating permit. We can prepare the application and supporting documents.", "Klären Sie die Betriebsgenehmigung mit der zuständigen Regionalbehörde. Wir können Antrag und Unterlagen vorbereiten.")
      : t("Check with the operator whether the current operating or integrated permit covers this boiler.", "Klären Sie mit dem Betreiber, ob eine gültige Betriebs- oder integrierte Genehmigung diesen Kessel erfasst."), code);
    return {
      title: t("Natural gas boiler: Table 3.1.1", "Erdgaskessel: Tabelle 3.1.1"), code,
      limits: { conditional: limits.conditionalNox },
      detail: t("Check the conditions for the specific stack in your permit. This result does not determine compliance or the measurement schedule.", "Prüfen Sie die Auflagen für den jeweiligen Schornstein in Ihrer Genehmigung. Das Ergebnis bewertet weder die Einhaltung der Werte noch das Messintervall.")
    };
  }
  const r = assessSource(a, date);
  if (r.kind === "question") {
    switch (r.step) {
      case "family": return choose("family", t("Which activity produces the emissions?", "Bei welcher Tätigkeit entstehen die Emissionen?"), {
        combustion: ["Boilers, engines and turbines", "Kessel, Motoren und Turbinen"],
        surfaces: ["Coating, cleaning and solvents", "Beschichtung, Reinigung und Lösemittel"],
        metal: ["Welding, grinding and metalworking", "Schweißen, Schleifen und Metallbearbeitung"],
        wood: ["Wood processing", "Holzbearbeitung"],
        glass: ["Glass processing", "Glasverarbeitung"],
        waste: ["Waste, wastewater and bulk materials", "Abfall, Abwasser und Schüttgüter"],
        farming: ["Agriculture and livestock", "Landwirtschaft und Tierhaltung"],
        other: ["Other or uncertain", "Andere oder unklar"]
      });
      case "technology": return {
        title: t("Which process do you use?", "Welches Verfahren nutzen Sie?"),
        choices: sourceFamilies[a.family!].options.map(({ id }) => ({ label: t(...activities[id]), answer: { technology: id } }))
      };
      case "scope": return choose("scope",t("How many units are involved?", "Wie viele Anlagen sind beteiligt?"),{
        single: ["One unit", "Eine Anlage"], multiple: ["Several units", "Mehrere Anlagen"], unknown: uncertain
      });
      case "relation": return choose("relation",t("How are the units related?", "Wie hängen die Anlagen zusammen?"),{
        parallel: needsIndustrialScope(a)
          ? ["Same type on one site outside residential buildings, no sequential material flow", "Gleicher Typ an einem Standort außerhalb von Wohngebäuden, kein nachgeschalteter Materialfluss"]
          : ["Same activity on one site, no sequential material flow", "Gleiche Tätigkeit an einem Standort, kein nachgeschalteter Materialfluss"],
        linked: ["Material passes from one unit to the next", "Material gelangt von einer Anlage zur nächsten"],
        unknown: ["Other arrangement or uncertain", "Andere Anordnung oder unklar"]
      });
      case "exhaust": return choose("exhaust",t("Do they share an outlet?", "Gibt es einen gemeinsamen Abgasaustritt?"),{
        shared: ["Yes, a common stack or outlet", "Ja, gemeinsamer Schornstein oder Auslass"],
        separate: ["A specialist has ruled out common discharge", "Eine gemeinsame Ableitung wurde fachlich ausgeschlossen"],
        unknown: ["Separate outlets, feasibility of combining them unknown", "Getrennte Auslässe, gemeinsame Ableitung ungeklärt"]
      });
      default: {
        const q = getSourceQuantity(a, r.step === "quantityAlt")!;
        return {
          title: t(...parameters[q.id]), input: { key: r.step, units: Object.keys(q.units), list: a.scope === "multiple" },
          invalid: !!a[r.step],
          detail: q.id === "depositArea" ? t("Count the entire designated open area used for bulk storage and handling, including seasonal use. Exclude areas only for packaged goods or individual items. Do not use the current footprint of the piles.", "Zählen Sie die gesamte vorgesehene offene Lager- und Umschlagfläche für Schüttgut einschließlich saisonaler Nutzung. Flächen nur für verpackte Ware oder Stückgut zählen nicht. Entscheidend ist nicht die heutige Grundfläche der Haufen.") : undefined
        };
      }
    }
  }
  if (r.kind === "review") return review({
    date: expired,
    coverage: t("Please describe the process, materials, capacity and outlets. We will check the applicable entry in Annex 2.", "Beschreiben Sie Verfahren, Stoffe, Kapazität und Auslässe. Wir prüfen den passenden Eintrag in Anhang 2."),
    combine: t("We need the layout and capacities of the individual units to check aggregation.", "Zur Prüfung der Zusammenrechnung benötigen wir Anordnung und Kapazitäten der einzelnen Anlagen."),
    noSum: t("Assess the individual units separately. Include the material flow and outlet arrangement.", "Prüfen Sie die einzelnen Anlagen getrennt. Berücksichtigen Sie Materialfluss und Abgasführung."),
    mixedThreshold: t("Some units reach the threshold on their own. Provide the values separately for classification.", "Einzelne Anlagen erreichen den Schwellenwert bereits allein. Nennen Sie uns die Einzelwerte zur Einstufung."),
    largeCombustion: t("For large plants provide rated inputs, first permit dates and stack layout.", "Bei Großfeuerungsanlagen benötigen wir Feuerungswärmeleistungen, Erstgenehmigungen und Schornsteinanordnung."),
    missing: t("Check the design capacity in the technical documentation or send us the data sheet.", "Prüfen Sie die Auslegungsdaten in den technischen Unterlagen oder senden Sie uns das Datenblatt.")
  }[r.reason]);
  if (r.kind === "below") return {
    title: t("Below the threshold for code ", "Unter dem Schwellenwert für Code ") + r.rule.code,
    detail: t("This result covers only the selected activity. Check other processes and any changes in capacity separately.", "Das Ergebnis gilt nur für die gewählte Tätigkeit. Weitere Verfahren und Kapazitätsänderungen sind gesondert zu prüfen.")
  };
  return {
    title: t("Listed stationary source", "In Anhang 2 aufgeführte ortsfeste Quelle"),
    code: r.rule.code, boiler: !!r.rule.gasBoiler && !r.aggregate,
    detail: (r.aggregate ? t("Classification uses the combined inputs. ", "Die Einstufung beruht auf der Summe der Angaben. ") : "") +
      t("Check whether an operating or integrated permit covers the activity. Assess emission limits and monitoring for each unit and outlet separately.", "Klären Sie, ob eine Betriebs- oder integrierte Genehmigung die Tätigkeit abdeckt. Prüfen Sie Emissionsgrenzwerte und Überwachung für jede Anlage und jeden Auslass gesondert.")
  };
}
