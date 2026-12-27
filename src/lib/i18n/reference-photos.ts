import type { Locale } from "@/lib/i18n/locales";

export const showcase = {
  cs: {
    title: "Fotografické reference", overview: "Další reference", nav: "Výběr fotografických referencí",
    workplace: "Pracovní prostředí", noise: "Hluk v okolí", vibration: "Vibrace", emissions: "Emise",
    all: "Všechny fotografické reference", more: "Další fotografické reference", projects: "zakázek",
    details: "Průběh a výstup zakázky", site: "Provoz:", output: "Výstup zakázky", diisocyanates: "Měření diisokyanátů", inquiry: "Poptat podobnou zakázku"
  },
  en: {
    title: "Projects in pictures", overview: "Other projects", nav: "Selected project photos",
    workplace: "Workplace", noise: "Environmental noise", vibration: "Vibration", emissions: "Emissions",
    all: "All project photos", more: "More project photos", projects: "projects",
    details: "What we did and delivered", site: "Site:", output: "Deliverable", diisocyanates: "Diisocyanate measurement", inquiry: "Request a similar project"
  },
  de: {
    title: "Projekte in Bildern", overview: "Weitere Projekte", nav: "Ausgewählte Projektfotos",
    workplace: "Arbeitsplatz", noise: "Umgebungslärm", vibration: "Vibrationen", emissions: "Emissionen",
    all: "Alle Projektfotos", more: "Weitere Projektfotos", projects: "Projekte",
    details: "Durchführung und Ergebnisse", site: "Betrieb:", output: "Ergebnis", diisocyanates: "Diisocyanat-Messung", inquiry: "Ähnliches Projekt anfragen"
  }
};

const descriptions: Record<string, [string, string, string, string]> = {
  "lak-automotive-emise": ["Spray booths and ductwork in an industrial wet paint shop", "Spray booths", "Lackierkabinen und Lüftungskanäle einer industriellen Nasslackiererei", "Lackierkabinen"],
  "bps-emise": ["Cogeneration unit with exhaust piping at a biogas plant", "Cogeneration unit", "Blockheizkraftwerk mit Abgasleitung in einer Biogasanlage", "Blockheizkraftwerk"],
  "bps-serie-emise": ["Two cogeneration units with exhaust piping at a biogas plant", "Two cogeneration units", "Zwei Blockheizkraftwerke mit Abgasleitungen in einer Biogasanlage", "Zwei Blockheizkraftwerke"],
  "plyn-kotelna-emise": ["Equipment in a central wood biomass boiler plant", "Boiler plant equipment", "Technik einer zentralen Holzkesselanlage", "Kesseltechnik"],
  "hala-pp": ["Instruments on a tripod in a mould maintenance workshop at an automotive plant", "Thermal conditions in the mould workshop", "Messaufbau auf einem Stativ in der Formenwartung eines Automobilwerks", "Raumklimamessung in der Formenwartung"],
  "lakovna-diisokyanaty": ["Isocyanate sampling cassette used for workplace air measurements in a paint shop", "Sampling cassette", "Isocyanat-Probenahmekassette für die Messung der Arbeitsplatzluft in der Lackiererei", "Probenahmekassette"],
  "svarovna-pp": ["Sound level meter and machined metal parts on a workbench", "Sound level meter at the workstation", "Schallpegelmesser und bearbeitete Metallteile auf einer Werkbank", "Schallpegelmesser am Arbeitsplatz"],
  "kovovyroba-vibrace": ["Hands holding a bevelling tool with a vibration sensor attached", "Bevelling tool with vibration sensor", "Hände an einem Anfaswerkzeug mit Schwingungsaufnehmer", "Anfaswerkzeug mit Schwingungsaufnehmer"],
  "tcp-hluk": ["Outdoor unit of the heat pump under test beside the building wall", "Outdoor unit under test", "Untersuchte Außeneinheit einer Wärmepumpe an der Gebäudewand", "Untersuchte Außeneinheit"]
};

export function photoCopy<T extends {exampleId: string; alt: string; caption: string; region?: string}>(photo: T, locale: Locale) {
  if (locale === "cs") return photo;
  const [altEn, captionEn, altDe, captionDe] = descriptions[photo.exampleId];
  return {
    ...photo,
    alt: locale === "de" ? altDe : altEn,
    caption: locale === "de" ? captionDe + " · Projektfoto" : captionEn + " · Project photo",
    region: photo.region === "Jihočeský kraj" ? (locale === "de" ? "Südböhmen" : "South Bohemia") : photo.region
  };
}
