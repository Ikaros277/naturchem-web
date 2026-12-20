import { questions as baseQuestions, readGuidePath as readPath, type Question } from "./questions";
import { annualEntry, annualQuestions, annualResults } from "./annual";
import { results as original, type Guidance, type sources as sourceList } from "./results";
import { extendSituations } from "./situations";

// Extend a topic at its old fragment. No permit contents or user-entered data go into the URL.
export const questions: Record<string, Question> = { ...baseQuestions };
export const results: Record<string, Guidance> = { ...original };
export const readGuidePath = (hash: string) => readPath(hash, questions);

type Branch = [id: string, label: string, guidance: Partial<Guidance> | string, note?: string];
function refine(key: string, title: string, help: string, branches: Branch[], base = original[key]) {
  delete results[key];
  questions[key] = {
    title,
    help,
    options: branches.map(([id, label, content, note]) => {
      if (typeof content === "string") return { label, next: content, note };
      const next = key + "-" + id;
      results[next] = { ...base, ...content };
      return { next, label, note };
    }),
  };
}

const trial: Partial<Guidance> = {
  title: "Pracoviště ve zkušebním provozu stavby",
  answer: "Za těchto podmínek se práce do kategorie nezařazuje",
  rule: "Výjimka podle § 37 odst. 1 platí pro práce na pracovištích staveb prozatímně užívaných ke zkušebnímu provozu, který nepřekročí jeden rok. Samotné zkoušení nového stroje v běžném provozu nestačí.",
  duties: [
    ["Bezpečnost práce", "Rizika pro zaměstnance dál vyhodnocujte a zajistěte potřebná ochranná opatření."],
    [
      "Podmínky stavby",
      "Zkontrolujte požadované zkoušky a měření v rozhodnutí o zkušebním provozu. Výjimka z kategorizace tyto požadavky neruší.",
    ],
  ],
  action:
    "Před prodloužením zkušebního provozu nebo přechodem na běžný provoz ověřte další postup u krajské hygienické stanice (KHS).",
  docs: "Rozhodnutí o zkušebním provozu, dobu jeho trvání, seznam pracovišť a požadavky na měření.",
  offer: "Projdeme požadavky na měření pro stavbu i pro pracoviště a navrhneme jejich načasování.",
  service: "hala",
  contactLabel: "Probrat měření ve zkušebním provozu",
  sources: ["category", "risk", "building"],
};
const unknown: Partial<Guidance> = {
  title: "Ověření režimu pracoviště",
  answer: "Nejdřív ověřte, jak je povoleno užívání stavby",
  rule: "Výjimka z kategorizace se týká pracovišť staveb prozatímně užívaných ke zkušebnímu provozu nejvýše na jeden rok. Ze samotného názvu „zkušební výroba“ to nepoznáte.",
  action:
    "Podívejte se do rozhodnutí o užívání stavby. Pokud práce už probíhá, ověřte režim bez odkladu s krajskou hygienickou stanicí. Mezitím zajistěte vyhodnocení rizik a ochranu pracovníků.",
  docs: "Rozhodnutí stavebního úřadu, datum zahájení práce a popis provozu.",
  offer: "Pomůžeme rozlišit měření pro stavbu a pro jednotlivé profese.",
  service: "prace",
  contactLabel: "Probrat rozsah měření",
  sources: ["category", "risk"],
};
const scope: Branch[] = [
  ["zkusebni", "Stavbu prozatímně užíváme ke zkušebnímu provozu nejvýše na rok", trial],
  ["overit", "Nevíme, zda pro naše pracoviště platí výjimka", unknown],
];
const scopeHelp = "Běžný provoz zahrnuje i zkoušení nového stroje nebo linky na stávajícím pracovišti.";
const normal = "Běžný provoz";
const filing: Guidance["duties"] = [
  ["Práce a směna", "Uveďte práci, název a umístění pracoviště, délku směny a případné střídání směn."],
  [
    "Expozice a ochrana",
    "Doplňte výsledky a dobu expozice pro každý rozhodující faktor v charakteristické směně, počet zaměstnanců včetně počtu žen a přijatá opatření.",
  ],
];
for (const key of ["kategorieDva", "kategorieTri"]) {
  const standard: Partial<Guidance> = {
    duties: filing,
    action: key === "kategorieDva"
      ? "K oznámení přiložte příslušné protokoly podle § 38. Tento postup platí pro běžnou druhou kategorii, nikoli pro práci, o jejíž rizikovosti rozhodla hygiena."
      : "V žádosti také navrhněte kategorii práce a přiložte příslušné protokoly podle § 38.",
    docs: "Datum zahájení práce, přehled směn a pracovníků, hodnocení jednotlivých faktorů a protokoly.",
    sources: ["category", "factors", key === "kategorieDva" ? "second" : "higher"],
    contactLabel: "Ověřit rozsah měření",
  };
  refine(key, "Co potřebujete před podáním na hygienu?", "Porovnejte výsledky s činnostmi, které zaměstnanci během směny skutečně vykonávají.", [
    ["bezny", "Chci zkontrolovat náležitosti podání", standard],
    ["chybi", "Část podkladů nám chybí", {
      ...standard,
      action: "Ke každé činnosti přiřaďte dostupné výsledky a označte, co dosud nebylo posouzeno. Chybějící podklady začněte řešit hned. Pokud se blíží lhůta, projednejte postup přímo s hygienickou stanicí. " + standard.action,
      docs: "Datum zahájení práce, přehled činností, dosavadní hodnocení a seznam chybějících podkladů.",
      contactLabel: "Domluvit doplnění podkladů"
    }],
    ...scope
  ]);
}

for (const key of ["kategorieZmena", "teploZmena"]) {
  const base = original[key];
  refine(key, "Co se při práci změnilo?", "Porovnejte původní směnu s tím, co lidé dělají dnes.", [
    ["technologie", "Zařízení, materiály nebo pracovní postup", {
      action: "Popište novou operaci, používané materiály a ochranná opatření. " + base.action
    }],
    ["doba", "Délka práce nebo střídání stanovišť", {
      action: "U každého stanoviště zapište původní a současnou dobu práce v průběhu směny. " + base.action
    }],
    ["bezny", "Jiná změna nebo více změn současně", {}],
    ...scope
  ]);
}

const nextStep: Guidance["duties"] = [
  [
    "Druhá kategorie",
    "V běžném režimu zařaďte novou práci do 30 kalendářních dnů od zahájení jejího výkonu. Potom ji neprodleně oznamte příslušnému orgánu ochrany veřejného zdraví, zpravidla KHS.",
  ],
  [
    "Třetí nebo čtvrtá",
    "Do 30 kalendářních dnů od zahájení výkonu práce podejte žádost o zařazení. Rozhoduje příslušný orgán ochrany veřejného zdraví.",
  ],
  [
    "První kategorie",
    "Ostatní práce, které po hodnocení nespadají do vyšší kategorie, se považují za práce první kategorie.",
  ],
];
const newWork: Partial<Guidance> = {
  duties: nextStep,
  dutiesTitle: "Postup podle výsledné kategorie",
  sources: ["category", "factors", "second", "higher"],
  contactLabel: "Domluvit měření pro kategorizaci"
};
refine("kategorieNova", "Začali už zaměstnanci novou práci vykonávat?",
  "Rozhoduje začátek konkrétní práce. Může jít třeba o obsluhu pece ve slévárně nebo pájení desek plošných spojů ve stávající výrobě.", [
    ["priprava", "Ne, práci teprve připravujeme", {
      ...newWork,
      answer: "Připravte popis směny a domluvte termín hodnocení",
      rule: "Pro zařazení práce je důležité, co zaměstnanci skutečně dělají a jak dlouho. Lhůty u nové práce v běžném provozu se počítají od zahájení jejího výkonu.",
      action: "Rozepište plánované úkony, stroje a materiály. Například u pájení uveďte i případné čištění desek a způsob odsávání. S měřením počítejte na dobu, kdy směna odpovídá obvyklé práci.",
      docs: "Plánovaný začátek práce, popis profesí a směn, délku úkonů, seznam zařízení a používaných látek.",
      offer: "Podle popisu práce navrhneme, co bude třeba změřit a kdy bude provoz pro měření připravený."
    }],
    ["bezi", "Ano, práci už vykonávají", {
      ...newWork,
      answer: "Ověřte datum první směny a rozsah hodnocení",
      rule: "Pro lhůtu v běžném provozu je rozhodující den, kdy zaměstnanci začali práci vykonávat. Datum vystavení protokolu ji neurčuje.",
      action: "Zapište, které úkony pracovník během směny střídá a jak dlouho trvají. Ve slévárně může jít například o práci u pece, odlévání a začišťování odlitků. Porovnejte je s dostupnými výsledky. Pokud lhůta už uplynula, řešte podání bez odkladu s hygienickou stanicí.",
      offer: "Projdeme dostupné výsledky, vybereme činnosti k doměření a připravíme protokoly pro kategorizaci."
    }],
    ["bezny", "Přesné datum zatím neznám", {
      ...newWork,
      rule: "Zjistěte, zda a odkdy lidé práci vykonávají. U nové práce v běžném provozu od tohoto dne počítáte lhůtu pro zařazení nebo podání žádosti."
    }],
    ...scope
  ]);
const change: Guidance["duties"] = [
  [
    "Z první do druhé",
    "Při změně odůvodňující běžnou druhou kategorii práci zařaďte do 30 kalendářních dnů od změny a neprodleně ji oznamte hygieně.",
  ],
  [
    "Riziková práce",
    "Ovlivní-li změna zařazení do druhé rizikové, třetí nebo čtvrté kategorie, podejte bezodkladně žádost hygieně. O vyřazení z rizikových prací rozhoduje hygiena.",
  ],
];

for (const key of [
  "hlukPrace",
  "ruce",
  "telo",
  "stanoviste",
  "oboji",
  "prach",
  "vypary",
  "iso",
  "chlad",
  "teploBez",
  "teploTeplomer",
  "teploVenku",
  "teploVenkovniProtokol",
  "teploProtokol",
  "stridani",
  "posouzeni",
  "kategorieSoubeh",
]) {
  const sources: Guidance["sources"] = [
    ...new Set<keyof typeof sourceList>([...original[key].sources, "category", "factors", "risk"]),
  ];
  const knownReport = key === "teploProtokol" || key === "teploVenkovniProtokol";
  const noReport = ["teploBez", "teploTeplomer", "teploVenku"].includes(key);
  const checkReport: Partial<Guidance> = {
    answer: "Ověřte, zda protokol odpovídá dnešní směně",
    dutiesTitle: "Porovnání s původním měřením",
    duties: [
      ["Rozsah měření", "Porovnejte měřené činnosti, délku expozice, zařízení a používané materiály se současným stavem."],
      ["Termín kontroly", "Máte-li rozhodnutí hygieny, vyhledejte v něm podmínky pro danou práci. Samotné datum protokolu další termín neurčuje."]
    ],
    docs: "Poslední protokol bez osobních údajů, případné rozhodnutí hygieny a přehled změn od měření.",
    offer: "Porovnáme výsledky s dnešním provozem. Pokud některá činnost v protokolu chybí, navrhneme cílené doplnění.",
    contactLabel: "Probrat stávající protokol",
    sources
  };
  const resultOption: Branch[] = noReport || key === "teploProtokol" ? [] : [
    ["hotovo", "Máme výsledky pro novou práci", "vysledekPrace"]
  ];
  const reportOption: Branch[] = noReport || knownReport ? [] : [
    ["protokol", "Máme protokol a chceme ověřit, zda ještě odpovídá provozu", checkReport]
  ];
  refine(
    key,
    "V jaké fázi je tato práce?",
    "Výsledek měření jednoho faktoru se může lišit od kategorie celé práce.",
    [
      [
        "nova",
        "Zavádíme novou práci, kategorii ještě neznáme",
        { duties: nextStep, dutiesTitle: "Jak postupovat podle výsledné kategorie", sources },
        "Nová profese nebo činnost v běžném provozu",
      ],
      [
        "zmena",
        "Měníme podmínky už zařazené práce",
        {
          duties: change,
          dutiesTitle: "Kdy změnu řešit s hygienou",
          offer: "Projdeme s Vámi, co se na pracovišti změnilo. Navrhneme, která měření doplnit a které dosavadní výsledky lze využít.",
          contactLabel: "Posoudit změnu pracoviště",
          sources: [...sources, "categoryChange"],
        },
      ],
      ...resultOption,
      ...reportOption,
      [
        "kontrola",
        knownReport ? "Potřebujeme prověřit současný stav podle protokolu" : "Práce už běží a potřebujeme posoudit současné podmínky",
        knownReport ? checkReport : {
          dutiesTitle: "Kontrola stávajícího pracoviště",
          duties: [
            ["Průběh směny", "U jednotlivých činností uveďte dobu expozice, používané vybavení a materiály."],
            ["Kde hledat termín", "Pokud máte rozhodnutí hygieny, zkontrolujte podmínky a termíny pro konkrétní práci."],
            ["Změny v provozu", "Při změně podmínek prověřte dopad na zařazení práce."]
          ],
          sources,
          contactLabel: "Probrat stávající pracoviště"
        }
      ],
      [
        "stavba",
        "Stavbu prozatímně užíváme ke zkušebnímu provozu nejvýše na rok",
        trial,
        "Rozhoduje režim užívání stavby.",
      ],
      ["overit", "Nevíme, zda pro naše pracoviště platí výjimka", unknown],
      [
        "rizika",
        "Potřebujeme posoudit riziko, zařazení zatím neřešíme",
        {
          duties: [
            [
              "Jako zaměstnavatel",
              "Vyhodnoťte rizika při skutečných pracovních úkonech. Podle výsledků přijměte ochranná opatření a ověřujte jejich účinnost.",
            ],
          ],
          sources,
        },
      ],
    ],
  );
}

for (const key of ["zaverTeplo", "kategorieVic"]) {
  questions[key] = {
    ...baseQuestions[key],
    options: [
      ...baseQuestions[key].options,
      { next: "prvni", label: "U nové práce vychází první kategorie po posouzení všech faktorů" },
      { next: key === "zaverTeplo" ? "teploProtokol-kontrola" : "kategorieSoubeh-kontrola",
        label: "Kontrolujeme současný stav už zařazené práce" }
    ]
  };
}

questions.vysledekPrace = {
  title: "Jak vyšlo hodnocení celé nové práce?",
  options: [
    { label: "První kategorie", next: "prvni" },
    { label: "Druhá kategorie bez rozhodnutí o rizikovosti", next: "kategorieDva" },
    { label: "Navrhujeme třetí nebo čtvrtou kategorii", next: "kategorieTri" },
    { label: "Výslednou kategorii zatím neznáme", next: "kategorieNova" },
  ],
};
refine(
  "prvni",
  "Které pracoviště posuzujete?",
  scopeHelp,
  [
    [
      "bezny",
      normal,
      {
        title: "Práce v první kategorii",
        answer: "Pro první kategorii se běžné oznámení nepodává",
        rule: "Pokud jste posoudili všechny rozhodující faktory a práce nespadá do vyšší kategorie, považuje se za práci kategorie první. Nadále vyhodnocujte rizika a chraňte zaměstnance.",
        action:
          "Uložte podklady k hodnocení. Při změně technologie, používaných látek nebo délky expozice se k němu vraťte.",
        docs: "Popis směny, výsledky hodnocení, datum a přijatá opatření.",
        offer:
          "Jestliže hodnocení odpovídá provozu a žádný rozhodující faktor nechybí, kvůli samotnému oznámení další měření neobjednávejte.",
        service: undefined,
        sources: ["risk", "category", "factors"],
      },
    ],
    ...scope,
  ],
  original.kategorieNova,
);

refine(
  "hlukObcan",
  "Co Vám teď nejvíc pomůže?",
  "Pro podnět na hygienu nepotřebujete nejprve objednat soukromé měření.",
  [
    [
      "podnet",
      "Chci upozornit hygienu na hluk u domu nebo v bytě",
      {
        service: undefined,
        action:
          "Do podnětu napište například: „V ložnici na straně do dvora slyšíme v noci opakované hučení. Začíná při spuštění venkovní jednotky naproti oknu.“ Popis upravte podle skutečnosti a přidejte místo, data a časy.",
        offer:
          "Začněte podnětem na krajskou hygienickou stanici podle místa, kde Vás hluk ruší. Můžete jí také sdělit, kdy bývá zařízení v chodu.",
      },
    ],
    [
      "vlastni",
      "Potřebuji vlastní podklad pro jednání s provozovatelem",
      {
        answer: "Naplánujte měření na dobu, kdy je zařízení v chodu",
        rule: "Předem si ujasněte, komu chcete výsledek předložit a jaký podklad potřebuje. Dodržení hygienických limitů v chráněných prostorech zajišťuje provozovatel zdroje.",
        action:
          "Zaznamenejte časy, kdy zvuk vzniká a kdy utichne. Pokud je to možné, domluvte také krátké vypnutí zařízení pro porovnání s hlukem v okolí.",
      },
    ],
    ["neznam", "Zvuk se objevuje nepravidelně a zdrojem si nejsem jistý", "hlukNejasny"],
  ],
);

refine(
  "mereni",
  "V jaké fázi je měření emisí?",
  "",
  [
    [
      "potreba",
      "Nevím, zda musíme měřit, nebo stačí výpočet",
      "zdroj",
      "Vyberte činnost nebo zadejte kód zdroje",
    ],
    [
      "plan",
      "Jak ohlásit termín povinného měření?",
      {
        answer: "Termín ohlaste nejméně 5 pracovních dní před měřením",
        rule: "Jako provozovatel hlásíte termín přes ISPOP. Provozovna musí být před podáním registrovaná v CRŽP.",
        airGuide: false,
        dutiesTitle: "Kdo co hlásí",
        duties: [
          [
            "Provozovatel",
            "Podejte formulář F_OVZ_TERM_JME. Samotná objednávka měření ohlášení nenahradí.",
          ],
          [
            "Autorizovaná osoba",
            "Údaje z protokolu ohlásí přes ISPOP do 60 dnů od měření. Termín předání protokolu si s ní domluvte zvlášť.",
          ],
        ],
        action:
          "Vyberte den, kdy zařízení poběží v požadovaném režimu. Dohodněte, kdo za Vaši firmu hlášení podá, a zkontrolujte stav podání v ISPOP.",
        docs: "Identifikátor provozovny, zdroj, výduchy, měřené látky, údaje o autorizované osobě a navržený termín.",
        offer: "Domluvíme s Vámi termín podle plánu výroby, upřesníme údaje pro hlášení a provedeme autorizované měření emisí.",
        contactLabel: "Domluvit měření emisí",
        sources: ["measurement", "ispopJme", "ispopTerm", "protocol"],
      },
    ],
    [
      "posun",
      "Předem víme o změně nebo zrušení termínu",
      {
        title: "Změna termínu jednorázového měření",
        answer: "V ISPOP nejprve zrušte původní termín",
        dutiesTitle: "Postup v ISPOP",
        rule: "Při předem předvídatelné změně nebo zrušení ohlaste jako provozovatel změnu přes ISPOP nejméně 1 pracovní den před původním termínem.",
        duties: [
          [
            "Původní termín",
            "K původnímu podání F_OVZ_TERM_JME odešlete doplněné hlášení se zrušením termínu.",
          ],
          [
            "Náhradní termín",
            "Pro nový den podejte samostatné řádné hlášení nejméně 5 pracovních dní před měřením.",
          ],
        ],
        action:
          "Pokud máte měření objednané u nás, dejte nám o změně vědět hned, abychom upravili plán výjezdu. V ISPOP si uschovejte potvrzení o podání.",
        docs: "Číslo podání, zdroj, původní termín, důvod změny a případný náhradní den.",
        offer: "Domluvíme s Vámi náhradní měření s ohledem na režim zdroje a čas pro ohlášení.",
        contactLabel: "Probrat náhradní termín",
        airGuide: false,
        sources: ["measurement", "ispopJme", "ispopTerm"],
      },
    ],
    [
      "porucha",
      "Náhlá porucha znemožnila měření",
      {
        title: "Neplánovaná odstávka před měřením",
        answer: "Zaznamenejte čas a důvod výpadku",
        rule: "Lhůta jednoho pracovního dne se vztahuje na předvídatelné změny. U náhlé poruchy si bez odkladu ověřte postup u České inspekce životního prostředí.",
        action: "Informujte ihned toho, kdo má měření provést. Připravte původní hlášení a záznam o poruše. Nový termín ohlaste přes ISPOP nejméně 5 pracovních dní před měřením.",
        docs: "Číslo původního hlášení, čas odstávky, postižené zařízení a předpokládané obnovení provozu.",
        offer: "Pokud máte výjezd domluvený s námi, zavolejte nám. Náhradní termín zvolíme podle obnovení výroby a času potřebného k ohlášení.",
        contactLabel: "Probrat náhradní měření",
        airGuide: false,
        sources: ["measurement", "ispopJme", "ispopTerm"],
      },
    ],
    [
      "protokol",
      "Měření proběhlo. Kdo hlásí výsledek?",
      {
        title: "Protokol z jednorázového měření",
        answer: "Údaje z protokolu hlásí autorizovaná osoba",
        rule: "U povinného jednorázového měření hlásí autorizovaná osoba údaje z protokolu přes ISPOP formulářem F_OVZ_JME do 60 dnů od měření. Tato lhůta neurčuje, kdy Vám má dodat protokol.",
        action:
          "S osobou, která měření provedla, si potvrďte termín předání protokolu. Pokud už protokol máte, porovnejte seznam výduchů a látek se zadáním.",
        docs: "Datum měření, identifikace zdroje, ohlášení termínu a dostupné výsledky.",
        offer: "Pokud jsme u Vás měřili my, projdeme s Vámi výsledky a jejich využití pro provozní evidenci.",
        contactLabel: "Probrat výsledky měření",
        airGuide: false,
        sources: ["protocol", "ispopJme", "operator"],
      },
    ],
    ["vysledky", "Máme protokol a potřebujeme vysvětlit výsledky", {
      title: "Vyhodnocení protokolu o emisích",
      answer: "Porovnejte výsledky pro každý výduch zvlášť",
      rule: "U každé látky zkontrolujte jednotku, vztažné podmínky a provozní režim. U dvou výduchů stejné linky se podmínky mohou lišit.",
      action: "Označte konkrétní řádek protokolu a odpovídající podmínku rozhodnutí, pokud ji máte. Při nejasnostech si nechte vysvětlit způsob vyhodnocení od zpracovatele protokolu.",
      docs: "Protokol s výsledky, popis provozu během měření a případné rozhodnutí včetně změn.",
      offer: "Vysvětlíme Vám vyhodnocení našeho protokolu a ukážeme, které údaje využijete v provozní evidenci.",
      contactLabel: "Probrat výsledky měření",
      airGuide: false,
      sources: ["operator", "terms", "decree"]
    }],
    ["evidence", "Potřebujeme roční hlášení provozní evidence", "evidence"],
  ],
);

refine(
  "podlimit",
  "Dosáhne nový záměr alespoň čtvrtiny příslušného limitu?",
  "Uvažujte stejnou jednotku jako v příloze č. 1. Při limitu 100 jednotek začíná čtvrtina přesně na 25. Jde o příklad, ne o limit Vaší činnosti.",
  [
    ["ano", "Ano, alespoň 25 %, ale méně než celý limit", "uzemi"],
    ["mene", "Méně než 25 %", "jineVlivy"],
    ["nejiste", "Nevím, jakou položku nebo kapacitu použít", "eiaNovy"],
  ],
  original.eiaMaly,
);

questions.uzemi = {
  title: "Zasahuje záměr do zvláště chráněného území nebo jeho ochranného pásma?",
  help: "Zkontrolujte umístění celého záměru včetně souvisejících staveb. Lokality Natura 2000 se posuzují i samostatně.",
  options: [
    { label: "Ano", next: "uzemiAno" },
    { label: "Ne, mám ověřeno", next: "jineVlivy" },
    { label: "Nemám ověřené hranice", next: "eiaMaly" },
  ],
};
results.uzemiAno = {
  ...original.eiaMaly,
  title: "Podlimitní záměr v chráněném území nebo ochranném pásmu",
  answer: "Připravte podklady pro zjišťovací řízení",
  rule: "Podle odpovědí nový podlimitní záměr dosahuje alespoň 25 % příslušného limitu a leží v uvedeném území nebo pásmu. Podle § 4 odst. 1 písm. d) se ve zjišťovacím řízení rozhodne, zda bude potřeba další posouzení EIA.",
  action:
    "Ověřte s příslušným úřadem zařazení a připravte oznámení podle § 6. Prověřte také možné vlivy na evropsky významné lokality a ptačí oblasti.",
  offer: "Prověříme kapacitu a umístění záměru a připravíme oznámení včetně potřebných odborných příloh.",
};

questions.jineVlivy = {
  title: "Máte stanovisko k možnému vlivu na lokality Natura 2000?",
  help: "Vliv se může projevit i mimo hranice lokality. Hledejte vyjádření k evropsky významným lokalitám a ptačím oblastem.",
  options: [
    { label: "Orgán ochrany přírody významný vliv nevyloučil", next: "natura" },
    { label: "Významný vliv byl pro tento návrh vyloučen", next: "podPrahem" },
    { label: "Stanovisko nemám nebo mu nerozumím", next: "eiaMaly" },
  ],
};
results.natura = {
  ...original.eiaMaly,
  title: "Záměr s možným vlivem na lokality Natura 2000",
  answer: "Vyjděte ze stanoviska orgánu ochrany přírody",
  rule: "Pokud podle stanoviska může záměr významně ovlivnit chráněnou lokalitu nebo ptačí oblast, zajistěte posouzení osobou se zvláštní autorizací. Jeho závěry zapracujte do oznámení a posouzení přiložte.",
  action:
    "Ověřte, zda stanovisko pokrývá aktuální varianty i souběh s dalšími projekty. S příslušným úřadem projděte požadavky na varianty a další postup podle § 6 odst. 4.",
  docs: "Stanovisko orgánu ochrany přírody, popis záměru, mapu zásahů a varianty projektu.",
  offer:
    "Projdeme požadavky na oznámení EIA. Samostatně si ověřte zvláštní autorizaci zpracovatele posouzení Natura 2000.",
  service: "eia",
  contactLabel: "Probrat podklady pro EIA",
};
results.podPrahem = {
  title: "Nový podlimitní záměr",
  answer: "Z tohoto bodu povinnost zjišťovacího řízení nevyplývá",
  rule: "Pro § 4 odst. 1 písm. d) musí být současně splněna hranice alespoň 25 % limitu i umístění ve zvláště chráněném území nebo jeho ochranném pásmu. Podle odpovědí alespoň jedna podmínka chybí.",
  action:
    "Ověřte, že záměr jako celek nespadá pod jinou položku přílohy č. 1. Pro změnu stávajícího záměru platí odlišná pravidla. Další povolení posuzujte zvlášť.",
  docs: "Položky přílohy č. 1, výpočet kapacity, zákres umístění a stanovisko k aktuálnímu návrhu.",
  offer:
    "Pokud máte více navazujících činností, vyjasněte nejprve jejich společné zařazení s příslušným úřadem.",
  sources: ["scope", "annex", "eia"],
};

refine(
  "diisoKurz",
  "Kolik diisokyanátů obsahuje používaný výrobek?",
  "Pro průmyslové a profesionální použití se posuzuje hmotnostní podíl v látce nebo směsi, včetně součtu více diisokyanátů. Nejde o koncentraci ve vzduchu.",
  [
    [
      "ano",
      "Alespoň 0,1 % hmotnosti",
      {
        title: "Školení pro práci s diisokyanáty",
        answer: "Školení zajistěte před zahájením práce",
        rule: "Podle položky 74 přílohy XVII nařízení REACH musí pracovníci před použitím úspěšně absolvovat školení odpovídající způsobu práce. Zahrňte i osoby, které na práci dohlížejí.",
        duties: [
          [
            "Doklad a obnova",
            "Zaměstnavatel nebo OSVČ doloží úspěšné absolvování. Školení obnovujte nejméně jednou za pět let.",
          ],
        ],
        action:
          "Podle činnosti vyberte odpovídající úroveň školení. Zvlášť zhodnoťte expozici při práci. Protokol o měření školení nenahrazuje.",
        docs: "Bezpečnostní list, popis aplikace a doklady o školení včetně data a rozsahu.",
        service: "iso",
        contactLabel: "Probrat měření expozice",
        offer:
          "Projdeme používané výrobky a navrhneme měření expozice při práci. Pro samotné školení ověřte odbornost školitele podle REACH.",
        sources: ["diiso", "risk", "substances"],
      },
    ],
    [
      "ne",
      "Prokazatelně méně než 0,1 % i v součtu",
      {
        title: "Použití směsi pod koncentrační hranicí",
        answer: "Tato směs sama zvláštní školení podle položky 74 nevyžaduje",
        rule: "Při obsahu pod 0,1 % hmotnosti jednotlivě i v součtu se na toto použití nevztahuje uvedený požadavek na školení k diisokyanátům. Běžné školení o rizicích práce tím neodpadá.",
        action:
          "Posuďte také ostatní výrobky, například samostatné tužidlo. Výsledek pro jednu směs nelze použít na všechny složky.",
        docs: "Seznam výrobků a informace od dodavatelů ke složení.",
        service: undefined,
        offer: "Při změně výrobku ověřte obsah znovu. Měření vzduchu Vám hmotnostní podíl ve výrobku neurčí.",
      },
    ],
    [
      "neznam",
      "Nevím, údaj chybí nebo je uvedeno rozpětí",
      {
        title: "Obsah diisokyanátů ve výrobku",
        answer: "Vyžádejte si potvrzení od dodavatele",
        rule: "Pokud uvedené rozpětí zahrnuje hranici 0,1 % hmotnosti, nelze z něj potvrdit výjimku ze školení. Rozhoduje i součet jednotlivých diisokyanátů.",
        action:
          "Před použitím ověřte s dodavatelem, zda směs spadá pod položku 74 přílohy XVII REACH. Podle způsobu aplikace prověřte potřebnou úroveň školení.",
        docs: "Název výrobku, etiketa, bezpečnostní list a popis aplikace.",
        offer: "Pomůžeme Vám projít údaje o používaných látkách a podklady pro hodnocení rizika.",
        service: "chemie",
      },
    ],
  ],
  original.skoleni,
);

// Entry by customer situation. Reuse subject decisions rather than copying legal rules.
// A request for noise documentation need not originate in a complaint.
results.hlukOpatreni = {
  title: "Kontrola po protihlukové úpravě",
  answer: "Porovnejte podmínky před úpravou a po ní",
  rule: "Pokud při druhém měření běží méně strojů nebo se měří jinde, rozdíl ve výsledcích může mít jinou příčinu než samotná úprava.",
  action: "V původním protokolu vyhledejte měřicí místa, dobu a režim provozu. Jestli původní měření nemáte, ujasněte si, zda potřebujete doložit současný stav, nebo účinek konkrétního opatření.",
  docs: "Popis úpravy, polohu zdroje a dotčených domů, provozní časy a případný původní protokol.",
  offer: "Prověříme, co lze s původním měřením porovnat, a navrhneme kontrolní měření hluku.",
  service: "hluk", contactLabel: "Probrat kontrolní měření", sources: ["noise"]
};
results.hlukDoklad = {
  ...original.hlukFirma,
  answer: "Určete, který provozní režim má měření zachytit",
  action: "Vyznačte zdroje hluku a nejbližší obytné domy. Sepište, co běží současně, kdy probíhá expedice a která zařízení zůstávají v chodu v noci. Pokud máte zadání od úřadu, porovnejte s ním plánovaný režim měření.",
  docs: "Situace areálu, seznam zdrojů, denní a noční provoz, případně požadavek úřadu."
};
for (const key of ["technika", "provozovna", "hlukProjekt"]) {
  const base = baseQuestions[key];
  questions[key] = {
    ...base,
    options: base.options.flatMap(item => item.next !== "hlukFirma" ? [item] : [
      { next: "hlukFirma", label: "Provozujeme zařízení a řešíme stížnost na hluk" },
      { next: "hlukDoklad", label: "Potřebujeme doložit hluk běžícího provozu u okolních domů" }
    ])
  };
}

questions.povoleni = {
  ...baseQuestions.povoleni,
  options: [
    ...baseQuestions.povoleni.options.slice(0, 2),
    { next: "kontrolaPovoleni", label: "Máme povolení a potřebujeme zkontrolovat jeho podmínky" },
    ...baseQuestions.povoleni.options.slice(2)
  ]
};
questions.kontrolaPovoleni = {
  title: "Co potřebujete v povolení ověřit?",
  help: "Připravte si rozhodnutí včetně všech změn. V areálu s více zdroji vyhledejte označení konkrétního zařízení a jeho výduchů.",
  options: [
    { next: "rozsahPovoleni", label: "Zda povolení odpovídá provozu, který přebíráme nebo provozujeme" },
    { next: "mereni", label: "Termín měření nebo ohlášení výsledku" },
    { next: "zdroj", label: "Kód zdroje, emisní limity či provozní parametr", note: "Pokračovat podle technologie a údajů o zdroji" },
    { next: "hlaseni", label: "Evidenci a roční hlášení" },
    { next: "zmenaZdroje", label: "Chystanou úpravu technologie" },
    { next: "rad", label: "Provozní řád" }
  ]
};
results.rozsahPovoleni = {
  title: "Kontrola povolení provozu",
  answer: "Porovnejte seznam povolených zdrojů se skutečným provozem",
  rule: "V jedné hale mohou být například dvě lakovací kabiny se společným výduchem. V rozhodnutí proto hledejte označení obou kabin, jejich kapacitu a popis odsávání.",
  action: "Ke každému zařízení přiřaďte příslušnou část rozhodnutí. Pokud některý údaj nesouhlasí, popište rozdíl a ověřte další postup s úřadem, který rozhodnutí vydal.",
  dutiesTitle: "Při kontrole se zaměřte na",
  duties: [
    ["Provozovatel a místo", "Porovnejte název, IČO a umístění provozovny. Při převzetí si vyjasněte datum změny provozovatele."],
    ["Podmínky provozu", "Zkontrolujte používaná paliva, suroviny a kapacitu. Vyhledejte časová omezení, podmínky měření a případné požadavky na sledování provozních parametrů."],
    ["Doklady", "K jednotlivým podmínkám přiřaďte odpovídající záznamy, protokoly a potvrzení o hlášeních. U chybějících dokladů zjistěte, kdo je vedl."]
  ],
  docs: "Rozhodnutí se změnami, seznam technologií a výduchů, provozní evidence a poslední protokoly.",
  offer: "Projdeme s Vámi podklady a navrhneme, kde je potřeba doplnit údaje nebo řešit změnu povolení.",
  service: "povoleni", contactLabel: "Probrat podmínky povolení", sources: ["operator", "permits"]
};

questions.start = {
  title: "Co potřebujete vyřešit?",
  options: [
    ...baseQuestions.start.options.filter(item => item.next !== "pomoc"),
    { next: "vyzva", icon: "povoleni", label: "Mám výzvu úřadu", note: "Hygiena, inspekce, stavební úřad" },
    { next: "soubeh", icon: "process-rozsah", label: "Řeším víc věcí najednou", note: "Otevření, změna nebo převzetí provozu" },
    { next: "pomoc", icon: "posudek", label: "Nevím, kde začít", note: "Vyberte podle toho, co máte po ruce" }
  ]
};
questions.pomoc = {
  ...baseQuestions.pomoc,
  options: [
    { next: "vyzva", label: "Ano, v dopise je uvedený druh dokladu" },
    { next: "zadani", label: "Požadavek úřadu, kterému nerozumím" },
    { next: "hluk", label: "Stížnost na hluk nebo popis rušivého zvuku" },
    { next: "stavba", label: "Povolení stavby nebo žádost o kolaudaci" },
    { next: "chemie", label: "Etiketu nebo bezpečnostní list výrobku" },
    ...baseQuestions.pomoc.options.filter(item => item.next !== "zadani")
  ]
};
questions.vyzva = {
  title: "Co máte podle dopisu doložit?",
  help: "Najděte část s požadavkem a lhůtou. Pokud běží termín a zadání je nejasné, ověřte si ho přímo u úřadu.",
  options: [
    { next: "vyzvaPrace", label: "Podmínky práce zaměstnanců", note: "Kategorizace prací, měření na pracovišti, výzva KHS" },
    { next: "kolaudace", label: "Výsledky měření ke kolaudaci" },
    { next: "vyzvaOvzdusi", label: "Doklady ke zdroji emisí nebo hlášení ISPOP" },
    { next: "vyzvaHluk", label: "Hluk u domů v okolí provozu" },
    { next: "vyzvaProjekt", label: "Studii, posudek nebo dokumentaci k záměru" },
    { next: "zadani", label: "Několik dokladů nebo jiný požadavek" }
  ]
};
questions.vyzvaPrace = {
  title: "Jaký podklad k práci úřad žádá?",
  options: [
    { next: "kategorie", label: "Zařazení práce do kategorie nebo podklady k němu" },
    { next: "prace", label: "Změření konkrétního faktoru", note: "Například hluku, vibrací nebo tepla" },
    { next: "protokolPrace", label: "Doplnění staršího měření nebo vysvětlení výsledků" },
    { next: "zadani", label: "Z výzvy to nedokážu určit" }
  ]
};
questions.vyzvaOvzdusi = {
  title: "Který doklad nebo úkon je ve výzvě uveden?",
  options: [
    { next: "povoleni", label: "Povolení provozu, provozní řád nebo IPPC" },
    { next: "mereni", label: "Jednorázové měření emisí", note: "Termín, změna měření nebo údaje z protokolu" },
    { next: "evidence", label: "Souhrnná provozní evidence (F_OVZ_SPE)" },
    { next: "rozptyl", label: "Rozptylová studie" },
    { next: "posudek", label: "Odborný posudek k ovzduší" },
    { next: "zadani", label: "Jiné hlášení, kontrola nebo více dokumentů" }
  ]
};
questions.vyzvaHluk = {
  title: "Máte doložit skutečný stav, nebo posoudit návrh?",
  options: [
    { next: "hlukFirma", label: "Provozujeme zařízení a řešíme stížnost" },
    { next: "hlukDoklad", label: "Úřad požaduje měření hluku běžícího provozu" },
    { next: "kolaudaceHluk", label: "Dokládáme hluk při kolaudaci" },
    { next: "hlukPlan", label: "Potřebujeme výpočet před stavbou nebo výměnou zařízení" },
    { next: "zadani", label: "Nevím, zda úřad chce měření nebo výpočet" }
  ]
};
questions.vyzvaProjekt = {
  title: "Jaký výstup je v zadání?",
  options: [
    { next: "eia", label: "EIA nebo zjišťovací řízení" },
    { next: "hlukProjekt", label: "Hluková studie nebo akustické posouzení" },
    { next: "rozptyl", label: "Rozptylová studie" },
    { next: "posudek", label: "Odborný posudek k ovzduší" },
    { next: "dopady", label: "Hluková i rozptylová studie" },
    { next: "zadani", label: "Jiný dokument nebo nejasné zadání" }
  ]
};
questions.soubeh = {
  title: "Co se ve Vašem provozu chystá?",
  help: "Vyberte nejbližší situaci. Jednotlivé oblasti pak můžete projít samostatně.",
  options: [
    { next: "otevreni", label: "Otevíráme novou halu nebo dílnu" },
    { next: "prestavba", label: "Měníme linku, rozšiřujeme výrobu nebo přidáváme směnu" },
    { next: "prevzeti", label: "Přebíráme provozovnu nebo agendu podnikového ekologa" },
    { next: "kategorieSoubeh", label: "Zaměstnanci jsou vystaveni více rizikům" },
    { next: "studie", label: "Koordinujeme několik studií pro jeden projekt" },
    { next: "konzultace", label: "Řešíme jinou kombinaci" }
  ]
};

results.protokolPrace = {
  title: "Doplnění podkladů pro hygienu",
  answer: "Porovnejte výzvu s rozsahem původního měření",
  rule: "Dva lidé se stejnou profesí mohou pracovat na odlišných strojích. Důležité je, koho a kterou směnu protokol skutečně popisuje.",
  action: "Ke každému požadavku označte stránku protokolu, kde je výsledek uvedený. Poznamenejte si, co se od měření změnilo. Pokud výzva žádá nové měření, ověřte jeho rozsah a termín přímo s KHS.",
  docs: "Požadovaná část výzvy bez osobních údajů, původní protokol a dnešní rozpis činností ve směně.",
  offer: "Porovnáme požadavek s protokolem a navrhneme, která pracoviště nebo úkony doměřit.",
  service: "prace", contactLabel: "Probrat doplnění protokolu", sources: ["category", "factors"]
};
results.otevreni = {
  title: "Nový provoz",
  answer: "Oddělte předání stavby od zahájení výroby",
  rule: "U nové haly mohou mít stavebník, zaměstnavatel a provozovatel technologie rozdílné úkoly. Níže si vyberte ty, které se Vás týkají.",
  action: "Vypište podmínky pro užívání stavby. Ke každé přiřaďte doklad a termín. U zařízení označte, kdy půjde vyzkoušet skutečný provoz a kdy nastoupí zaměstnanci.",
  docs: "Situace haly, podmínky úřadů, přehled strojů, plán směn a předpokládané datum spuštění.",
  offer: "Rozdělíme měření podle etap montáže. Navrhneme, která lze při společné návštěvě spojit.",
  service: "hala", contactLabel: "Domluvit plán měření", sources: ["building", "category", "permits"]
};
results.prestavba = {
  title: "Změna výroby",
  answer: "Porovnejte dnešní a plánovaný provoz",
  rule: "Například druhá směna může změnit dobu chodu odsávání i časy nákladní dopravy. Nové měření všech pracovišť z této informace automaticky nevyplývá.",
  action: "V jediném plánku vyznačte nové stroje, pracoviště, výduchy a trasy dopravy. Doplňte, co poběží současně nebo v noci. Vyberte níže oblast, kterou se změna dotkne.",
  docs: "Původní a návrhová kapacita, plán směn, popis technologie, dosavadní rozhodnutí a protokoly, pokud je máte.",
  offer: "Projdeme změny a připravíme společné zadání pro potřebné studie a měření.",
  enquiry: "Změna výroby a rozsah odborných podkladů", contactLabel: "Probrat změnu provozu", sources: ["categoryChange", "permits", "eia"]
};
results.prevzeti = {
  title: "Převzetí provozovny",
  answer: "Ujasněte si, kdo za provoz odpovídá a od kdy",
  rule: "Při výměně podnikového ekologa se může měnit jen kontaktní osoba. Při převzetí celého závodu ověřte, na koho jsou vydaná rozhodnutí a kdo zajišťuje jednotlivá hlášení.",
  action: "U každého zdroje nebo pracoviště si poznamenejte poslední kontrolu, další termín a odpovědnou osobu. Pokud se mění provozovatel, ověřte návaznost oprávnění s příslušným úřadem ještě před převzetím.",
  docs: "Datum předání, seznam zařízení a pracovišť, platná rozhodnutí, poslední protokoly a potvrzení o podaných hlášeních.",
  offer: "Společně projdeme předané podklady a vytipujeme chybějící údaje pro měření a hlášení.",
  enquiry: "Předání provozní evidence a podkladů", contactLabel: "Probrat předání agendy", sources: ["operator", "permits", "category"]
};

export const checklists: Record<string, [string, string][]> = {
  otevreni: [
    ["Stavebník: měření ke kolaudaci", "stavba/kolaudace"],
    ["Zaměstnavatel: práce a rizikové faktory", "prace/kategorie"],
    ["Provozovatel: emise a povolení", "emise"],
    ["Projektant: studie a EIA", "projekt"]
  ],
  prestavba: [
    ["Hluk u sousedních domů", "projekt/hlukProjekt"],
    ["Změny zdrojů emisí a povolení", "emise/povoleni"],
    ["Dopad na práci zaměstnanců", "prace/kategorie"],
    ["Změna záměru a EIA", "projekt/eia/zamer"]
  ],
  prevzeti: [
    ["Platnost a rozsah povolení", "emise/povoleni"],
    ["Měření emisí a termíny", "emise/mereni"],
    ["Provozní evidence a hlášení", "emise/hlaseni"],
    ["Pracovní prostředí", "prace"]
  ]
};

// Never turn an incomplete or edited fragment into a recommendation.
export function readJourney(hash: string, graph = questions) {
  const raw = hash === "#page-content" ? "" : hash.replace(/^#/, "");
  const [route, parent] = raw.split("~");
  const path = readPath(route, graph);
  const origin = path.length && path[0] !== "soubeh" && parent && Object.hasOwn(checklists, parent)
    ? parent : undefined;
  const invalid = raw !== path.join("/") + (origin ? "~" + origin : "");
  return { path, origin, invalid };
}

const tips: Record<string, string> = {
  kategorieNova: "Rozlišujte datum nástupu do firmy a první den výkonu této konkrétní práce. Když zaměstnanec přechází na jinou činnost, mohou se lišit.",
  kategorieVic: "U nové práce bez výsledků začněte první volbou. Pokud stejnou práci lidé dál vykonávají v jiných podmínkách, vyberte změnu.",
  zdrojRok: "U povoleného zdroje vyberte konkrétní požadavek. Pokud provoz běží bez povolení, vyberte tuto možnost i v případě, že znáte kód zdroje.",
  vyzva: "V dopise vyhledejte, jaký doklad úřad žádá, pro které místo a do kdy. Stačí nám popsat příslušnou část požadavku.",
  vyzvaHluk: "Hledejte v dopise slova „protokol z měření“ nebo „hluková studie“. Rozlišují skutečný provoz a výpočet předpokládaného hluku.",
  povoleni: "Zjistěte, zda se dokument týká stavby, nebo provozu zařízení. Pomůže název rozhodnutí, vydávající úřad a popis technologie.",
  mereni: "Pokud už máte domluvený den měření, vyberte ohlášení termínu. Jestli hledáte technika pro konkrétní provoz, vyberte poptávku měření.",
  studie: "Vyberte podklad, který Vám v projektu chybí: posouzení hluku, rozptylu emisí, osvětlení nebo další odbornou přílohu.",
  vibrace: "Rozhoduje místo kontaktu s vibracemi. U ručního nářadí je to rukojeť, u vozíku sedadlo, u stojící obsluhy například plošina pod nohama.",
  stanoviste: "Popište místo obsluhy při chodu stroje a při ostatních úkonech. Uveďte, kdy pracovník přechází na jiné stanoviště.",
  hlukProvoz: "Při stížnosti vycházejte z konkrétních časů rušení. Před instalací zařízení lze pracovat s výpočtem, po spuštění se dá skutečný stav ověřit měřením.",
  kolaudace: "V podmínkách stavby vyhledejte místo zkoušky a název požadovaného dokladu. Pokud jich je několik, vyberte společné zadání.",
  ippc: "Rozlište první žádost, změnu zařízení a dokládání podmínek už vydaného integrovaného povolení.",
  list: "Pokud výrobek odebíráte, vyjděte z názvu na obalu a údajů od dodavatele. Při dodávání zákazníkům uveďte cílový trh.",
  ghg: "Rozhoduje, zda máte odevzdat údaje za určité období, nebo na jednotku výrobku. Pokud máte jen formulář bez vysvětlení, vyberte dotazník.",
  zaver: "V závěru zjišťovacího řízení najděte větu, zda má být záměr dále posuzován. Pokud si jejím významem nejste jistí, zvolte poslední možnost.",
  rocni: "Vyberte podle provozu v ohlašovaném roce. Pokud se zdroje nebo provozovatel měnili, vyberte poslední možnost.",
  podani: "Rozlište evidenci provozu a výpočet poplatků. Jestli posuzujete obojí, můžete projít oba formuláře společně.",
  cteniProtokolu: "Druh měření najdete na titulní straně. U hluku odlište hluk na pracovišti od hluku u okolních domů.",
  hlukProjekt: "Pokud zařízení teprve navrhujete, vyberte studii. U běžícího zařízení rozlište měření v okolí, uvnitř budovy a na pracovišti.",
  vyzvaPrace: "V požadavku rozlište samotné měření, zařazení práce do kategorie a doplnění hotového protokolu.",
  evidence: "Vyberte podle zdroje, kterého se hlášení týká. Pokud je v areálu více zařízení, ověřte jejich zařazení jednotlivě.",
  diisoKurz: "Rozhoduje složení výrobku, nikoli výsledek měření v ovzduší. Pokud hranice leží uvnitř uvedeného rozpětí, zvolte poslední možnost.",
  horko: "Popište práci u zdroje tepla, délku jednotlivých úkonů a odpočinku a případné střídání stanovišť.",
  ovzdusi: "Sepište používané výrobky a činnosti, při kterých vzniká prach nebo se látky odpařují. Pomohou i názvy z etiket.",
  soubeh: "Začněte nejbližším termínem. Pomůže vědět, co se mění a zda už v provozu pracují lidé.",
  prace: "Popište jednu typickou směnu. Co zaměstnanec dělá, u jakého zařízení a jak dlouho? Kategorii práce předem znát nemusíte.",
  kategorie: "Pokud máte protokol, rozlište hodnocení jednoho faktoru a zařazení celé práce. Při pochybnostech nám popište profesi a směnu.",
  hluk: "Poznamenejte si, odkud zvuk přichází, kde je slyšet, jak často a v kterou denní dobu. Hodnotu v decibelech znát nemusíte.",
  emise: "Stačí znát typ zařízení, co spaluje nebo zpracovává a jak často běží. Pomůže údaj o příkonu nebo kapacitě ze štítku.",
  stavba: "Podívejte se do podmínek stavby a stanovisek úřadů. Zajímají nás požadované doklady a termín zahájení provozu.",
  projekt: "Popište umístění a kapacitu záměru a fázi projektu. Máte-li zadání od investora, uveďte, který podklad potřebuje.",
  chemie: "Vyhledejte název výrobku a účel použití. Pokud máte bezpečnostní list, pomůže i údaj o složení v oddílu 3."
};

export function helpFor(path: string[]) {
  if (path.at(-1) === "zdrojRok" && path.includes("kontrolaPovoleni"))
    return "V rozhodnutí najděte označení zdroje, výduchu a látky. Pokud jedna podmínka odkazuje na přílohu, připravte i tuto část rozhodnutí.";
  const topic = path.slice().reverse().find(id => Object.hasOwn(tips, id));
  return topic ? tips[topic] : "Popište nám místo, situaci a termín. Společně upřesníme, jaký podklad Vám pomůže.";
}

Object.assign(questions, annualQuestions);
Object.assign(results, annualResults);
for (const key of ["start", "hlaseni", "vyzvaOvzdusi"]) {
  const base = questions[key];
  questions[key] = { ...base, options: [annualEntry, ...base.options.map(item => item.next === "evidence"
    ? { ...item, label: "Souhrnná provozní evidence obecně", note: "Rozsah a výjimky bez výběru roku" } : item)] };
}

refine("list", "V jaké roli řešíte bezpečnostní list?", "Vyberte, jestli látku či směs odebíráte, nebo ji sami dodáváte zákazníkům.", [
  ["prijem", "Látku nebo směs používáme, list chybí nebo nesouhlasí", {
    title: "Bezpečnostní list od dodavatele",
    answer: "Porovnejte identifikátor na obalu s listem od dodavatele",
    action: "Při neshodě pošlete dodavateli přesný název a identifikaci výrobku. Vyžádejte si odpovídající verzi listu nebo vysvětlení, jaké informace má dodat. Nepřebírejte pokyny k jinému výrobku podobného názvu.",
    docs: "Označení obalu, dostupný list, způsob použití a informaci, co konkrétně nesouhlasí.",
    offer: "Porovnáme označení s listem a pomůžeme Vám určit, které informace si ještě vyžádat.",
    contactLabel: "Probrat kontrolu listu"
  }],
  ["novy", "Uvádíme nový výrobek na trh", {
    title: "Nový bezpečnostní list",
    answer: "Určete odběratele, cílový stát a způsob použití výrobku",
    action: "Shromážděte podklady ke složkám, jejich koncentracím a vlastnostem konečné směsi. Nejdříve ověřte klasifikaci a povinnost list poskytnout. Domluvte si zabezpečený způsob předání receptury.",
    docs: "Druh výrobku, cílové země, účel použití a informace o dostupných podkladech ke složkám.",
    sources: ["reach", "clp"]
  }],
  ["revize", "Změnilo se složení, údaje dodavatele nebo podmínky použití", {
    title: "Revize bezpečnostního listu",
    answer: "Porovnejte poslední vydanou verzi s novými údaji",
    action: "Označte změněné složky a informace o nebezpečnosti. Ověřte dopad na klasifikaci, etiketu, ochranná opatření i povinnost předat aktualizaci odběratelům.",
    docs: "Předchozí verzi listu, datum změny, nové podklady a seznam cílových trhů.",
    sources: ["reach", "clp"]
  }],
  ["etiketa", "Potřebujeme zkontrolovat etiketu podle CLP", {
    title: "Označování chemické směsi",
    answer: "Porovnejte návrh etikety s klasifikací konečné směsi",
    rule: "Údaje pro označení směsi vycházejí z její klasifikace. Rozhoduje také cílový trh a druh balení.",
    action: "Zkontrolujte identifikaci výrobku a dodavatele, výstražné symboly, signální slovo a příslušné věty. Porovnejte je s oddílem 2 bezpečnostního listu, pokud byl vypracován.",
    docs: "Návrh etikety, velikost a typ obalu, klasifikaci směsi, cílové země a případný list.",
    service: "chemie", sources: ["clp", "reach"], contactLabel: "Probrat označení výrobku",
    offer: "Projdeme s Vámi podklady ke klasifikaci a označení výrobku."
  }]
]);

refine("ghg", "Za co odběratel žádá uhlíkovou stopu?", "Pokud máte od odběratele tabulku, podívejte se na jednotku a rozsah, který uvádí.", [
  ["firma", "Za celou společnost nebo provozovnu", {
    title: "Uhlíková stopa organizace",
    answer: "Dohodněte, které provozovny a zdroje emisí zahrnout",
    action: "Vypište zahrnuté provozy a období. Oddělte vlastní spotřebu paliv od nakoupené elektřiny a tepla. U dopravy, materiálů a dalších nepřímých emisí ověřte, jaké údaje odběratel očekává.",
    docs: "Požadovanou metodiku, seznam provozoven, spotřeby paliv a energií a dostupné údaje o dalších činnostech.",
    sources: ["ghgCompany"]
  }],
  ["vyrobek", "Na kus, kilogram nebo jinou jednotku výrobku", {
    title: "Uhlíková stopa výrobku",
    answer: "Potvrďte jednotku výrobku a hranice výpočtu",
    action: "Ověřte, zda výpočet končí expedicí, nebo zahrnuje i další fáze životního cyklu. U společné linky zjistěte, jak lze rozdělit spotřebu mezi výrobky. Pouhé dělení emisí celé firmy počtem kusů může výsledek zkreslit.",
    docs: "Výrobek, jednotku, materiálovou bilanci, energie na výrobu, výtěžnost a požadavky odběratele.",
    sources: ["ghgProduct"]
  }],
  ["dotaznik", "Máme jen dotazník a rozsah neznáme", { sources: ["ghgCompany", "ghgProduct"] }]
]);

refine("rad", "V jaké fázi řešíte provozní řád?", "Provozní řád zdroje podle zákona o ochraně ovzduší odlište od návodu výrobce.", [
  ["prvni", "Připravujeme první verzi k žádosti", {
    title: "Provozní řád k žádosti o povolení",
    answer: "Popište provoz od spuštění až po odstavení",
    action: "Zakreslete propojení zařízení, odlučovačů a výduchů. S obsluhou projděte běžné režimy, poruchy, kontroly a vedení záznamů. Porovnejte údaje s připravovanou žádostí.",
    docs: "Zařazení zdroje, projekt, návody výrobců a plán údržby a kontrol."
  }],
  ["aktualizace", "Máme provozní řád a měníme technologii", {
    title: "Aktualizace provozního řádu",
    answer: "Vyznačte změny oproti schválenému provozu"
  }],
  ["potreba", "Nevíme, zda potřebujeme provozní řád", {
    action: "Vyhledejte v příloze správnou činnost, kapacitu a případné výjimky. Pokud si zařazením nejste jistí, připravte schéma zařízení a údaje o projektované kapacitě."
  }]
]);

extendSituations(questions, results);

// Keep a request for clarification separate from an authority's request for new evidence.
questions.prace.options = [...questions.prace.options,
  { next: "vysvetleniPrace", label: "Chceme porozumět výsledkům měření na pracovišti" },
  { next: "zamestnanec", label: "Jsem zaměstnanec a vadí mi pracovní podmínky" }
];
questions.hlukProvoz.options = [...questions.hlukProvoz.options,
  { next: "vysvetleniHluk", label: "Máme protokol o hluku v okolí a potřebujeme vysvětlit výsledek" }
];
questions.pomoc.options = [...questions.pomoc.options,
  { next: "cteniProtokolu", label: "Protokol z měření", note: "Vysvětlení výsledků bez objednání dalšího měření" }
];
questions.cteniProtokolu = {
  title: "Čeho se měření týkalo?",
  options: [
    { next: "vysvetleniPrace", label: "Pracovních podmínek zaměstnanců" },
    { next: "vysvetleniHluk", label: "Hluku u domu nebo v bytě" },
    { next: "mereni-vysledky", label: "Emisí ze zdroje" },
    { next: "konzultace", label: "Jiného měření nebo neznám přesný druh" }
  ]
};
results.vysvetleniPrace = {
  title: "Výsledky měření na pracovišti",
  answer: "Najděte v protokolu svou profesi, činnost a dobu měření",
  rule: "Výsledek pro jednu operaci může popisovat jen část směny. Zkontrolujte, ke které době se vztahuje závěr protokolu.",
  action: "Porovnejte popsanou směnu se skutečnou prací. Například u broušení zjistěte, zda se hodnocení týká samotného broušení, nebo zahrnuje i přípravu materiálu a úklid. Nejasný řádek si nejprve nechte vysvětlit zpracovatelem.",
  docs: "Označení měřeného faktoru, číslo tabulky, posuzovanou dobu a popis činnosti bez jmen pracovníků.",
  offer: "Vysvětlíme výsledky našeho měření. Pokud se podmínky změnily, probereme s Vámi, zda původní rozsah ještě odpovídá práci.",
  service: "prace", contactLabel: "Probrat výsledek měření", sources: ["factors", "category"]
};
results.vysvetleniHluk = {
  title: "Výsledky měření hluku v okolí",
  answer: "Přiřaďte výsledek k místu, času a provozu zdroje",
  rule: "Hodnota u zařízení a výsledek u okna domu popisují dvě různá místa. V závěru protokolu vyhledejte bod, který Vás zajímá.",
  action: "Na plánku najděte měřicí bod. V tabulce rozlište den a noc a ověřte, co při měření běželo. Pokud se ptáte například na noční spínání ventilátoru, zjistěte u zpracovatele, zda je záznam zachytil.",
  docs: "Číslo měřicího bodu, interval, popis zdroje a konkrétní údaj, kterému nerozumíte.",
  offer: "U našeho protokolu Vám vysvětlíme, ke kterému provoznímu režimu se výsledek vztahuje.",
  service: "hluk", contactLabel: "Probrat výsledek měření", sources: ["noise"]
};
results.zamestnanec = {
  title: "Podmínky na Vašem pracovišti",
  answer: "Popište vedoucímu, při které práci a kdy potíže vznikají",
  rule: "Pro posouzení je užitečnější konkrétní situace než odhad hodnoty hluku, teploty nebo prašnosti. Hodnocení pracovních rizik řeší zaměstnavatel.",
  action: "Uveďte místo, činnost, dobu trvání a co se v provozu změnilo. Zeptejte se, zda už zaměstnavatel podmínky při této činnosti hodnotil a jaká opatření pro ni platí.",
  docs: "Popis běžné směny a konkrétní příklad, třeba odkdy po přesunu stolu fouká vzduch přímo na pracovní místo.",
  offer: "Obraťte se na vedoucího nebo na osobu, která ve firmě řeší bezpečnost práce. Soukromé měření si kvůli prvnímu upozornění objednávat nemusíte.",
  sources: ["risk"]
};

results.rozptylZadani = {
  ...original.subRozptyl,
  title: "Rozptylová studie pro Váš záměr",
  answer: "Určete účel studie a zdroje, které se mají posoudit",
  action: "Vyznačte v situaci zdroje emisí a okolní zástavbu. Popište, co se chystá a co už je v provozu. Pokud máte zadání od úřadu, přiložte ho k podkladům.",
  docs: "Umístění záměru, technologie, kapacity, údaje o výduších a dopravě. Uveďte také, které údaje zatím chybí.",
  offer: "Upřesníme s Vámi potřebné vstupy, posuzované varianty a rozsah rozptylové studie.",
  contactLabel: "Poptat rozptylovou studii"
};

// Related questions start a separate, valid path. Back returns to the previous advice.
export function relatedQuestion(id: string): [string, string] | undefined {
  if (id === "vysvetleniPrace") return ["Změnily se podmínky práce od měření?", "prace/kategorie/kategorieVic/kategorieZmena"];
  if (id === "vysvetleniHluk") return ["Potřebujeme prověřit hluk našeho provozu", "hluk/hlukProvoz"];
  if (id === "mereni-protokol" || id === "mereni-vysledky") return ["Musím hlásit i roční provozní evidenci?", "emise/hlaseni/evidence"];
  if (id === "spe26") return ["Ověřit také poplatkové přiznání", "emise/hlaseni/rocni/podani/obe"];
  if (id.startsWith("poplatek-")) return ["Posoudit oba formuláře společně", "emise/hlaseni/rocni/podani/obe"];
  if (id === "spe") return ["Jak ohlásím jednorázové měření?", "emise/mereni"];
  if (id === "skoleni" || id.startsWith("iso-"))
    return ["Týká se nás školení o diisokyanátech?", "chemie/diisoKurz"];
  if (id.startsWith("diisoKurz-")) return ["Jak posoudit expozici zaměstnanců?", "chemie/ovzdusi"];
  if (id === "hala" || id === "zkusebni")
    return ["Jak zařadit práci zaměstnanců do kategorie?", "prace/kategorie"];
  if (id === "hlukPlan" || id === "subHluk" || id === "subRozptyl" || id === "dopady")
    return ["Spadá záměr pod EIA?", "projekt/eia/zamer"];
  if (id === "eiaAno" || id === "eiaJedna" || id === "eiaDva")
    return ["Kterou studii potřebuji k projektu?", "projekt/studie"];
  if (id === "konstrukce" || id === "hlukNejasny")
    return ["Může jít o hluk technického zařízení?", "hluk/technika"];
}
