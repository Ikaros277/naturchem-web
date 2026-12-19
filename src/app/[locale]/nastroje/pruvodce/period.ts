import { hasAirRuleReview, normalizeAirDate } from "@/lib/air-regulation-sources";
import { reportingThrough } from "./annual";
import { guidance2027, planningQuestions } from "./planning";
import { questions, results, helpFor, readJourney } from "./journey";
import { getService, type Guidance } from "./results";
import { forSituation } from "./context";

// Never roll an earlier assessment into a new period. Outside the reviewed window
// only neutral topic selectors and preparation advice may be reused.
const selectors = new Set([
  "start", "prace", "teplo", "horko", "uvnitr", "venku", "ovzdusi", "vibrace", "kategorie",
  "hluk", "technika", "provozovna", "byt", "hlukProjekt", "projekt", "studie", "rozptyl",
  "stavba", "kolaudace", "chemie", "soubeh", "pomoc", "vyzva", "vyzvaOvzdusi",
  "vyzvaHluk", "vyzvaPrace", "vyzvaProjekt", "emise", "hlaseni", "povoleni", "kontrolaPovoleni"
]);
const approvalCases = new Set(["kolaudaceHluk", "kolaudaceSvetlo", "kolaudaceMereni", "kolaudaceNevim", "zkusebni", "kolaudaceKlima", "kolaudaceVzduch", "svetloVenku", "kolaudacePrace"]);
const reportingExceptions = new Set(["vojensky", "chov", "mimoSeznam"]);
const preparation: Record<string, Guidance["service"]> = {
  hlukPrace: "hluk", ruce: "vibrace", telo: "vibrace", stanoviste: "vibrace", oboji: "vibrace",
  eia: "eia", ippc: "ippc", diisoKurz: "skoleni", mereni: "emise", evidence: "ispop",
  kategorieVic: "prace", kategorieSoubeh: "prace", posouzeni: "prace", iso: "iso",
  prach: "prace", vypary: "prace", chlad: "teplo", horko: "teplo", zaverTeplo: "teplo",
  teploBez: "teplo", teploVenku: "teplo", teploTeplomer: "teplo", stridani: "teplo"
};

function preparationFor(path: string[]): Guidance {
  const id = path.at(-1)!;
  const previous = results[id];
  const service = previous?.service ?? preparation[id];
  const topic = service && getService(service)?.title;
  const sensitive = id === "vojensky";
  const suggest = Boolean(service || previous?.enquiry);
  return {
    title: topic || "Další postup",
    answer: sensitive ? "Podklady řešte uvnitř organizace" : "Ověřte zadání pro zvolené období",
    rule: "Pro tento termín průvodce neurčuje právní povinnost. Uveďte datum, ke kterému potřebujete situaci posoudit.",
    action: sensitive ? "Kontaktujte odpovědnou osobu ve své organizaci." : helpFor(path),
    docs: sensitive ? "Údaje o objektu neposílejte veřejným formulářem." :
      previous?.docs ?? results[id + "-rizika"]?.docs ?? "Místo, popis situace, případné požadavky úřadu a termín.",
    offer: suggest ? "Projdeme s Vámi zadání a upřesníme, jaký odborný podklad potřebujete." :
      "Před objednáním služby si u příslušného úřadu ověřte, jaké doklady k Vašemu případu potřebuje.",
    service, enquiry: suggest ? topic || "Konzultace k podkladům" : undefined,
    contactLabel: "Upřesnit zadání", sources: []
  };
}

// The planning switch never changes the real date used for annual filings.
export function resolveGuide(hash: string, date: string) {
  const raw = hash.replace(/^#/, "");
  const planning = raw === "2027" || raw.startsWith("2027/");
  const dated = Boolean(normalizeAirDate(date)) && date >= "2026-11-21";
  const canPlan = dated && date < "2027-01-01";
  const year2027 = dated && date <= "2027-12-31" && (planning || date >= "2027-01-01");
  const limited = !canPlan && !year2027;
  const graph = year2027 ? planningQuestions : questions;
  const route = readJourney(planning ? raw.slice(5) : raw, graph);
  const hasPermit = route.path.includes("kontrolaPovoleni");
  const incompatible = (key: string) => hasPermit && (key === "bezPovoleni" || key === "novyZdroj");
  if (route.path.some(incompatible)) route.invalid = true;
  const annual = dated && date <= reportingThrough;
  const path = route.path;
  const id = path.at(-1) ?? "start";
  const relevant = (next: string) => {
    if ((!annual && next === "rocni") || incompatible(next)) return false;
    if (path.includes("hlukProvoz") && next === "hlukObcan") return false;
    if (id === "byt" && next === "technika") return false;
    if (path.includes("byt") && id === "provozovna") return next === "hlukObcan" || next === "hoste";
    if (path.includes("vyzvaPrace") && id === "prace")
      return !["zamestnanec", "vysvetleniPrace", "protokolPrace", "kategorie"].includes(next);
    if (path.includes("vyzvaProjekt") && id === "hlukProjekt")
      return !["hlukPrace", "hlukFirma", "hlukDoklad"].includes(next);
    return true;
  };
  const annualRoute = path.includes("rocni");
  const annualResult = annualRoute && Object.hasOwn(results, id);
  const expired = annualRoute && !annual;
  const question = !route.invalid && !expired && (!limited || selectors.has(id)) ? graph[id] : undefined;
  const guidance = route.invalid || question || expired || limited ? undefined :
    annualRoute || !year2027 ? results[id] : guidance2027(id);
  const preparationOnly = !route.invalid && !question && !guidance;
  const airAvailable = !year2027 && dated && hasAirRuleReview(date);
  let result = !airAvailable && guidance?.airGuide ? { ...guidance, airGuide: false } : guidance;
  if (preparationOnly) {
    result = expired && year2027 && reportingExceptions.has(id) ? guidance2027(id) : expired && year2027 ? {
      title: "Roční hlášení za rok 2026",
      answer: "Ověřte, zda bylo hlášení přijato",
      rule: "Tento odkaz se týká již skončeného období pro řádné podání. Pro jiný rok začněte výběrem agendy.",
      action: "V ISPOP zkontrolujte stav podání a případnou výzvu k doplnění. Pokud potřebné hlášení chybí, řešte další postup neprodleně s příslušným úřadem.",
      docs: "Ohlašovací rok, provozovna, typ podání a jeho stav v ISPOP.",
      offer: "Pomůžeme s kontrolou evidence a s doplněním nebo opravou podání.",
      service: "ispop", contactLabel: "Probrat podání", sources: ["reporting"]
    } : preparationFor(path);
  }
  if (result && !preparationOnly && approvalCases.has(id) && (id !== "svetloVenku" || path.includes("kolaudace")) && (year2027 || date >= "2026-12-01")) {
    result = {
      ...result,
      sources: id === "svetloVenku" ? [...result.sources, year2027 ? "building2027" : "building"] : result.sources,
      dutiesTitle: result.dutiesTitle ?? "Doklady ke kolaudaci",
      duties: [...(result.duties ?? []), [
        "Kdy doklady předložit",
        "Podle § 232 odst. 2 předložte požadovaná vyhodnocení stavebnímu úřadu nebo autorizovanému inspektorovi nejpozději při závěrečné kontrolní prohlídce dokončené stavby. Pokud se prohlídka nekoná, doložte je nejpozději při kolaudaci."
      ]]
    };
  }
  return {
    ...route, planning, limited, year2027, canPlan, annual, annualResult, preparationOnly, graph,
    result: result && !preparationOnly ? forSituation(path, result, results) : result,
    airAvailable,
    question: question && {
      ...question,
      options: question.options.filter(item => relevant(item.next))
    }
  };
}
