import type { Locale } from "@/lib/i18n/locales";

const groups = {
  cs: [
    ["Přenosné analyzátory FID", "Měření u různých zdrojů, porovnání čtyř modelů"],
    ["Emisní monitory", "Sledování organických látek na výduchu"],
    ["Analyzátory kvality ovzduší", "Koncentrace uhlovodíků v okolním vzduchu"],
    ["Sondy a příslušenství", "Odběr vzorku, vyhřívané vedení a doplňky"],
    ["Detektory FID, PID a TCD", "Samostatné díly pro vestavbu do přístrojů"],
    ["Procesní chromatografy", "Rozbor složení plynu ve výrobě"]
  ],
  en: [
    ["Portable FID analysers", "Compare four models for field measurements"],
    ["Emission monitors", "Monitor organic compounds in stack gas"],
    ["Air quality analysers", "Measure hydrocarbons in ambient air"],
    ["Probes and accessories", "Sampling probes, heated lines and fittings"],
    ["FID, PID and TCD detectors", "Components for integration into instruments"],
    ["Process chromatographs", "Analyse process gas composition"]
  ],
  de: [
    ["Tragbare FID-Analysatoren", "Vier Modelle für Messungen vor Ort im Vergleich"],
    ["Emissionsmessgeräte", "Organische Stoffe im Abgas überwachen"],
    ["Luftanalysatoren", "Kohlenwasserstoffe in der Umgebungsluft messen"],
    ["Sonden und Zubehör", "Probenahme, beheizte Leitungen und Zubehör"],
    ["FID-, PID- und TCD-Detektoren", "Einzelteile zum Einbau in Messgeräte"],
    ["Prozesschromatographen", "Zusammensetzung von Prozessgasen bestimmen"]
  ]
};

export const equipmentGroups = ["portable-monitors", "emission-monitors", "air-quality-analyzers", "accessories", "detectors-fid-pid-tcd", "gc-process-analyzers"];

export const equipment = (locale: Locale) => ({
  groups: groups[locale],
  ...{
    cs: {
      title: "Analyzátory FID a přístroje pro měření emisí",
      meta: "Analyzátory FID a měřicí technika PCF | NATURCHEM",
      lead: "Jsme oficiálním distributorem PCF Elettronica. S analyzátory FID 2005 a 2001 sami měříme. Přístroj Vám předvedeme, zaškolíme obsluhu a zajistíme servis.",
      help: "Pomozte mi vybrat přístroj", brief: "Prosím o doporučení přístroje PCF Elettronica. Měřit potřebuji: ",
      compare: "Porovnat přenosné modely", example: "Přenosný FID pro měření celkových VOC",
      categories: "Přístroje podle použití", brand: "O výrobci PCF Elettronica",
      support: "Od výběru po dodání", label: "Prodej měřicí techniky"
    },
    en: {
      title: "FID analysers and emission monitoring equipment",
      meta: "FID analysers and PCF instruments | NATURCHEM",
      lead: "We are an official PCF Elettronica distributor. We use the 2005 and 2001 FID analysers ourselves. We can demonstrate the equipment, train operators and service the instruments.",
      help: "Help me choose", brief: "Please recommend a PCF Elettronica instrument for: ",
      compare: "Compare portable models", example: "Portable FID for total VOC measurements",
      categories: "Instruments by application", brand: "About PCF Elettronica",
      support: "Selection and delivery", label: "Equipment sales"
    },
    de: {
      title: "FID-Analysatoren und Geräte zur Emissionsmessung",
      meta: "FID-Analysatoren und PCF-Messtechnik | NATURCHEM",
      lead: "Als offizieller Vertriebspartner von PCF Elettronica setzen wir die FID-Analysatoren 2005 und 2001 selbst ein. Wir führen die Geräte vor, schulen Ihr Team und übernehmen den Service.",
      help: "Hilfe bei der Auswahl", brief: "Bitte empfehlen Sie mir ein Messgerät von PCF Elettronica für: ",
      compare: "Tragbare Modelle vergleichen", example: "Tragbarer FID zur Messung von Gesamt-VOC",
      categories: "Geräte nach Anwendung", brand: "Über PCF Elettronica",
      support: "Auswahl und Lieferung", label: "Messtechnik"
    }
  }[locale]
});
