import type { Question } from "./questions";
import type { Guidance } from "./results";

// One filing period only. No dates are inferred by rolling the year forward.
export const reportingThrough = "2027-03-31";
export const annualEntry = { next: "rocni", label: "Roční hlášení za rok 2026", note: "Evidence, poplatky nebo obojí" };

export const annualQuestions: Record<string, Question> = {
  rocni: {
    title: "Jaký zdroj jste v roce 2026 provozovali?",
    help: "Tady řešíme pouze roční hlášení za ovzduší. Pokud máte v areálu několik technologií, promítněte je do údajů za celou provozovnu.",
    options: [
      { next: "podani", label: "Vyjmenovaný zdroj v běžné provozovně", note: "Zařazení podle přílohy č. 2 máme ověřené. Nejde o samotný chov ani vojenský objekt." },
      { next: "chov", label: "Pouze chov hospodářských zvířat" },
      { next: "mimoSeznam", label: "Pouze zdroje, které prokazatelně nejsou vyjmenované" },
      { next: "vojensky", label: "Zdroj ve vojenském objektu" },
      { next: "nejasnaEvidence", label: "Zařazení neznáme, provoz se měnil nebo máme jiný případ" }
    ]
  },
  podani: {
    title: "Které roční podání řešíte?",
    help: "Souhrnná provozní evidence popisuje provoz zdrojů. U poplatkového přiznání rozhoduje výpočet za celou provozovnu. I když přiznání nepodáváte, můžete mít povinnost ohlásit evidenci.",
    options: [
      { next: "spe26", label: "Souhrnnou provozní evidenci", note: "F_OVZ_SPE" },
      { next: "poplatek", label: "Poplatkové přiznání", note: "F_OVZ_POPL" },
      { next: "obe", label: "Potřebuji ověřit obě povinnosti" },
      { next: "oprava", label: "Už jsme hlášení odeslali a potřebujeme opravu" }
    ]
  }
};

const evidence: [string, string] = ["F_OVZ_SPE", "Provozní údaje za rok 2026 ohlaste přes ISPOP do 31. března 2027. Provozní evidenci uchovávejte v místě provozu alespoň šest let pro případ kontroly."];
const filing: Guidance = {
  title: "Souhrnná provozní evidence za rok 2026",
  answer: "Ohlaste provozní údaje do 31. března 2027",
  rule: "Jestliže v jedné provozovně pracuje lakovna i kotelna, zkontrolujte, že máte údaje o všech vyjmenovaných zdrojích.",
  duties: [evidence],
  action: "Porovnejte seznam zdrojů s údaji za uplynulý rok. Doplňte změny technologie, provozní dobu a skutečnou spotřebu paliv nebo surovin. Poplatkové přiznání posuďte zvlášť.",
  docs: "Identifikace provozovny, seznam zdrojů, roční spotřeby, provozní hodiny, protokoly a výpočty emisí.",
  offer: "Připravíme souhrnnou provozní evidenci a po dohodě ji za Vás podáme přes ISPOP.",
  service: "ispop", contactLabel: "Probrat hlášení za rok 2026", sources: ["operator", "reporting", "spe"]
};

export const annualResults: Record<string, Guidance> = {
  spe26: filing,
  nejasnaEvidence: {
    ...filing, title: "Nejasný rozsah ročního hlášení", answer: "Nejdřív upřesněte, kdo a které zdroje provozoval",
    rule: "Při převzetí areálu v průběhu roku se mohou doklady týkat různých provozovatelů. Samotný název technologie pro rozhodnutí o hlášení nestačí.",
    duties: undefined, action: "Ke každému zařízení uveďte kapacitu, období provozu a provozovatele. Pokud se měnilo IČO nebo zařazení zdroje, ověřte rozdělení podání s příslušným úřadem.",
    offer: "Projdeme s Vámi podklady a pomůžeme vyjasnit rozsah hlášení.",
    sources: ["operator", "feeLaw", "reporting"]
  },
  oprava: {
    ...filing, title: "Oprava podaného hlášení", answer: "Zjistěte, ve kterém podání je chyba",
    rule: "Například oprava spotřeby paliva může změnit také výpočet emisí. Ověřte dopad na oba formuláře.",
    duties: undefined, action: "Najděte potvrzení o podání, stav v ISPOP a případnou výzvu úřadu. U poplatkového přiznání ověřte postup s krajským úřadem. Hranici pro první řádné podání nepoužívejte k rozhodnutí, zda máte chybu opravit.",
    docs: "Původní potvrzení, opravené hodnoty, rozdíl ve výpočtu a případná lhůta ve výzvě.",
    offer: "Porovnáme podání s evidencí a pomůžeme s opravou.", sources: ["reporting", "feeGuide"]
  }
};

const feeCases = {
  nizky: {
    label: "Méně než 50 000 Kč",
    title: "Řádné poplatkové přiznání podávat nemusíte",
    rule: "Částka za celou provozovnu je pod 50 000 Kč už před uplatněním snížení nebo nevyměření poplatku.",
    detail: "Řádné přiznání se v tomto případě nepodává. Uložte výpočet i podklady, ze kterých jste vycházeli."
  },
  vysoky: {
    label: "Přesně 50 000 Kč nebo více",
    title: "Podejte řádné poplatkové přiznání",
    rule: "Při částce přesně 50 000 Kč se již výjimka pro nižší částky neuplatní. Povinnost podat přiznání posuzujte odděleně od výsledné částky k úhradě.",
    detail: "Přiznání podejte přes ISPOP krajskému úřadu do 31. března 2027. Při uplatnění snížení nebo nevyměření připojte výpočty emisí a poplatku."
  },
  neznamy: {
    label: "Výpočet chybí nebo znám jen částku po snížení",
    title: "Nejdřív dopočítejte částku za celou provozovnu",
    rule: "Pokud Vám po snížení vyšlo například 42 000 Kč, stále potřebujete znát výši před snížením. Podle konečné částky nelze povinnost podat přiznání určit.",
    detail: "Sečtěte poplatky za provozovnu před snížením a nevyměřením. Od 50 000 Kč včetně podejte řádné přiznání přes ISPOP do 31. března 2027."
  }
};

for (const key of ["poplatek", "obe"]) {
  const both = key === "obe";
  const options = Object.entries(feeCases).map(([id, item]) => {
    const next = key + "-" + id;
    annualResults[next] = {
      title: both ? "Obě roční povinnosti za rok 2026" : "Řádné poplatkové přiznání za rok 2026",
      answer: both ? (id === "nizky" ? "Podejte evidenci, přiznání není povinné" :
        id === "vysoky" ? "Do 31. března 2027 podejte oba formuláře" :
        "Ohlaste evidenci a ověřte částku poplatků") : item.title,
      rule: item.rule,
      dutiesTitle: "Vaše podání za rok 2026",
      duties: [...(both ? [evidence] : []), ["F_OVZ_POPL", item.detail]],
      action: both ? "Porovnejte roční údaje ve výpočtu s provozní evidencí. U každého podaného formuláře zvlášť ověřte stav v ISPOP." :
        "Samostatně ověřte ohlášení souhrnné provozní evidence. Povinnost hlásit evidenci nezávisí na výši poplatku.",
      docs: filing.docs + " Výpočet poplatků před případným snížením.",
      offer: "Pomůžeme Vám zkontrolovat emisní údaje pro roční hlášení.",
      service: "ispop", contactLabel: "Probrat podklady pro ISPOP",
      sources: both ? ["operator", "feeLaw", "feeGuide", "reporting"] : ["feeLaw", "feeGuide", "reporting"]
    };
    return { label: item.label, next };
  });
  annualQuestions[key] = {
    title: "Jaká je výše poplatků za celou provozovnu za rok 2026?",
    help: "Pro řádné přiznání použijte součet před snížením pomocí koeficientů a před případným nevyměřením poplatku. Nezadávejte částku za jediný výduch ani součet za více provozoven.",
    options: [...options, { label: "Opravuji již podané přiznání", next: "oprava" }]
  };
}
