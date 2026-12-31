/** Reference page example groups — accordion like services and industries. */

import type { ReferenceExampleGroup } from "@/lib/reference-example-groups";

export const referenceExampleGroupsEn: ReferenceExampleGroup[] = [
  {
    id: "mereni-emisi",
    title: "Emission measurements",
    intro:
      "Boiler plants, paint shops, biogas and cogeneration — reports for compliance and communication with authorities.",
    exampleIds: ["lak-automotive-emise", "bps-emise", "bps-serie-emise", "plyn-kotelna-emise", "emise-praskova-lakovna-vyduchy", "emise-spaliny-drevni-biomasa", "emise-tryskaci-zarizeni", "emise-kogenerace-bioplyn", "emise-rozprachova-susarna", "emise-odsavani-pilnice"]
  },
  {
    id: "osvetleni",
    title: "Lighting and occupancy approval",
    intro: "Measurements in new production halls, shops and warehouses.",
    exampleIds: ["osvetleni-hala-kolaudace", "osvetleni-prodejna-tisku", "osvetleni-samoobsluha", "osvetleni-vyroba-sklady", "osvetleni-uceben", "denni-svetlo-vystavba"]
  },
  {
    id: "pracovni-prostredi",
    title: "Workplace environment measurements",
    intro: "Production halls, welding shops and workplace exposure — supporting documentation for KHS and job categorisation.",
    exampleIds: ["lesni-provoz-hluk-vibrace", "hala-pp", "svarovna-pp", "lakovna-diisokyanaty", "kovovyroba-vibrace", "svarovani-vrtani-brouseni", "mikroklima-kontrola-odlitku", "tepelna-zatez-obsluha", "kovy-svarecske-dymy", "prasnost-vyrobni-ukony"]
  },
  {
    id: "hluk-akustika",
    title: "Noise and acoustics",
    intro: "Outdoor units, HVAC and technology near residential areas — measurements and noise studies.",
    exampleIds: ["tcp-hluk", "hluk-cerpaci-stanice", "vzt-hluk-studie", "hluk-jednotka-zatizeni", "nepruzvucnost-strop-garaz", "hluk-predavaci-stanice"]
  },
  {
    id: "studie-posudky",
    title: "Studies and expert reports",
    intro: "Dispersion, noise and combined assessment of projects before permitting proceedings.",
    exampleIds: ["rozptyl-recyklace", "terenni-upravy-studie", "rozptyl-kotelna", "kompost-studie"]
  },
  {
    id: "eia-povolovani",
    title: "EIA and permitting",
    intro: "Industrial and agricultural projects and technology changes — notifications and annexes for authorities.",
    exampleIds: ["eia-lak", "slevarna-eia", "zjistovaci-zemedelstvi", "eia-recyklace-kovu", "ippc-bioodpad", "ippc-skladka", "povoleni-motorgenerator", "eia-uprava-bioplynu", "eia-upravy-staje"]
  },
  {
    id: "evidence-dokumentace",
    title: "Records and operating documentation",
    intro: "ISPOP, GHG and operating rules when capacity or operational obligations change.",
    exampleIds: ["ispop-vice", "ispop-kotelna-obce", "provozni-rad-odpady", "ghg-overovani", "bezpecnostni-listy-smesi", "chemie-lepidla", "skoleni-chemie-smesi", "natery-listy-odbery", "provozni-rad-praskova-lakovna"]
  }
];
