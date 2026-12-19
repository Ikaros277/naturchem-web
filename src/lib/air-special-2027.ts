// Zvláštní režimy 2027: technické podmínky, které samy neurčují četnost,
// nelze zaměnit se specifickým limitem.
// Odbornou kontrolu této verze potvrdil zadavatel 19. 12. 2026.
import type { DutyAnswers, DutyCard, DutyQuestion } from "./air-operator-rules";
import { continuousQuestion, statutoryContinuous } from "./air-continuous-rules";

const technical: Record<string, [string, string]> = {
  "2.3": [
    "1.1",
    "U kompostárny ověřte uzavření příjmu a odsávání při vykládce. V uzavřené hale veďte plyn z dozrávání na čištění. U otevřené zakládky zkontrolujte vliv vlhčení kondenzátem na zápach.",
  ],
  "2.4": [
    "1.2",
    "U materiálů s rizikem zápachu řešte zakrytí ploch a čištění odváděného vzduchu. U volných zakládek omezte prašnost, například mlžením.",
  ],
  "2.6": [
    "1.4",
    "U průmyslové čistírny či neutralizace zkontrolujte zdroje zápachu. Podle technologie volte zakrytí jímky, odsávání s čištěním nebo pravidelné odstraňování usazenin.",
  ],
  "2.7": [
    "1.5",
    "U čistírny od 10 000 EO omezte zápach u nátoku, shrabků i kalů. Zajistěte zavírání objektů a písemné postupy pro poruchové stavy biologického čištění a kalového hospodářství.",
  ],
  "3.5.3": [
    "2.3",
    "Prověřte odvod plnicích plynů, těsnost dveří, omezení úniků VOC a režim při poruše odsávání. Otop, vsázka a vytlačování koksu mají vlastní kódy.",
  ],
  "3.5.6": [
    "2.3.5",
    "U hašení koksu patří do kontroly přepážky proti úletu prachu a u nové hasicí věže také výška nejméně 30 m.",
  ],
  "3.7": [
    "2.4.2",
    "Omezte zápach a prach při příjmu a zpracování surovin. U vedlejších živočišných produktů vyžadujících hygienizaci či pasterizaci veďte odpadní plyny na čištění. Kogenerační jednotku posuďte samostatně.",
  ],
  "6.9": [
    "5.1.7",
    "Při výrobě expandovaného polystyrenu má alespoň polovina surovin obsahovat nejvýše 6,3 % pentanu. Porovnejte specifikace dodávek se spotřebou.",
  ],
  "6.14": ["5.2.4", "Odpadní plyn z výroby kapalného SO₂ veďte do výroby kyseliny sírové nebo na jiné zpracování či odsíření."],
  "6.24": [
    "5.3.1",
    "U rafinerie a uvedených petrochemických výrob prověřte opatření proti zápachu. Při termickém zpracování podle uvedeného příkladu ověřte teplotu alespoň 720 °C.",
  ],
  "6.25": [
    "5.3.2",
    "Rozlište skladování a manipulaci. Prověřte střechu nádrže, těsnění a izolaci. Pro manipulaci ověřte záchyt a zpracování par s účinností alespoň 99 % a těsnost čerpadel. Automobilový benzin posuďte samostatně.",
  ],
  "7.1": [
    "6.1",
    "U jatek omezte zápach zejména při vykládce, manipulaci s krví a odpady. Prověřte uzavření prostor, čištění zásobníků a odvod vzduchu na čištění.",
  ],
  "7.2": [
    "6.2",
    "Pokud vzniká prach, odveďte plyn k odlučování TZL s účinností alespoň 80 %. U lihu, olejů a tuků řešte také zápach.",
  ],
  "7.3": [
    "6.3",
    "U živočišných surovin mimo mléko omezte zápach například uzavřeným a chlazeným skladováním nebo čištěním odsávaného vzduchu.",
  ],
  "7.5": ["6.4", "U pražírny kávy omezte prašnost. Prověřte vykládku, sila, odsávání u pražičky i chladicí vzduch."],
  "7.6": [
    "6.5",
    "U udírny zachyťte a čistěte odpadní plyn a omezte zápach ze skladu odpadu. Náhrada koncového čištění opatřením na vyvíječi kouře vyžaduje dostatečnou ochranu proti zápachu.",
  ],
  "7.11": ["6.10", "U předúprav či barvení textilu omezte zápach, například odsáváním do zařízení na čištění plynů."],
  "7.12": [
    "6.11",
    "Od projektované kapacity 12 t hotových výrobků ročně omezte zápach, například čištěním zařízení a uzavřeným skladováním kůží. Pod touto hranicí se uvedená podmínka bodu 6.11 nepoužije.",
  ],
  "7.16": [
    "6.14",
    "U asanace prověřte rozsah zpracování vedlejších živočišných produktů a opatření proti zápachu při manipulaci, skladování i mytí přepravních zásobníků.",
  ],
  "8": [
    "7.1",
    "U chovu s projektovanou emisí amoniaku od 5 t ročně omezte zápach ve stájích i při skladování a aplikaci exkrementů.",
  ],
  "12.1": [
    "8.1",
    "Na otevřené deponii od 3 000 m² mimo staveniště volte opatření proti prašnosti podle materiálu a počasí, například mokré čištění výjezdu, vlhčení nebo snížení výšky přesypu.",
  ],
};

const byDecision: Record<string, string> = {
  "4.18": "U hydrometalurgie rozlište odtahy jednotlivých operací podle lázní, používaných činidel a způsobu čištění.",
  "3.1":
    "U přímého procesního ohřevu ověřte, zda jsou spaliny v kontaktu s materiálem a odcházejí s emisemi z technologie. Hodnoty pro běžný kotel sem automaticky nepřenášejte.",
  "4.11": "U válcování hliníku oddělte odtahy válcovací linky od tavení a případného nanášení nátěrů.",
  "6.2": "U halogenovaných organických látek připravte seznam látek a rozlište výrobu od čistění povrchů rozpouštědly.",
  "6.8": "U zpracování dehtu oddělte jednotlivé výrobní uzly od navazující výroby uhlíku nebo grafitu.",
  "6.19": "U přípravků na ochranu rostlin a biocidů rozlište výrobní odtahy, odsávání prachu a manipulaci se surovinami.",
  "6.20": "Porovnejte projektovanou kapacitu a seznam výduchů s výrokem povolení.",
  "7.4": "U mlékárny oddělte zpracování mléka od sušení, kotelny a čistírny.",
  "7.13": "Při výrobě dřevěného uhlí rozlište odtah z karbonizace a případné navazující spalování plynu.",
  "13": "Dohledejte důvod vydání povolení, vymezení zařízení a tabulku podmínek pro jednotlivé výduchy.",
};
const permitNote =
  " Pokud specifický limit pro látku stanoví pouze povolení, určuje krajský úřad v rozhodnutí také způsob, podmínky a interval měření (§ 3 odst. 7).";
export function technicalReport(code: string): DutyCard[] | undefined {
  if (Object.hasOwn(technical, code)) {
    const [section, text] = technical[code];
    return [
      {
        id: "conditions",
        label: "Příloha č. 8, část II, bod " + section,
        state: "rule",
        headline: "Tento bod ukládá technická opatření",
        text,
        sources: ["decreeOtherLimits"],
      },
      {
        id: "periodic",
        label: "Emise a měření",
        state: "permit",
        headline: "Samotný bod neurčuje koncentraci ani periodu",
        text: "Porovnejte konkrétní odtah s dalšími částmi technologie." + permitNote,
        sources: ["decreePeriods", "lawLimits"],
      },
    ];
  }
  if (Object.hasOwn(byDecision, code) || /^11\.[1-9]$/.test(code))
    return [
      {
        id: "limits",
        label: "Podmínky pro Vaši technologii",
        state: "permit",
        headline: "Ze samotného kódu nelze odvodit limit",
        text:
          (byDecision[code] ?? "Roční emise uvedená u kódu je hranice pro zařazení. Nejde o povolenou koncentraci ve výduchu.") +
          " Zkontrolujte látku, výduch, hmotnostní tok a zda máte specifický limit. Obecné limity posuzujte podle § 4 zákona a přílohy č. 9 vyhlášky." +
          permitNote,
        sources: ["annex2", "lawLimits", "decreeGeneralLimits", "decreePeriods"],
      },
    ];
}

const general: [string, number, number][] = [
  ["TZL", 1250, 100],
  ["Oxidy síry jako SO₂", 2750, 1700],
  ["Oxidy dusíku jako NO₂", 2500, 500],
  ["Organické látky jako TOC", 500, 150],
  ["Amoniak a amonné soli jako NH₃", 500, 50],
  ["Sulfan", 50, 10],
  ["Sirouhlík", 100, 20],
  ["Chlor a plynné anorganické sloučeniny jako HCl", 200, 50],
  ["Fluor a plynné anorganické sloučeniny jako HF", 50, 10],
  ["Oxid uhelnatý", 5000, 500],
];
const choose = (
  field: "regime27" | "group27" | "item27" | "band27",
  title: string,
  help: string,
  options: string[],
): DutyQuestion => ({
  field,
  title,
  help,
  options: [...options.map((label, i) => ({ label, value: String(i) })), { label: "Jiný případ nebo nevím", value: "unknown" }],
});
export function extraQuestion(code: string, a: DutyAnswers): DutyQuestion | undefined {
  if (code === "4.10" && !a.band27)
    return choose(
      "band27",
      "Kolik slitiny denně lze podle projektu zpracovat?",
      "Sečtěte projektovanou kapacitu tavení a odlévání podle vymezení zdroje, nikoli skutečnou denní výrobu.",
      ["Alespoň 200 kg za den", "Méně než 200 kg za den"],
    );
  if (code === "5.11" && !a.regime27)
    return choose("regime27", "Těžíte nebo zpracováváte kamenivo s azbestovými vlákny?",
      "Posuzujte také původ materiálu. U nejistého složení nejprve ověřte podklady k surovině.", ["Ne", "Ano"]);
  if (technicalReport(code) || code === "2.2") {
    if (!a.regime27)
      return choose(
        "regime27",
        "Máte pro zdroj specifický limit nebo emisní strop?",
        "Zohledněte všechny látky celého zdroje, vyhlášku i rozhodnutí. Technická podmínka sama o sobě není emisní strop.",
        ["Ano, alespoň jeden", "Nemáme žádný a ověřili jsme to pro celý zdroj"],
      );
    if (a.regime27 === "0") {
      if (!a.group27) return choose("group27","Co platí pro posuzovanou látku?",
        "Porovnejte výrok rozhodnutí s tabulkou emisních limitů. Emisní strop omezuje množství za danou dobu.",
        ["Má specifický emisní limit","Má pouze emisní strop","Limit nebo strop platí pro jinou látku"]);
      if (a.group27 === "0") return continuousQuestion({code, label:code, basis:"permit", operation2027:true},a);
      return;
    }
    if (a.regime27 !== "1") return;
    if (!a.group27)
      return choose("group27", "Které emise ověřujete?", "Použijte hmotnostní tok v g/h, nikoli roční emisi ani koncentraci.", [
        "Prach, oxidy síry a dusíku, TOC, amoniak",
        "Sulfan, sirouhlík, chlor, fluor, CO",
      ]);
    if (!["0", "1"].includes(a.group27)) return;
    const items = general.slice(Number(a.group27) * 5, Number(a.group27) * 5 + 5);
    if (!a.item27)
      return choose(
        "item27",
        "Pro kterou látku znáte hodinový tok?",
        "Zkontrolujte formu vyjádření v protokolu.",
        items.map((r) => r[0]),
      );
    const item = items[Number(a.item27)];
    if (item && !a.band27)
      return choose("band27", "Jaký je hmotnostní tok?", "Příloha č. 9: " + item[0], [
        "Více než " + item[1] + " g/h",
        "Nejvýše " + item[1] + " g/h",
      ]);
  }
  if (code === "10.1" && !a.regime27)
    return choose("regime27", "Co posuzujete v terminálu?", "Příloha č. 6, body 2 a 3.", [
      "Výduch rekuperace par I. etapy",
      "Meziskladování par nebo jiný systém",
    ]);
  if (code === "10.2" && !a.regime27)
    return choose("regime27", "Co potřebujete ověřit?", "Rozlište výdej paliva a plnění nádrží.", [
      "Výdej benzinu u stojanu s rekuperací II. etapy",
      "Stáčení do nádrže čerpací stanice",
    ]);
  if (code === "2.1" && !a.regime27)
    return choose(
      "regime27",
      "Jakou spalovnu posuzujete?",
      "Pro výjimku NOₓ podle poznámky 2 k tabulce 1.1 musí být kapacita pod 6 t/h a povolení před 28. 12. 2002 se spuštěním do 28. 12. 2003 včetně, nebo úplná žádost před 28. 12. 2002 se spuštěním do 28. 12. 2004 včetně.",
      ["Běžná spalovna bez této výjimky", "Spalovna splňující podmínky výjimky NOₓ"],
    );
  if (code === "2.10" && !a.regime27)
    return choose("regime27", "Který režim z přílohy č. 4 odpovídá zařízení?", "Nepřebírejte hodnoty samostatné spalovny.", [
      "Cementářská pec s odpadem a palivem (2.1)",
      "Spalovací zdroj (2.2)",
      "Ostatní zdroje (2.3)",
    ]);
}

export function extraReport(code: string, a: DutyAnswers, amount?: number, landfill?:DutyCard): DutyCard[] | undefined {
  if (
    (code === "4.10" && a.band27 !== "0") ||
    (code === "4.5" && (amount === undefined || amount < 1000000)) ||
    (code === "6.5" && a.annexVariant === "1")
  ) {
    const text =
      code === "4.10"
        ? "Kód začíná na 50 kg/den, tabulka 3.7.4 až na 200 kg slitiny denně. Při roztavování hliníku nepoužívejte organické sloučeniny s chlorem."
        : code === "4.5"
          ? "Tabulka 3.4.2 se použije až od 1 MW celkového jmenovitého tepelného příkonu. Nezaměňujte jej s tepelným výkonem."
          : "Řezání polymerů laserem nebo odporovým drátem samo neprokazuje mechanické zpracování od 1 000 t vstupu za rok. Ověřte samostatně charakter operace a podmínky bodu 5.1.4.";
    return [
      {
        id: "limits",
        state: "review",
        label: "Příloha č. 8",
        headline: "Zařazení má jiný práh než emisní limit",
        text: text + permitNote,
        sources: ["decreeOtherLimits", "decreePeriods"],
      },
    ];
  }
  const technicalCards = landfill ? [landfill] : technicalReport(code);
  if (technicalCards) {
    if (a.regime27 === "0")
      technicalCards.push({
        id: "general",
        label: "§ 4 odst. 3 zákona",
        state: "permit",
        headline: "Obecné limity se na tento zdroj neuplatní",
        text: "Máte nejméně jeden specifický limit nebo emisní strop. Pro další látky nepřebírejte hodnoty z přílohy č. 9.",
        sources: ["lawLimits"],
      });
    if (a.regime27 === "0" && a.group27 === "0") {
      const check = statutoryContinuous({code,label:code,basis:"permit",operation2027:true}, a);
      const required = check.status === "required";
      const result:DutyCard = {
        id:"periodic", label:"Příloha č. 4, část B bod 1.7",
        state: required ? "rule" : check.status === "clear" ? "permit" : "review",
        statutoryContinuous: required,
        headline: check.status === "clear" ? "Bod 1.7 pro zadané podmínky neukládá kontinuální měření" : check.headline,
        text: check.text + (required ? " Zkontrolujte rozsah měření pro každý výduch a termín posledního ověření měřicího systému." : permitNote),
        sources:[...check.sources,"decreePeriods"]
      };
      const rest = technicalCards.filter(c=>c.id!=="periodic");
      return required ? [result,...rest] : [...rest,result];
    }
    if (a.regime27 === "0" && ["1","2"].includes(a.group27??""))
      technicalCards.push({id:"scope",label:"§ 6 odst. 1 zákona",state:"permit",
        headline:a.group27==="1"?"Vyhodnoťte množství za období emisního stropu":"Ověřte samostatné požadavky na vybranou látku",
        text:a.group27==="1"?"U látky s emisním stropem zjišťujte emise postupem z rozhodnutí. Z množství v tunách za rok nelze odvodit koncentraci v mg/m³ ani interval měření.":
        "Projděte technické podmínky ve vyhlášce i v rozhodnutí a přílohu č. 4 zákona. Povinnost zjišťovat emise může vzniknout i bez vlastního specifického limitu.",
        sources:["lawMeasure","lawLimits"]});
    const item = general[Number(a.group27) * 5 + Number(a.item27)];
    if (
      a.regime27 === "1" &&
      item &&
      /^[01]$/.test(a.group27 ?? "") &&
      /^[0-4]$/.test(a.item27 ?? "") &&
      ["0", "1"].includes(a.band27 ?? "")
    ) {
      technicalCards.push({
        id: "general",
        label: "Příloha č. 9",
        state: "rule",
        headline: item[0] + (a.band27 === "0" ? ": " + item[2] + " mg/m³" : ": práh není překročen"),
        text:
          "Hodnota " +
          item[2] +
          " mg/m³ platí pouze nad " +
          item[1] +
          " g/h ve vlhkém plynu při 101,325 kPa a 273,15 K. Z obecného limitu samotného neplyne pravidelné měření podle § 3. Zkontrolujte i samostatné povinnosti z přílohy č. 4 zákona.",
        sources: ["lawLimits", "decreeGeneralLimits", "lawMeasure"],
      });
    }
    if (!technicalCards.some(c=>c.id==="scope"||c.id==="general") || a.group27==="unknown" && a.regime27==="0")
      technicalCards.push({id:"scope",label:"Další postup",state:"review",headline:"Doplňte údaje k posuzované látce",
        text:"Projděte podmínky pro celý zdroj. Pro obecný limit potřebujete hodinový tok, u specifického limitu způsob jeho dodržení a případně projektovaný roční tok. Pošlete nám příslušnou část rozhodnutí, pomůžeme Vám rozlišit oba případy.",
        sources:["lawLimits","lawMeasure"]});
    return technicalCards;
  }
  if (code === "10.2") {
    if (!["0","1"].includes(a.regime27??"")) return [{id:"conditions",label:"Čerpací stanice",state:"review",
      headline:"Rozlište stojan a zásobník benzinu",text:"Pro stáčení z cisterny platí bod 5, pro kontrolu rekuperace při tankování body 6.1 a 6.2. U stanice s oběma činnostmi prověřte každou zvlášť.",sources:["decreePetrol"]}];
    const pump = a.regime27 === "0";
    return [
      {
        id: "conditions",
        label: "Příloha č. 6",
        state: pump || a.regime27 === "1" ? "rule" : "review",
        headline: pump ? "Rekuperace II. etapy: nejméně 85 %" : "Při stáčení zkontrolujte zpětné vedení par",
        text: pump
          ? "Poměr objemu par k objemu benzinu má být 0,95 až 1,05. Na stojanu upozorněte na úplné zasunutí pistole a u stojanu informujte o rekuperaci."
          : "Před plněním ověřte funkci parotěsného vracení par do cisterny. Bez funkčního systému plnění nezahajujte. Roční ztráty při plnění musí být pod 0,01 % hmotnosti ročního obratu benzinu.",
        items: pump ? [
          {label:"Každou směnu",text:"Zkontrolujte funkci rekuperace. Optickou signalizaci sledujte při výdeji. Bez ní i automatického monitorování použijte mechanický tester."},
          {label:"Automatické monitorování",text:"Musí hlásit poruchy rekuperace i sledování a zastavit výdej z vadného stojanu, pokud se poruchu nepodaří odstranit do sedmi dnů."},
          {label:"Odborná kontrola",text:"Nejméně jednou za kalendářní rok a při každém podezření na závadu zajistěte kontrolu osobou oprávněnou výrobcem k montáži a opravám."}
        ] : undefined,
        sources: ["decreePetrol"],
      },
    ];
  }
  if (code === "10.1" && a.regime27 !== "0")
    return [
      {
        id: "conditions",
        state: "review",
        label: "Terminál",
        headline: "Prověřte použitý způsob zachycení par",
        text: "U meziskladování ověřte přípustnost náhrady podle ročního obratu a účinnost vedení par alespoň 99 %. Na jiná zařízení nepřenášejte limit výduchu rekuperace.",
        sources: ["decreePetrol"],
      },
    ];
}

export function wasteCard(code: string, a: DutyAnswers): DutyCard | undefined {
  const metals =
    "Cd + Tl 0,05, Hg 0,05 a součet Sb, As, Pb, Cr, Co, Cu, Mn, Ni a V 0,5 mg/m³ včetně sloučenin. PCDD/F 0,1 ng TEQ/m³.";
  const base = { id: "limits", label: "Příloha č. 4 vyhlášky", sources: ["decreeWasteCombustion", "lawMeasure"] } as const;
  if (code === "2.1" && (a.regime27 === "0" || a.regime27 === "1"))
    return {
      ...base,
      state: "rule",
      headline: "Spalovna: denní průměry v mg/m³",
      text:
        "Suchý plyn za normálních podmínek, O₂ 11 % (odpadní oleje 3 %). TZL 10, NOₓ " +
        (a.regime27 === "1" ? "400" : "200") +
        ", SO₂ 50, TOC 10, HCl 10, HF 1 a CO 50. Při jednorázovém měření látek z tabulky 1.1 platí hodnoty denních průměrů.",
      items: [
        {
          label: "Půlhodinové průměry (97 % / 100 %)",
          text:
            "TZL 10/30, SO₂ 50/200, TOC 10/20, HCl 10/60, HF 2/4" +
            (a.regime27 === "1" ? ". U zvolené výjimky se půlhodinové NOₓ neuplatní." : ", NOₓ 200/400.") +
            " CO 100 pro 100 % půlhodinových nebo 150 pro nejméně 95 % desetiminutových průměrů: vyhodnocení podle § 9, u fluidního lože ověřte povolení.",
        },
        { label: "Tabulka 1.2", text: metals },
      ],
    };
  if (code === "2.10" && a.regime27 === "0")
    return {
      ...base,
      state: "rule",
      headline: "Cementářská pec s odpadem a palivem",
      text:
        "Suchý plyn za normálních podmínek, O₂ 10 %. V mg/m³: TZL 30, NOₓ 500, HCl 10, HF 1, SO₂ 50 a TOC 10. U kontinuálního měření denní průměry. Pro SO₂ a TOC prověřte výjimky a u SO₂ i postup kraje podle poznámek k bodu 2.1. " +
        metals,
    };
  if (code === "2.10" && a.regime27 === "1")
    return {
      ...base,
      state: "review",
      headline: "Společné spalování odpadu s palivem",
      text:
        "Pro TZL, NOₓ, SO₂, TOC, HCl a HF se denní limit určuje vážením limitů podle objemů spalin z odpadu a paliva. Potřebujete oba objemy, výhřevnost, vztažný kyslík a nejnižší použitelný limit pro palivo podle bodu 2.2. Pro kovy a PCDD/F použijte suchý plyn za normálních podmínek, O₂ 6 % pro pevná a 3 % pro kapalná paliva. " +
        metals,
    };
  if (code === "2.10" && a.regime27 === "2")
    return {
      ...base,
      state: "rule",
      headline: "Ostatní tepelné zpracování podle bodu 2.3",
      text: "Průměry bez přepočtu na referenční kyslík: Cd + Tl včetně sloučenin 0,05 mg/m³, Hg včetně sloučenin 0,05 mg/m³ a PCDD/F 0,1 ng TEQ/m³. NOₓ, CO, TZL, TOC, HCl, HF a SO₂ vyhledejte v rozhodnutí.",
    };
}

// Příloha 5 část I bod 2 a část II. Měrná emise není koncentrace ve výduchu.
export function coatingQuestion(code: string, a: DutyAnswers, t: number) {
  if (code === "9.5") {
    if (!a.regime27)
      return choose(
        "regime27",
        "Jak je látka označena v bezpečnostním listu?",
        "Posuzujte jednu skupinu. Pokud se obě vyskytují společně, ověřte každou zvlášť.",
        ["H340, H350, H350i, H360D nebo H360F", "Halogenované VOC s H341 nebo H351"],
      );
    if (!a.band27 && ["0", "1"].includes(a.regime27))
      return choose(
        "band27",
        "Jaký je souhrnný tok vybrané skupiny?",
        "Použijte hmotnostní tok v g/h, nikoli TOC nebo roční spotřebu.",
        a.regime27 === "0" ? ["Alespoň 10 g/h", "Pod 10 g/h"] : ["Alespoň 100 g/h", "Pod 100 g/h"],
      );
  }
  if (code === "9.10" && !a.regime27)
    return choose("regime27", "Jaké nátěry provádíte?", "U vozidel rozlišuje bod 4.3 opravy, originální nátěry a výrobu.", [
      "Opravy, konzervace či dekorace mimo původní výrobní zařízení",
      "Originální nátěr mimo původní výrobu s výrobky pro přestřik",
      "Nátěry přívěsů nebo návěsů",
      "Výroba nových silničních nebo kolejových vozidel",
    ]);
  if (code === "9.12" && t >= 5 && !a.regime27)
    return choose("regime27", "Co opatřujete nátěrem?", "Příloha 5, bod 4.5. Porovnejte název činnosti s výrokem povolení.", [
      "Bytové doplňky nebo drobné kožené předměty",
      "Ostatní nátěry kůže",
    ]);
  if (code === "9.13" && t > 5 && !a.regime27)
    return choose("regime27", "Využíváte regenerovaná rozpouštědla opakovaně?", "Posuzujeme souvislý nátěr pásů a svitků.", [
      "Ne",
      "Ano",
    ]);
  if (code === "9.14" && t > 15) {
    if (!a.regime27)
      return choose("regime27", "Co lakujete při výrobě?", "Při přesně 15 t/rok ověřte i zařazení v povolení.", [
        "Osobní automobily",
        "Kabiny nákladních aut a dodávek",
        "Nákladní automobily",
        "Autobusy, trolejbusy či kolejová vozidla",
      ]);
    if (!a.band27 && /^[0-3]$/.test(a.regime27)) {
      const n = [5000, 5000, 2500, 2000][Number(a.regime27)];
      return choose(
        "band27",
        "Jaká je roční produkce v kusech?",
        "U samostatných karoserií na podvozku zkontrolujte zvláštní řádek bodu 4.7.",
        ["Nad " + n, "Nejvýše " + n + (a.regime27 === "0" ? " samonosných karoserií" : "")],
      );
    }
  }
}

export function coatingRule(code: string, a: DutyAnswers, t: number) {
  const match = (headline: string, text: string, period?: "annual" | "threeYears") => ({ headline, text, period });
  const point = a.regime27;
  if (code === "9.5" && (point === "0" || point === "1") && a.band27 === "0" && t >= (point === "0" ? 0.01 : 0.1))
    return match(
      "VOC " + (point === "0" ? 2 : 20) + " mg/m³" + (t > 1 ? ", fugitivní VOC " + (t > 5 ? 10 : 15) + " %" : ""),
      "Celková koncentrace zvolené skupiny ve vlhkém plynu za normálních podmínek. Zajistěte zachycení a odvod v technicky a ekonomicky proveditelné míře. U skupiny § 21 písm. a) řešte náhradu méně škodlivými prostředky. Příloha 5, část I body 2 a 3 a část II bod 2.1.",
      "annual",
    );
  if (code === "9.10" && t >= 0.5) {
    if (point === "0")
      return match(
        "Rozhodují použité nátěrové výrobky",
        "Příloha 5 bod 4.3 písm. a): místo limitů TOC a VOC z této tabulky používejte výhradně vybrané výrobky kategorie B z přílohy 7 vyhovující limitům části II bodu 2. Vyžádejte si údaje o VOC pro použití výrobku. Ostatní činnosti posuďte zvlášť.",
      );
    if (point === "1" || point === "2" || (point === "3" && t < 15))
      return match(
        "TOC 50 mg/m³, fugitivní VOC 25 %",
        "Bod 4.3, vlhký plyn za normálních podmínek. Fugitivní podíl ověřte z bilance.",
        t <= 2 ? "threeYears" : "annual",
      );
  }
  if (code === "9.12" && t >= 5 && (point === "0" || point === "1"))
    return match(
      "VOC " + (point === "0" ? 150 : 75) + " g/m²",
      "Bod 4.5 podle názvu činnosti. Vztáhněte emise VOC na celou plochu výrobku. Číselný odkaz na kód se liší od zákona; přiřazení ověřte v povolení.",
    );
  if (code === "9.13" && t > 5 && (point === "0" || point === "1"))
    return match(
      "TOC " + (point === "0" ? 50 : 150) + " mg/m³, fugitivní VOC 5 %",
      "Bod 4.6 podle názvu činnosti, vlhký plyn za normálních podmínek. Ověřte nesoulad číselného odkazu s povolením.",
    );
  if (code === "9.14" && t > 15 && /^[0-3]$/.test(point ?? "") && /^[01]$/.test(a.band27 ?? "")) {
    const limits = a.band27 === "0" ? [t > 200 ? 35 : 45, 55, t > 200 ? 50 : 70, 70] : [90, 65, 90, 90];
    return match(
      "VOC " + limits[Number(point)] + " g/m²",
      "Bod 4.7. Zahrňte všechny předepsané fáze a plochu podle způsobu lakování včetně připojených dílů. U karoserií upevněných na podvozek ověřte zvláštní řádek nad 3 500 kusů.",
    );
  }
}

// Rozhodnutí pro konkrétní tabulku, nikoli výjimka pro celý zdroj.
export function solventBoundary(code: string, a: DutyAnswers, t: number): DutyCard | undefined {
  if (!(t > 0) || !code.startsWith("9.")) return;
  const note = (headline: string, text: string, state: "review" | "permit" = "permit"): DutyCard => ({
    id: "limits",
    label: "Příloha č. 5, část II",
    state,
    headline,
    text,
    sources: ["annex2", "decreeSolvents"],
  });
  if ((code === "9.14" && t < 15) || (code === "9.10" && a.regime27 === "3" && t > 15))
    return note(
      "Spotřeba neodpovídá zvolenému kódu",
      "U nových vozidel porovnejte projektovanou spotřebu s povolením. Pod 15 t/rok prověřte kód 9.10 a bod 4.3, nad 15 t/rok kód 9.14 a bod 4.7. Zkontrolujte také jednotku vstupu.",
      "review",
    );
  if ((code === "9.14" || (code === "9.10" && a.regime27 === "3")) && t === 15)
    return note(
      "Přesně 15 t/rok: ověřte zařazení výroby vozidel",
      "Na hranici 15 t/rok se překrývá vymezení kódů 9.10 a 9.14. Porovnejte výrok rozhodnutí s body 4.3 a 4.7 a při nejasnosti požádejte krajský úřad o upřesnění. Limity mají různé jednotky.",
      "review",
    );
  if (code === "9.11" && (t < 10 || a.heat === "no"))
    return note(
      t < 10 ? "Spotřeba práškových plastů je pod 10 t/rok" : "Posuzujete jinou fázi než vypalování a chlazení",
      "Bod 4.4 stanoví limit TOC pro vypalování a chlazení od 10 t/rok. U nanášení prášku zkontrolujte zvlášť požadavky na odsávání a prach v povolení.",
    );
  if ((code === "9.12" && t < 5) || (code === "9.13" && t <= 5))
    return note(
      code === "9.12" ? "Nátěry kůže: tabulka začíná na 5 t/rok" : "Pásy a svitky: tabulka platí až nad 5 t/rok",
      "Zadaná spotřeba nedosahuje pásma tabulky. Body 4.5 a 4.6 odkazují na jiný kód než příloha č. 2 zákona. Porovnejte název činnosti a podmínky v rozhodnutí.",
      "review",
    );
  if (code === "9.17" && a.creosote === "yes" && t >= 0.6 && a.solvents === "ordinary")
    return note(
      "Impregnace kreosotem: limit TOC z bodu 7 se neuplatní",
      (t > 5
        ? "Fugitivní emise VOC: " + (t > 200 ? 35 : 45) + " %. "
        : "Do 5 t/rok včetně tabulka nestanoví samostatný podíl fugitivních emisí. ") +
        "Pouze při zjišťování výpočtem místo měření platí měrný limit " +
        (t > 200 ? 9 : 11) +
        " kg VOC na m³ impregnovaného dřeva. Ověřte v rozhodnutí způsob zjišťování a další látky.",
    );
  if (code === "9.5" && a.band27 === "1" && (a.regime27 === "0" || a.regime27 === "1") && t > 1)
    return note(
      "Fugitivní VOC: " + (t > 5 ? 10 : 15) + " %",
      "Souhrnný tok zvolené skupiny je pod hranicí pro koncentraci. V bilanci podle bodu 2.1 vyhodnoťte fugitivní podíl. Další skupiny látek posuďte samostatně.",
    );
}
