import type { Locale } from "./i18n/locales";
import { localizeHref } from "./i18n/navigation";
import { dutyGuidePath } from "./duty-guide-path";

// These fragments identify questions, never calculated results or a filing year.
// Only skip choices the visitor already made by picking this service.
const topics = {
  workplace: ["prace", "Vybrat měření na pracovišti", "Choose workplace measurements", "Messungen am Arbeitsplatz auswählen"],
  category: ["prace/kategorie/kategorieVic", "Upřesnit postup při kategorizaci prací", "Check how to classify a job", "Tätigkeit in Tschechien einstufen"],
  vibration: ["prace/vibrace", "Rozlišit druh vibrací při práci", "Identify workplace vibration exposure", "Vibrationsart am Arbeitsplatz bestimmen"],
  climate: ["prace/teplo", "Vybrat posouzení tepla, chladu nebo mikroklimatu", "Choose a heat, cold or indoor climate assessment", "Hitze, Kälte oder Raumklima beurteilen"],
  noise: ["hluk", "Jak řešit hluk v okolí", "Explore environmental noise issues", "Lärm in der Nachbarschaft klären"],
  acoustics: ["projekt/hlukProjekt", "Vybrat hlukové posouzení pro projekt", "Choose a noise assessment for your project", "Lärmbewertung für Ihr Vorhaben auswählen"],
  dispersion: ["projekt/rozptyl", "Upřesnit zadání rozptylové studie", "Define the scope of a dispersion study", "Umfang der Ausbreitungsrechnung klären"],
  eia: ["projekt/eia", "Vybrat další krok v EIA", "Find the next step in the Czech EIA process", "Nächsten Schritt im tschechischen UVP-Verfahren klären"],
  approval: ["stavba/kolaudace", "Vybrat měření ke kolaudaci", "Choose measurements for occupancy approval", "Messungen für die Bauabnahme auswählen"],
  source: ["emise", "Prověřit povinnosti u zdroje emisí", "Check obligations for an emission source", "Pflichten für eine Emissionsquelle prüfen"],
  permit: ["emise/povoleni", "Jak postupovat při povolení zdroje", "Check the permitting steps for your source", "Genehmigung der Emissionsquelle klären"],
  reporting: ["emise/hlaseni", "Vybrat hlášení k emisím", "Choose an emissions report", "Emissionsmeldung auswählen"],
  chemicals: ["chemie", "Vybrat postup pro chemické látky", "Check chemical safety requirements", "Anforderungen an den Umgang mit Chemikalien prüfen"]
} as const;

const byService: Record<string, keyof typeof topics> = {
  "sluzby/pracovni-prostredi": "workplace",
  "mereni-pracovniho-prostredi-kategorizace-praci": "category",
  "sluzby/mereni-vibraci": "vibration",
  "sluzby/mereni-mikroklimatu": "climate",
  "sluzby/mereni-tepelna-chladova-zatez": "climate",
  "sluzby/mereni-hluku": "noise",
  "sluzby/hlukove-studie": "acoustics",
  "sluzby/rozptylove-studie": "dispersion",
  "rozptylova-studie-povoleni": "dispersion",
  "sluzby/eia-oznameni-zameru": "eia",
  "sluzby/eia-posudky-poradenstvi": "eia",
  "sluzby/zjistovaci-rizeni-eia": "eia",
  "mereni-pro-kolaudaci": "approval",
  "sluzby/mereni-emisi": "source",
  "sluzby/povoleni-provozu": "permit",
  "sluzby/ispop": "reporting",
  "sluzby/chemicke-latky": "chemicals"
};

export function serviceGuideLink(slug: string, locale: Locale) {
  const topic = byService[slug];
  if (!topic) return;
  const [fragment, cs, en, de] = topics[topic];
  return { href: localizeHref(dutyGuidePath + "#" + fragment, locale), label: { cs, en, de }[locale] };
}
