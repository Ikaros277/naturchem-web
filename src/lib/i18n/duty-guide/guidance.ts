import type { Locale } from "@/lib/i18n/locales";
import type { Guidance } from "@/app/[locale]/nastroje/pruvodce/results";
import resultsNoise from "./results-noise.json";
import resultsContext from "./results-context.json";
import conditions from "./conditions.json";
import duties from "./duties.json";
import changesAndHandover from "./changes-and-handover.json";
import noiseAndInspections from "./noise-and-inspections.json";
import eia from "./eia.json";
import technicalStudies from "./technical-studies.json";
import projectsAndPlants from "./projects-and-plants.json";
import sources from "./sources.json";
import occupancy from "./occupancy.json";
import chemicals from "./chemicals.json";
import permitsCarbon from "./permits-carbon.json";
import occupationalHealth from "./occupational-health.json";
import emissionTests from "./emission-tests.json";
import reporting from "./reporting.json";
import exposures from "./exposures.json";
import workplace from "./workplace.json";
import classification from "./classification.json";

// Only translate presentation text. Never reconstruct legal rules, service
// IDs, routing, dates or citations from the visitor's language.
const dictionary: Record<string, string[]> = {
  ...resultsNoise,
  ...resultsContext,
  ...conditions,
  ...duties,
  ...changesAndHandover,
  ...noiseAndInspections,
  ...eia,
  ...technicalStudies,
  ...projectsAndPlants,
  ...sources,
  ...occupancy,
  ...chemicals,
  ...permitsCarbon,
  ...occupationalHealth,
  ...emissionTests,
  ...reporting,
  ...exposures,
  ...workplace,
  ...classification,
};
function exact(text: string) {
  return Object.hasOwn(dictionary, text) ? dictionary[text] : undefined;
}

export function translatedPair(text: string, field: string) {
  const match = exact(text);
  if (match || field !== "docs") return match;
  // Some paths join a procedural checklist and an exposure-specific checklist.
  // Require two complete matches; never translate arbitrary fragments.
  for (const cut of text.matchAll(/\. /g)) {
    const first = exact(text.slice(0, cut.index + 1));
    const last = exact(text.slice(cut.index + 2));
    if (first && last) return first.map((part, i) => part + " " + last[i]);
  }
}

export function localizeGuidance(locale: Locale, result: Guidance): Guidance {
  if (locale === "cs") return result;
  const translate = (text: string, field: string) => {
    const value = translatedPair(text, field)?.[locale === "de" ? 1 : 0];
    if (!value?.trim()) throw new Error("Missing recommendation for " + locale + ": " + field);
    return value;
  };
  const out = { ...result };
  for (const key of ["title", "answer", "offer", "rule", "action", "docs", "dutiesTitle", "contactLabel", "enquiry"] as const) {
    const text = result[key];
    if (text) out[key] = translate(text, key);
  }
  for (const key of ["context", "duties"] as const) {
    const lines = result[key];
    if (lines) out[key] = lines.map(([title, detail]) => [translate(title, key), translate(detail, key)]);
  }
  return out;
}
