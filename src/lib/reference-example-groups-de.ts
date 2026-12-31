/** Reference page example groups — accordion like services and industries. */

import type { ReferenceExampleGroup } from "@/lib/reference-example-groups";

export const referenceExampleGroupsEn: ReferenceExampleGroup[] = [
  {
    id: "mereni-emisi",
    title: "Emissionsmessungen",
    intro:
      "Kesselanlagen, Lackierereien, Biogas und Kraft-Wärme-Kopplung – Berichte zur Einhaltung und Kommunikation mit Behörden.",
    exampleIds: ["lak-automotive-emise", "bps-emise", "bps-serie-emise", "plyn-kotelna-emise", "emise-praskova-lakovna-vyduchy", "emise-spaliny-drevni-biomasa", "emise-tryskaci-zarizeni", "emise-kogenerace-bioplyn", "emise-rozprachova-susarna", "emise-odsavani-pilnice"]
  },
  {
    id: "osvetleni",
    title: "Beleuchtung und Nutzungsfreigabe",
    intro: "Messungen in neuen Hallen, im Einzelhandel und im Lager.",
    exampleIds: ["osvetleni-hala-kolaudace", "osvetleni-prodejna-tisku", "osvetleni-samoobsluha", "osvetleni-vyroba-sklady", "osvetleni-uceben", "denni-svetlo-vystavba"]
  },
  {
    id: "pracovni-prostredi",
    title: "Messungen der Arbeitsplatzumgebung",
    intro: "Produktionshallen, Schweißereien und Exposition am Arbeitsplatz – unterstützende Dokumentation für KHS und Arbeitsplatzkategorisierung.",
    exampleIds: ["lesni-provoz-hluk-vibrace", "hala-pp", "svarovna-pp", "lakovna-diisokyanaty", "kovovyroba-vibrace", "svarovani-vrtani-brouseni", "mikroklima-kontrola-odlitku", "tepelna-zatez-obsluha", "kovy-svarecske-dymy", "prasnost-vyrobni-ukony"]
  },
  {
    id: "hluk-akustika",
    title: "Lärm und Akustik",
    intro: "Außengeräte, HVAC und Technik in der Nähe von Wohngebieten – Messungen und Lärmstudien.",
    exampleIds: ["tcp-hluk", "hluk-cerpaci-stanice", "vzt-hluk-studie", "hluk-jednotka-zatizeni", "nepruzvucnost-strop-garaz", "hluk-predavaci-stanice"]
  },
  {
    id: "studie-posudky",
    title: "Studien und Gutachten",
    intro: "Streuung, Lärm und kombinierte Bewertung von Projekten vor Genehmigungsverfahren.",
    exampleIds: ["rozptyl-recyklace", "terenni-upravy-studie", "rozptyl-kotelna", "kompost-studie"]
  },
  {
    id: "eia-povolovani",
    title: "UVP und Genehmigung",
    intro: "Industrielle und landwirtschaftliche Projekte und Technologieänderungen – Meldungen und Anhänge für Behörden.",
    exampleIds: ["eia-lak", "slevarna-eia", "zjistovaci-zemedelstvi", "eia-recyklace-kovu", "ippc-bioodpad", "ippc-skladka", "povoleni-motorgenerator", "eia-uprava-bioplynu", "eia-upravy-staje"]
  },
  {
    id: "evidence-dokumentace",
    title: "Aufzeichnungen und Betriebsdokumentation",
    intro: "ISPOP-, Treibhausgas- und Betriebsregeln, wenn sich Kapazität oder betriebliche Verpflichtungen ändern.",
    exampleIds: ["ispop-vice", "ispop-kotelna-obce", "provozni-rad-odpady", "ghg-overovani", "bezpecnostni-listy-smesi", "chemie-lepidla", "skoleni-chemie-smesi", "natery-listy-odbery", "provozni-rad-praskova-lakovna"]
  }
];
