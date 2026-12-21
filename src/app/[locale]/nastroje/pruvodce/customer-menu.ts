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
type Screen = { title: string; items: Entry[]; hint?: string; returnLabel?: string; extra?: Entry };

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
  const base = { title: question?.title ?? "", items, hint: question?.help };
  if (!question || limited) return follow ?? base;
  const opt = (key: string) => items.find(i => i.next === key)!;
  // Keep archived links to the old grouped menus usable.
  if (follow) return follow;
  if (id === "start") {
    return { ...base, extra: route("vyzva", "Mám výzvu úřadu", "Vybrat požadovaný doklad") };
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
    if (section === "prostredi") return { title: "Co potřebujete posoudit?", items: [
      route("teplo/ochrana", "Ochrana při práci v horku"),
      route("teplo/chlad", "Zátěž chladem"), route("teplo/klima", "Teplota, vlhkost a proudění vzduchu"),
      panel("osvetleni", "Osvětlení a výpočty") ] };
    if (section === "osvetleni") return { title: "Kde potřebujete ověřit osvětlení?",
      items: question.options.filter(o => o.next.startsWith("svetlo")) };
    const factors = [panel("rizika","Hluk, vibrace a pracovní ovzduší","Také prach, výpary a chemické látky"),
      route("teplo/horko","Zátěž teplem při kategorizaci"),
      panel("prostredi","Mikroklima a osvětlení","Také chlad a ochrana při práci v horku")];
    if (path.includes("vyzvaPrace")) return { title: "Které měření úřad žádá?",
      items: [...factors, route("posouzeni", "Rozsah z výzvy není jasný")] };
    return { ...base, items: [
      route("kategorie/kategorieVic","Kategorizace prací","Nová práce, změna nebo podání na hygienu"),
      opt("posouzeni"), ...factors, opt("vysvetleniPrace") ],
      extra: panel("profese","Vybrat podle profese","Například svářeč, lakýrník nebo řidič VZV") };
  }
  if (id === "kategorieVic") return { ...base,
    extra: { next: "kategorie", label: "Řeším jeden konkrétní faktor", parent: true } };
  // No older-protocol choice here. Show both forms of ongoing work directly.
  if (/^teplo/.test(id) && opt(id+"-nova") && !question.options.some(o=>o.next==="vysledekPrace")) {
    const trial = items.find(o=>o.next===id+"-stavba")!;
    return { ...base, items: [opt(id+"-nova"),
      route(id+"-kontrola","Kontrolujeme současné podmínky"),
      route(id+"-zmena","Měníme podmínky už zařazené práce"),
      opt(id+"-rizika"), trial] };
  }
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
