/** Skupiny příkladů zakázek na /reference — accordion jako u služeb a provozů. */

export type ReferenceExampleGroup = {
  id: string;
  title: string;
  intro: string;
  exampleIds: readonly string[];
};

export const referenceExampleGroups: ReferenceExampleGroup[] = [
  {
    id: "mereni-emisi",
    title: "Měření emisí",
    intro:
      "Kotelny, lakovny, bioplyn i kogenerace — protokoly pro plnění podmínek provozu a komunikaci s úřadem.",
    exampleIds: ["lak-automotive-emise", "bps-emise", "bps-serie-emise", "plyn-kotelna-emise", "emise-praskova-lakovna-vyduchy", "emise-spaliny-drevni-biomasa", "emise-tryskaci-zarizeni", "emise-kogenerace-bioplyn", "emise-rozprachova-susarna", "emise-odsavani-pilnice"]
  },
  {
    id: "osvetleni",
    title: "Osvětlení a kolaudace",
    intro: "Kde jsme měřili před instalací strojů, při vybavování prodejen a v provozu se sklady.",
    exampleIds: ["osvetleni-hala-kolaudace", "osvetleni-prodejna-tisku", "osvetleni-samoobsluha", "osvetleni-vyroba-sklady", "osvetleni-uceben", "denni-svetlo-vystavba"]
  },
  {
    id: "pracovni-prostredi",
    title: "Měření pracovního prostředí",
    intro: "Výrobní haly, svařovny a expozice na pracovištích — podklady pro KHS a kategorizaci prací.",
    exampleIds: ["lesni-provoz-hluk-vibrace", "hala-pp", "svarovna-pp", "lakovna-diisokyanaty", "kovovyroba-vibrace", "svarovani-vrtani-brouseni", "mikroklima-kontrola-odlitku", "tepelna-zatez-obsluha", "kovy-svarecske-dymy", "prasnost-vyrobni-ukony"]
  },
  {
    id: "hluk-akustika",
    title: "Hluk a akustika",
    intro: "Venkovní jednotky, VZT a technologie v okolí zástavby — měření i hlukové studie.",
    exampleIds: ["tcp-hluk", "hluk-cerpaci-stanice", "vzt-hluk-studie", "hluk-jednotka-zatizeni", "nepruzvucnost-strop-garaz", "hluk-predavaci-stanice"]
  },
  {
    id: "studie-posudky",
    title: "Studie a odborné posudky",
    intro: "Rozptyl, hluk a kombinované posouzení záměrů před povolovacím řízením.",
    exampleIds: ["rozptyl-recyklace", "terenni-upravy-studie", "rozptyl-kotelna", "kompost-studie"]
  },
  {
    id: "eia-povolovani",
    title: "EIA a povolovací řízení",
    intro: "Záměry v průmyslu, zemědělství i změny technologií — oznámení a přílohy pro úřad.",
    exampleIds: ["eia-lak", "slevarna-eia", "zjistovaci-zemedelstvi", "eia-recyklace-kovu", "ippc-bioodpad", "ippc-skladka", "povoleni-motorgenerator", "eia-uprava-bioplynu", "eia-upravy-staje"]
  },
  {
    id: "evidence-dokumentace",
    title: "Evidence a provozní dokumentace",
    intro: "Podaná hlášení ISPOP, kontrola emisních dat, provozní řády a dokumentace chemických směsí.",
    exampleIds: ["ispop-vice", "ispop-kotelna-obce", "provozni-rad-odpady", "ghg-overovani", "bezpecnostni-listy-smesi", "chemie-lepidla", "skoleni-chemie-smesi", "natery-listy-odbery", "provozni-rad-praskova-lakovna"]
  }
];
