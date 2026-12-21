import type { resolveGuide } from "./period";
import { choiceMenu } from "./choices";
import type { Question } from "./questions";

type State = ReturnType<typeof resolveGuide>;
type Entry = Question["options"][number] & {
  panel?: string;
  // A shortcut replays ordinary choices, never jumps to a computed result.
  via?: string[];
  codeEntry?: boolean;
  profile?: string;
  parent?: boolean;
};
type Screen = {
  title: string; items: Entry[]; hint?: string; tip?: string; returnLabel?: string; extra?: Entry;
  quick?: { title: string; links: [Entry, Entry] };
};

// Give the visitor a way to identify the right document without suggesting a legal conclusion.
const tips: Record<string, string> = {
  eia: "Máte už vyjádření úřadu? Podívejte se do nadpisu a posledního odstavce. Rozlište žádost o doplnění a závěr zjišťovacího řízení.",
  novyEia: "Podíl zjistíte tak, že kapacitu záměru vydělíte limitem a výsledek vynásobíte stem. Při limitu 100 jednotek odpovídá 25 jednotek přesně 25 %.",
  uzemi: "Porovnejte hranice záměru s hranicemi území i ochranného pásma. Pokud je nemáte ověřené, vyberte poslední možnost.",
  jineVlivy: "Ve stanovisku hledejte, zda orgán ochrany přírody významný vliv výslovně vyloučil. Pokud stanovisko chybí, zvolte poslední možnost.",
  vysledekPrace: "V podkladech vyhledejte zařazení celé práce. Máte-li jen údaj o jednom faktoru, můžete pokračovat i bez znalosti výsledné kategorie.",
  zaverTeplo: "V protokolu rozlište hodnocení tepelné zátěže od výsledku pro celou práci. Pokud máte pouze výsledek pro teplo, vyberte druhou možnost.",
  teploProtokol: "Zkušební provoz stavby ověřte v rozhodnutí stavebního úřadu. Zkoušení stroje ve stávající hale patří do běžného provozu."
};

const jobs = [
  ["Svářeč", "prach", "hlukPrace", "vibrace"],
  ["Pracovník slévárny", "horko", "prach", "hlukPrace"],
  ["Lakýrník", "vypary", "iso", "hlukPrace"],
  ["Řidič vysokozdvižného vozíku", "vibrace", "hlukPrace", "chlad"],
  ["Obsluha obráběcího stroje", "hlukPrace", "prach", "vibrace"],
  ["Montážní pracovník", "vibrace", "svetlo", "ovzdusi"]
];
const buildings = [
  ["Výrobní hala nebo dílna", "pracoviste", "hluk", "vzduch"],
  ["Kanceláře a administrativní budova", "svetlo", "klima", "hluk"],
  ["Restaurace, obchod nebo služby", "hluk", "klima", "svetlo"],
  ["Sklad nebo logistické centrum", "pracoviste", "svetlo", "hluk"],
  ["Bytový nebo rodinný dům", "hluk"],
  ["Jiný objekt", "hluk", "pracoviste"]
];

function panel(next: string, label: string, note?: string): Entry {
  return { next, label, note, panel: next };
}
function route(target: string, label: string, note?: string): Entry {
  const via = target.split("/");
  return { next: via.at(-1)!, label, note, via };
}

export function customerScreen(state: State, section = ""): Screen {
  const { question, path, graph, limited, year2027, airAvailable } = state;
  const id = path.at(-1) ?? "start";
  const menu = choiceMenu(id, question?.options ?? []);
  const follow = menu.find(item => item.next === section)?.followUp;
  const items: Entry[] = menu.map(({ followUp, ...item }) => followUp ? { ...item, panel: item.next } : item);
  const base = { title: question?.title ?? "", items, hint: question?.help, tip: tips[id] };
  if (!question || limited) return follow ?? base;
  const opt = (key: string) => items.find(i => i.next === key)!;
  // Keep archived links to the old grouped menus usable.
  if (follow && id === "vyzvaOvzdusi" && section === "povoleni") return {
    ...follow, items: [
      { ...follow.items.find(o => o.next === "povoleni")!, label: "Povolení provozu nebo provozní řád" },
      route("povoleni/ippc", "Integrované povolení (IPPC)"),
      ...follow.items.filter(o => o.next !== "povoleni")
    ]
  };
  if (follow) return follow;
  if (id === "hlaseni") {
    const reporting = question.options.filter(o => o.next === "ets" || o.next === "overeniEts");
    if (section === "etsVolba") return { title: "Co potřebujete pro EU ETS?", items: reporting };
    return { ...base,
      items: items.filter(o => o.next !== "zadani").flatMap(o => o.next === "ghg"
        ? [route("ghg", "Uhlíková stopa nebo přehled pro odběratele"), panel("etsVolba", "Vykazování a ověření EU ETS")]
        : [o]),
      extra: opt("zadani")
    };
  }
  if (id === "kontrolaPovoleni") return { ...base,
    extra: route("mereni/mereniDruh", "Domluvit termín měření pro konkrétní technologii") };
  if (id === "vyzvaPrace") return { ...base, items: [
    ...items.filter(o => o.next !== "zadani"),
    route("prace/posouzeni", "Úřad žádá měření, rozsah není jasný")
  ], extra: opt("zadani") };
  // Only fold selections which the visitor explicitly makes in the new label.
  // In particular, keep the two uncertain EIA cases separate in the answer trail.
  if (id === "eia") return { ...base, items: [
    route("zamer/novyEia", "Zjistit, zda nový záměr spadá pod EIA"),
    route("zamer/eiaZmena", "Prověřit změnu stávajícího záměru", "Kapacita, technologie, rozsah nebo umístění"),
    ...items.filter(i => i.next !== "zamer")
  ] };
  if (id === "novyEia") return { ...base,
    title: "Jak je nový záměr zařazen podle přílohy č. 1 zákona o EIA?",
    hint: "Porovnejte kapacitu ve stejné jednotce jako v příloze. Pokud zařazení neznáte, vyberte poslední možnost.",
    items: [
      opt("eiaJedna"), opt("eiaDva"),
      route("podlimit/uzemi", "Alespoň 25 % limitu, ale méně než celý limit"),
      route("podlimit/jineVlivy", "Méně než 25 % limitu"),
      route("podlimit/eiaNovy", "Jsme pod limitem, ale nevíme, kterou kapacitu použít"),
      opt("eiaNovy")
    ] };
  if (id === "vyzva") return { ...base, items: [
    route("vyzvaPrace/kategorie", "Kategorizaci prací nebo podklady k ní"),
    { ...opt("vyzvaPrace"), label: "Měření na pracovišti nebo doplnění protokolu", note: "Také práce v kategorii 2R" },
    ...items.filter(i => i.next !== "vyzvaPrace" && i.next !== "zadani")
  ], extra: opt("zadani") };
  if (id === "vyzvaOvzdusi") return { ...base,
    extra: route("povoleni/kontrolaPovoleni", "Zkontrolovat podmínky platného povolení provozu") };
  if (id === "kategorie") {
    const direct = ["kategorieVic", "hlukPrace", "vibrace", "ovzdusi", "horko"];
    if (section === "dalsiFaktory") return {
      title: "Který další faktor nebo režim práce řešíte?",
      items: question.options.filter(o => !direct.includes(o.next))
    };
    return { ...base, items: [
      ...direct.map(key => question.options.find(o => o.next === key)!),
      panel("dalsiFaktory", "Další faktory nebo práce v kategorii 2R", "Chlad, osvětlení, fyzická zátěž a další")
    ] };
  }
  if (id === "horko") return { ...base,
    title: "Kde lidé pracují a máte už hodnocení tepelné zátěže?",
    hint: "Máte-li jen teplotu vzduchu nebo se podmínky od měření změnily, zvolte možnost bez aktuálního hodnocení.",
    items: [
      { ...route("uvnitr", "Uvnitř budovy, bez aktuálního hodnocení"), panel: "bezHodnoceni" },
      route("uvnitr/zaverTeplo", "Uvnitř budovy, máme aktuální protokol pro typickou směnu"),
      { ...route("venku", "Venku, bez aktuálního hodnocení"), panel: "bezHodnoceni" },
      route("venku/teploVenkovniProtokol", "Venku, máme hodnocení pro současný provoz"),
      opt("stridani")
    ] };
  if ((id === "uvnitr" || id === "venku") && section === "bezHodnoceni") return {
    title: "Jaké podklady máte k dispozici?",
    items: items.filter(o => !["zaverTeplo","teploVenkovniProtokol"].includes(o.next))
  };
  if (["prvni", "kategorieDva", "kategorieTri", "teploBez", "teploTeplomer", "teploVenku", "teploProtokol"].includes(id)) {
    // Keep ordinary work first. Display both trial alternatives directly, without
    // assuming the user works in a building under a trial-use decision.
    const trial = menu.find(i => i.followUp?.returnLabel);
    if (trial?.followUp) {
      const standard = id.startsWith("teplo")
        ? ["nova","kontrola","zmena","rizika"].map(k => question.options.find(o => o.next === id + "-" + k)!)
        : items.filter(o => o.next !== trial.next);
      return { ...base, items: [...standard, ...trial.followUp.items.map(o => ({
        ...o, note: o.next.endsWith("-overit") ? "Nejasný režim zkušebního provozu stavby" : trial.note
      }))] };
    }
  }
  if (id === "start") {
    return { ...base,
      items: items.map(o => o.panel === "vyzva"
        ? { ...o, label: "Jiná situace", note: "Více témat nebo nejasné zadání" } : o),
      quick: { title: "Mám výzvu úřadu", links: [
        route("vyzva/vyzvaPrace/kategorie", "Kategorizace prací"), route("vyzva", "Jiný požadavek")
      ] }
    };
  }
  if (id === "prace" && !path.includes("vyzvaPrace")) {
    if (section === "profese") return {
      title: "Jakou práci zaměstnanci vykonávají?",
      items: jobs.map(([name], i) => panel("profese-" + i, name)),
      extra: route("posouzeni", "Jiná profese nebo více profesí")
    };
    const job = jobs.find((_, i) => section === "profese-" + i);
    if (job) {
      const topics: Record<string, Entry> = {
        prach: route("ovzdusi/prach", "Prach, aerosoly nebo svářečské dýmy"),
        vypary: route("ovzdusi/vypary", "Rozpouštědla a výpary"),
        iso: route("ovzdusi/iso", "Pracujeme s diisokyanáty"),
        horko: route("teplo/horko", "Zátěž teplem při kategorizaci"),
        chlad: route("teplo/chlad", "Zátěž chladem"),
        hlukPrace: route("hlukPrace", "Hluk při práci"),
        vibrace: route("vibrace", "Vibrace"),
        svetlo: route("svetlo", "Osvětlení uvnitř budovy"),
        ovzdusi: route("ovzdusi", "Prach nebo chemické látky")
      };
      return { title: job[0] + " – co se při práci skutečně vyskytuje?",
        hint: "Vyberte podle činností ve směně. Příklady u profese neurčují povinná měření.",
        items: [...job.slice(1).map(k => topics[k]), route("posouzeni", "Více vlivů nebo nevím, co měřit")].map(e => ({ ...e, profile: job[0] })),
        extra: panel("faktory", "Další faktory") };
    }
  }
  if (id === "prace") {
    if (section === "rizika") return { title: "Jaký vliv řešíte?", items: [
      route("hlukPrace","Hluk při práci"),route("vibrace","Vibrace"),opt("ovzdusi")
    ] };
    if (section === "faktory") return { title: "Který vliv řešíte?", items: [
      route("hlukPrace", "Hluk"), route("vibrace", "Vibrace"), route("ovzdusi", "Prach a chemické látky"),
      route("teplo", "Teplo, chlad a mikroklima"), panel("osvetleni","Osvětlení"),
      route("posouzeni", "Rozsah potřebujeme upřesnit")
    ] };
    const requested = path.includes("vyzvaPrace");
    if (section === "prostredi") return { title: "Co potřebujete posoudit?", items: [
      ...(!requested ? [route("hlukPrace", "Hluk při práci")] : []),
      route("teplo/ochrana", "Ochrana při práci v horku"),
      route("teplo/chlad", "Zátěž chladem"), route("teplo/klima", "Teplota, vlhkost a proudění vzduchu"),
      panel("osvetleni", "Osvětlení a výpočty") ] };
    if (section === "osvetleni") return { title: "Kde potřebujete ověřit osvětlení?",
      items: question.options.filter(o => o.next.startsWith("svetlo")) };
    const heat = route("teplo/horko","Zátěž teplem při kategorizaci");
    const climate = panel("prostredi", requested ? "Mikroklima a osvětlení" : "Hluk, mikroklima a osvětlení",
      "Také chlad a ochrana při práci v horku");
    if (requested) return { title: "Které měření úřad žádá?", items: [
      panel("rizika","Hluk, vibrace a pracovní ovzduší","Také prach, výpary a chemické látky"),
      heat, climate, route("posouzeni", "Rozsah z výzvy není jasný")
    ] };
    return { ...base, items: [
      route("kategorie/kategorieVic","Kategorizace prací","Nová práce, změna nebo podání na hygienu"),
      climate,
      { ...route("vibrace", "Vibrace", "Nářadí, vozidla a stroje"), icon: "vibrace" },
      { ...opt("ovzdusi"), label: "Prach, výpary a chemické látky" },
      heat, opt("vysvetleniPrace") ],
      quick: { title: "Nevím, co měřit", links: [
        panel("profese","Vybrat podle profese"), route("posouzeni","Upřesnit rozsah měření")
      ] }
    };
  }
  if (id === "kategorieVic") return { ...base,
    extra: { next: "kategorie", label: "Řeším jeden konkrétní faktor", parent: true } };
  if (id === "kolaudace") {
    if (section === "objekt") return { title: "Jaký objekt kolaudujete?",
      items: buildings.map(([name],i)=>panel("objekt-"+i,name)) };
    const building = buildings.find((_,i)=>section==="objekt-"+i);
    if (building) {
      const topics: Record<string,Entry> = {
        hluk: route("kolaudaceHluk","Hluk technologie u sousedních domů"),
        pracoviste: route("kolaudacePrace","Hluk na pracovištích uvnitř provozu"),
        svetlo: route("kolaudaceSvetlo","Osvětlení vnitřních pracovišť s trvalou prací"),
        klima: route("kolaudaceKlima","Mikroklima"),
        vzduch: route("kolaudaceVzduch","Prach nebo chemické látky na pracovišti")
      };
      return { title: building[0] + " – co máte doložit?",
        hint: "Vyberte podle požadavků ke stavbě. Pokud je neznáte, začněte ověřením rozsahu.",
        items: [opt("kolaudaceNevim"),opt("kolaudaceMereni"),...building.slice(1).map(k=>topics[k])]
          .map(o=>({...o,profile:building[0]})), extra: panel("vse","Všechna měření ke kolaudaci") };
    }
    return section === "vse" ? base : { ...base, extra: panel("objekt","Vybrat podle typu stavby") };
  }
  if (id === "hluk") {
    if (section === "doma") return { title: "Odkud hluk přichází?", items: [
      route("byt", "Ze sousedního bytu nebo domu"),
      route("technika/hlukObcan","Z čerpadla, klimatizace nebo větrání"),
      panel("provoz","Z provozovny nebo staveniště"),
      route("doprava","Ze silnice nebo železnice"), opt("hlukNejasny")
    ] };
    if (section === "provoz") return { title: "Co doma slyšíte?",
      items: graph.provozovna.options.filter(o=>["hlukObcan","hoste"].includes(o.next))
        .map(o=>route("provozovna/"+o.next,o.label)) };
    if (section === "plan") return { title: "Co připravujete?", items: [
      route("hlukProvoz/hlukPlan","Nový provoz nebo změnu provozu"),
      route("technika/hlukPlan","Čerpadlo, klimatizaci nebo větrání"),
      opt("stavbaHluk"), opt("akustika")
    ] };
    if (section === "doklad") return { title: "Kde potřebujete doložit hluk?", items: [
      route("hlukProvoz/hlukDoklad","U okolních domů za běžného provozu"),
      route("hlukProvoz/hlukOpatreni","Po protihlukové úpravě"),
      opt("hlukPrace"), opt("akustika"),
      route("hlukProvoz/vysvetleniHluk","Potřebujeme vysvětlit výsledek u domu")
    ] };
    return { title: "V jaké situaci řešíte hluk?", items: [
      panel("doma","Hluk mě ruší doma","Sousedé, technologie, doprava nebo neznámý zvuk"),
      panel("stiznost","Na náš provoz si někdo stěžuje"),
      panel("plan","Připravujeme stavbu nebo instalaci zařízení"),
      panel("doklad","Potřebujeme doložit nebo vysvětlit výsledky","Také hluk při práci")
    ], ...(section === "stiznost" ? { title: "Čeho se stížnost týká?", items: [
      route("hlukProvoz/technika/hlukFirma","Čerpadla, klimatizace nebo větrání"),
      route("hlukProvoz/hlukFirma","Provozu jako celku nebo jiného zdroje")
    ] } : {}) };
  }
  if (id === "zamer") return { ...base, items: [
    { ...opt("novyEia"), note: "Včetně záměru pod limitem nebo s nejasným zařazením" },opt("eiaZmena")
  ] };
  if (id === "emise" && (airAvailable || year2027)) {
    const known = year2027 ? { ...route("zdrojRok","Znám kód zdroje z platného povolení"), panel:"limitVyduchu" }
      : { ...route("zdroj","Znám kód zdroje"), codeEntry:true };
    return { ...base, extra: known };
  }
  if (id === "zdrojRok" && path.includes("kontrolaPovoleni")) {
    const known = opt("limitVyduchu").panel!;
    return { title: "Co potřebujete v povolení ověřit?", items: [
      ...menu.find(o=>o.next===known)!.followUp!.items,
      opt("neznamKod"),opt("zmenaZdroje")
    ] };
  }
  return base;
}
