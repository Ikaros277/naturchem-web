import type { ContactServiceOption } from "@/lib/contact-services";
import { contactUrl } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import { serviceGroups } from "@/lib/service-groups";

// The catalogue and the contact form intentionally group some services differently.
export const routing = {
  kolaudace: ["/mereni-pro-kolaudaci", "Kolaudační měření"],
  hala: ["/mereni-nove-haly", "Měření nové haly"],
  prace: ["/sluzby/pracovni-prostredi", "Měření pracovního prostředí"],
  teplo: ["/sluzby/mereni-tepelna-chladova-zatez", "Měření tepelné a chladové zátěže"],
  iso: ["/sluzby/mereni-diisokyanatu", "Měření pracovního prostředí"],
  hluk: ["/sluzby/mereni-hluku", "Měření hluku a akustika"],
  emise: ["/sluzby/mereni-emisi", "Měření emisí"],
  vibrace: ["/sluzby/mereni-vibraci", "Měření vibrací"],
  svetloNavrh: ["/sluzby/vypocty-osvetleni", "Výpočty osvětlení"],
  svetlo: ["/sluzby/mereni-osvetleni", "Měření osvětlení"],
  klima: ["/sluzby/mereni-mikroklimatu", "Měření mikroklimatu"],
  rozptyl: ["/sluzby/rozptylove-studie", "Rozptylové studie"],
  studie: ["/sluzby/hlukove-studie", "Hlukové studie"],
  akustika: ["/sluzby/akusticke-posudky", "Měření hluku a akustika"],
  model: ["/sluzby/modelove-vypocty", "Modelové výpočty"],
  dopady: ["/sluzby/imisni-dopady", "Imisní a hlukové dopady záměrů"],
  posudek: ["/sluzby/odborne-posudky", "Odborné posudky"],
  rad: ["/sluzby/provozni-rady", "Provozní řády"],
  povoleni: ["/sluzby/povoleni-provozu", "Povolení provozu zdroje"],
  ippc: ["/sluzby/ippc-integrovana-povoleni", "IPPC a integrovaná povolení"],
  eia: ["/sluzby/eia-oznameni-zameru", "EIA a oznámení záměru"],
  zjisteni: ["/sluzby/zjistovaci-rizeni-eia", "EIA a oznámení záměru"],
  priloha: ["/sluzby/technicke-prilohy", "Technické přílohy pro investory"],
  ispop: ["/sluzby/ispop", "ISPOP"],
  ghg: ["/sluzby/ghg-overovani", "GHG"],
  chemie: ["/sluzby/chemicke-latky", "Chemické látky v provozu"],
  skoleni: ["/sluzby/skoleni-chemicke-legislativy", "Školení chemického zákona / chemické legislativy"],
  list: ["/sluzby/bezpecnostni-listy", "Bezpečnostní listy"],
} as const satisfies Record<string, readonly [string, ContactServiceOption]>;

function law(number: string, label: string, anchor: string) {
  const [id, year] = number.split("/");
  return { label: label + " (" + number + " Sb.)", href: "https://e-sbirka.gov.cz/sb/" + year + "/" + id + "#" + anchor };
}

export const sources = {
  noise: law("258/2000", "Ochrana před hlukem, § 30", "par_30"),
  equipment: law("272/2011", "Zdroje hluku, § 2 písm. o)", "par_2"),
  neighbour: { label: "Ombudsman: Kam se obrátit kvůli hluku (PDF)", href: "https://www.ochrance.cz/letaky/hluk/hluk.pdf" },
  civil: law("89/2012", "Sousedské imise, § 1013", "par_1013"),
  category: law("258/2000", "Kategorizace prací, § 37 a 38", "par_37"),
  risky: law("258/2000", "Rizikové práce a evidence, § 39 a 40", "par_39"),
  clp: { label: "ECHA: klasifikace a označování směsí", href: "https://echa.europa.eu/cs/support/mixture-classification/decide-on-classification-and-labelling" },
  crzp: { label: "Centrální registr životního prostředí", href: "https://crzp.mzp.cz/" },
  ghgCompany: { label: "GHG Protocol: výpočet za organizaci", href: "https://ghgprotocol.org/corporate-standard" },
  ghgProduct: { label: "GHG Protocol: výpočet pro výrobek", href: "https://ghgprotocol.org/product-standard" },
  verification: { label: "Evropská komise: vykazování a ověřování v EU ETS", href: "https://climate.ec.europa.eu/areas-action/carbon-markets/eu-emissions-trading-system-eu-ets/monitoring-reporting-and-verification_en" },
  second: { label: "Portál veřejné správy: oznámení druhé kategorie", href: "https://portal.gov.cz/sluzby-vs/zarazeni-prace-do-druhe-kategorie-S29290" },
  higher: { label: "Portál veřejné správy: žádost pro třetí a čtvrtou kategorii", href: "https://portal.gov.cz/sluzby-vs/zadost-o-zarazeni-prace-do-treti-nebo-ctvrte-kategorie-S29065" },
  categoryChange: { label: "Portál veřejné správy: přeřazení prací", href: "https://portal.gov.cz/sluzby-vs/prerazeni-praci-v-kategoriich-S29498" },
  factors: law("432/2003", "Kritéria pro jednotlivé faktory, příloha č. 1", "pril_1"),
  risk: law("262/2006", "Prevence rizik, § 102", "par_102"),
  training: law("262/2006", "Školení zaměstnanců, § 103", "par_103"),
  heat: law("361/2007", "Zátěž teplem, § 3 až 5", "par_3"),
  cold: law("361/2007", "Zátěž chladem, § 6 a 7", "par_6"),
  lighting: law("361/2007", "Osvětlení pracoviště, § 45", "par_45"),
  lightingCheck: law("361/2007", "Ověření elektrického a denního osvětlení, § 45a odst. 4", "par_45a"),
  building2027: { label: "Kolaudace od roku 2027, § 232 odst. 2 (283/2021 Sb.)", href: "https://e-sbirka.gov.cz/sb/2021/283/2027-01-01#par_232" },
  substances: law("361/2007", "Chemické látky a prach", "par_9"),
  vibration: law("272/2011", "Vibrace, § 13 a 14", "par_13"),
  workplace: law("272/2011", "Hluk při práci", "par_3"),
  scope: law("100/2001", "Záměry a jejich změny, § 4", "par_4"),
  annex: law("100/2001", "Seznam záměrů, příloha č. 1", "pril_1"),
  eia: law("100/2001", "Oznámení a zjišťovací řízení, § 6 a 7", "par_6"),
  documentation: law("100/2001", "Dokumentace EIA, § 8", "par_8"),
  building: law("283/2021", "Žádost o kolaudaci, § 232", "par_232"),
  ispopJme: { label: "ISPOP: formuláře pro termín a výsledek měření", href: "https://www.ispop.cz/nasazeni-formularu-jednorazoveho-mereni-emisi-f_ovz_term_jme-a-f_ovz_jme/" },
  ispopTerm: { label: "ISPOP: postup při změně a zrušení termínu (PDF)", href: "https://www.ispop.cz/wp-content/uploads/ISPOP_Manual_F_OVZ_TERM_JME.pdf#page=13" },
  air: law("201/2012", "Vyjmenované zdroje, příloha č. 2", "pril_2"),
  classification: law("201/2012", "Zařazení a sčítání zdrojů, § 4a a 4b", "par_4a"),
  decree: { label: "Vyhláška o přípustné úrovni znečišťování (415/2012 Sb.)", href: "https://e-sbirka.gov.cz/sb/2012/415" },
  parametr: law("415/2012", "Sledování provozního parametru, příloha č. 19", "pril_19"),
  parametrMZP: { label: "MŽP: kdy a jak sledovat provozní parametr (PDF)", href: "https://mzp.gov.cz/system/files/2026-03/OOO-FAQ_provozni_parametr-20260319.pdf" },
  permits: law("201/2012", "Povolování zdrojů, posudek a studie, § 11", "par_11"),
  terms: law("201/2012", "Obsah povolení, § 12", "par_12"),
  operator: law("201/2012", "Povinnosti provozovatele, § 17", "par_17"),
  period: law("415/2012", "Intervaly měření, § 3", "par_3"),
  measurement: law("201/2012", "Zjišťování úrovně znečišťování, § 6", "par_6"),
  protocol: law("201/2012", "Hlášení výsledků měření, § 34 odst. 2 písm. b)", "par_34"),
  ippc: law("76/2002", "Kategorie zařízení, příloha č. 1", "pril_1"),
  ippcDuties: law("76/2002", "Plnění podmínek integrovaného povolení, § 16a", "par_16a"),
  operatingCode: law("415/2012", "Náležitosti provozního řádu, příloha č. 12", "pril_12"),
  ippcChange: law("76/2002", "Změny zařízení, § 16", "par_16"),
  spe: { label: "Portál veřejné správy: ohlášení evidence", href: "https://portal.gov.cz/sluzby-vs/ohlaseni-souhrnne-provozni-evidence-S11978" },
  reporting: { label: "ISPOP: formuláře a termíny pro ovzduší", href: "https://www.ispop.cz/prehled-ohlasovacich-povinnosti/agenda-ovzdusi/" },
  feeLaw: law("201/2012", "Poplatek za znečišťování, § 15 odst. 8", "par_15-odst_8"),
  feeGuide: { label: "ČHMÚ: výpočet a podání přiznání", href: "https://www.chmi.cz/kvalita-ovzdusi/emise-a-zdroje-znecistovani-ovzdusi/souhrnna-provozni-evidence-stacionarnich-zdroju/poplatky-zakon-o-ochrane-ovzdusi" },
  diiso: { label: "REACH – diisokyanáty, příloha XVII, položka 74", href: "https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX%3A32020R1149" },
  reach: { label: "REACH, čl. 31 – bezpečnostní listy", href: "https://eur-lex.europa.eu/eli/reg/2006/1907" },
  ets: { label: "Portál veřejné správy: povolení k emisím skleníkových plynů", href: "https://portal.gov.cz/sluzby-vs/vydavani-povoleni-k-emisim-sklenikovych-plynu-S7863" }
};

// In the preview the default e-Sbírka links still open this year's legislation.
// In the year itself keep the current wording, including any later amendments.
export function sourceHref(key: keyof typeof sources, preview2027: boolean) {
  const { href } = sources[key];
  return preview2027
    ? href.replace(/^(https:\/\/e-sbirka\.gov\.cz\/sb\/2012\/(?:201|415))(?=#|$)/, "$1/2027-01-01")
    : href;
}

type Service = keyof typeof routing;
export type Guidance = {
  title: string;
  answer: string;
  offer: string;
  rule: string;
  action: string;
  docs: string;
  sources: (keyof typeof sources)[];
  service?: Service;
  airGuide?: boolean;
  duties?: [string, string][];
  dutiesTitle?: string;
  context?: [string, string][];
  // Context rows can be localized before presentation, so identify their role
  // without matching the translated wording.
  workplaceExample?: { index: number; factor: string };
  authorityIndex?: number;
  contactLabel?: string;
  enquiry?: string;
};

const catalogue = serviceGroups.flatMap(group => group.items);
export function getService(key: Service) {
  const [path] = routing[key];
  return catalogue.find(item => item.href === path);
}

// Optional commercial choice only. A complaint or a review of a report is
// not a request for a second measurement. Never infer this from a service alone.
export function workplaceExtra(path: string[], result: Guidance) {
  const route = path.join("/");
  if (result.service === "vibrace" && /^prace\/vibrace\/(ruce|telo|stanoviste)\/\1-(nova|kontrola|rizika)$/.test(route)) return "hluk";
  if (result.service === "hluk" && /^(prace|hluk)\/hlukPrace\/hlukPrace-(nova|kontrola|rizika)$/.test(route)) return "vibrace";
}

// Only service names explicitly requested may travel in the link. Never pass answers.
export function enquiryLink(result: Guidance, selectedService?: ContactServiceOption, extra?: "hluk" | "vibrace") {
  const base = contactUrl(result.service ? routing[result.service][1] : selectedService ?? "Jiný požadavek",
    undefined, extra ? [routing[extra][1]] : []);
  return localizeHref(base.replace("#", "&from=pruvodce#"), "cs");
}

const categorisation = "U druhé kategorie zařazuje práci zaměstnavatel a neprodleně ji oznámí krajské hygienické stanici (KHS). O třetí a čtvrté kategorii rozhoduje příslušný orgán ochrany veřejného zdraví.";
const commonHeat = "V charakteristické směně se hodnotí fyzická náročnost práce, podmínky prostředí a doba expozice. Pro rozlišení druhé a třetí kategorie při překročení přípustné teploty záleží i na tom, zda je nutné střídání práce a bezpečnostní přestávky.";
const heatDocs = "Činnosti a jejich délka, zdroje tepla, oděv, přestávky a chlazení pracoviště.";
const building = "Pokud stavba podléhá kolaudaci, dokládáte mimo jiné vyhodnocení zkoušek a měření stanovených jinými předpisy. Další požadavky mohou vyplývat z povolení a stanovisek.";

export const results: Record<string, Guidance> = {
  hlasy: {
    answer: "Kvůli běžným zvukům z bytu měření neobjednávejte",
    title: "Hluk při běžném užívání bytu",
    rule: "Pokud Vás ruší hovory, televize nebo kroky od sousedů, porovnání s limitem pro hluk strojů Vám zpravidla nepomůže. Jiný postup má smysl například u hlučného ventilátoru.",
    action: "Zkuste se sousedem domluvit, případně se obraťte na správce domu. Při probíhajícím rušení nočního klidu můžete kontaktovat obecní policii nebo Policii ČR.",
    docs: "Poznamenejte si dny, časy, délku rušení a místnost, kde zvuk slyšíte.",
    offer: "Pokud se hluk objevil po výměně podlahy, ověřte se správcem domu, zda úprava nezměnila zvukovou izolaci.",
    sources: ["neighbour", "equipment", "civil"]
  },
  hoste: {
    answer: "Hluk hostů řešte s provozovatelem a obcí",
    title: "Hlasy hostů a venkovní hudba",
    rule: "Hovory hostů a venkovní hudební produkce mají jiný režim než hluk chladicí jednotky nebo hudba produkovaná uvnitř provozovny.",
    action: "Upozorněte provozovatele a obraťte se na obec. Při rušení nočního klidu můžete zavolat obecní policii nebo Policii ČR.",
    docs: "Místo, datum, doba rušení a rozlišení hlasů, hudby a hluku technologie.",
    offer: "Pro samotný hluk hlasů nebo venkovní hudby měření podle hygienických limitů nedoporučujeme. Technologii provozovny lze řešit zvlášť.",
    sources: ["noise", "neighbour"]
  },
  konstrukce: {
    answer: "Začněte u zvukové izolace mezi byty",
    title: "Přenos zvuku mezi byty po rekonstrukci",
    rule: "Pokud po výměně podlahy nebo příčky slyšíte běžné zvuky ze sousedního bytu výrazněji, může být příčinou změna zvukové izolace konstrukce.",
    action: "Ověřte se správcem domu, co se změnilo. Stavebnímu úřadu můžete dát podnět k prověření provedených úprav. Pro posouzení konstrukce hledejte specialistu na stavební akustiku.",
    docs: "Popis změny, dotčené místnosti a rozdíl před úpravou a po ní.",
    offer: "Nejdříve ověřte, zda potřebujete zkoušku neprůzvučnosti. Běžné měření hluku technologie na tuto otázku neodpoví.",
    sources: ["neighbour","civil"]
  },
  hlukObcan: {
    answer: "Na hygienu se můžete obrátit i bez vlastního měření",
    title: "Hluk technického zařízení nebo provozovny u domu",
    rule: "Popište krajské hygienické stanici (KHS), co slyšíte, kde a v kterou dobu. U vytápění či větrání může hygienická stanice prověřit i zařízení u rodinného domu.",
    action: "Zkuste nejprve popsat problém provozovateli. Pokud například čerpadlo hučí hlavně v noci, uveďte v podnětu konkrétní hodiny. Provozovatel musí v chráněných prostorech dodržet hygienické limity.",
    docs: "Poloha zařízení vůči domu, dotčená místnost, denní či noční provoz a doba největšího rušení.",
    service: "hluk", offer: "Pokud potřebujete vlastní podklad, upřesníme vhodné místo a dobu měření podle provozu zařízení a hluku v okolí.",
    sources: ["noise","equipment","neighbour"]
  },
  hlukFirma: {
    answer: "Porovnejte časy stížností s chodem strojů",
    offer: "Změříme hluk u okolních domů a v protokolu popíšeme, která zařízení byla při měření v provozu.",
    title: "Hluk stávajícího provozu u okolních domů",
    rule: "Odpovídáte za dodržení hygienických limitů v chráněných prostorech. Hodnota z technického listu stroje popisuje jiné podmínky než zvuk u sousedního domu.",
    action: "Porovnejte časy stížností s provozem strojů. Pokud je to možné, připravte i režim s vypnutým zdrojem, aby šlo odlišit hluk pozadí.",
    docs: "Situace areálu, zdroje a provozní časy, místa stížností a případná výzva KHS.",
    service: "hluk", sources: ["noise","equipment"]
  },
  doprava: {
    answer: "Určete úsek, ze kterého k Vám hluk přichází",
    title: "Dopravní hluk u bydlení",
    rule: "U veřejné komunikace nebo dráhy je podstatné, kdo ji spravuje nebo provozuje. Pohyb vozidel uvnitř průmyslového areálu se může posuzovat jako součást provozovny.",
    action: "Popište úsek a časy rušení správci komunikace nebo provozovateli dráhy. S podnětem k ochraně před hlukem se můžete obrátit na krajskou hygienickou stanici.",
    docs: "Úsek, poloha domu, dotčená fasáda a časy, kdy Vás doprava obtěžuje.",
    service: "hluk", offer: "Probereme s Vámi, zda lze Vaši otázku zodpovědět měřením, nebo je vhodnější hluková studie.", sources: ["noise","equipment","neighbour"]
  },
  hlukNejasny: {
    answer: "S měřením počkejte, až půjde zvuk zachytit",
    title: "Nejprve rozlišit možné zdroje zvuku",
    rule: "Pro volbu postupu je důležité odlišit technické zařízení, dopravu a běžný provoz domácnosti. Podle hlasitosti samotné zdroj ani překročení limitu neurčíte.",
    action: "Zaznamenejte, kdy zvuk začíná a ustává, zda je slyšet venku a ve kterých místnostech je nejsilnější. U správce domu ověřte provoz ventilátorů a vytápění.",
    docs: "Časový záznam, orientační plánek a popis zvuku.",
    service: "hluk", offer: "Podle popisu s Vámi projdeme, zda má cílené měření smysl.", sources: ["equipment","neighbour"]
  },
  teploVenku: {
    answer: "Rozlište práci na slunci a ve stínu",
    offer: "Projdeme s Vámi, kde lidé během směny pracují. Podle toho navrhneme místa a dobu měření tepelné zátěže.",
    title: "Posouzení zátěže při práci venku",
    rule: "Na venkovním pracovišti se tepelná zátěž hodnotí podle výsledné teploty kulového teploměru. Předpověď počasí ani běžný teploměr nevystihnou například účinek přímého slunce.",
    action: "Rozlište práci na slunci a ve stínu, její náročnost a dobu pobytu venku. Při hodnocení tepelné zátěže podle § 3b odst. 5 se zde proudění vzduchu ani relativní vlhkost nezohledňují.",
    docs: "Druh práce, střídání míst, doba expozice, pracovní oděv, zastínění a přestávky.",
    service: "teplo", sources: ["heat","factors","category"]
  },
  teploVenkovniProtokol: {
    answer: "Porovnejte protokol s prací venku během celé směny",
    title: "Kategorizace venkovní práce",
    rule: "U venkovního pracoviště záleží na výsledné teplotě kulového teploměru a na tom, zda měření odpovídá činnostem pracovníka.",
    action: "Zahrňte i ostatní rizikové faktory práce.",
    docs: "Protokol, pracovní režim, časy venku a výsledky hodnocení dalších faktorů.",
    service: "teplo", offer: "Projdeme rozsah měření a navrhneme doplnění pouze u podmínek, které protokol nevystihuje.",
    sources: ["heat","factors","category"]
  },
  stridani: {
    answer: "Rozdělte směnu podle místa práce",
    offer: "Navrhneme měření pro jednotlivá pracoviště podle toho, jak dlouho na nich lidé skutečně pracují.",
    title: "Práce v několika tepelných podmínkách",
    rule: "Při přecházení mezi halou, venkovním prostorem a dalšími místy záleží na průběhu směny. Hodnocení venkovního pracoviště se liší od hodnocení uvnitř budovy.",
    action: "Zapište u každé činnosti místo, dobu, fyzickou náročnost a zdroje sálavého tepla. S odborným pracovištěm ověřte, podle jakého režimu se jednotlivé úseky posuzují.",
    docs: heatDocs, service: "teplo", sources: ["heat","factors","category"]
  },
  kategorieDva: {
    answer: "Zařazení do druhé kategorie oznamte hygieně",
    title: "Nově zahájená práce ve druhé kategorii",
    rule: "V běžném režimu máte na zařazení nové práce do druhé kategorie 30 kalendářních dnů od zahájení jejího výkonu. Zařazení pak neprodleně oznamte příslušnému orgánu ochrany veřejného zdraví, zpravidla krajské hygienické stanici.",
    action: "V oznámení uveďte údaje podle § 37 odst. 4 a přiložte odpovídající protokoly. Zkontrolujte, že hodnocení zahrnuje všechny rozhodující faktory práce. U druhé rizikové kategorie platí jiný postup.",
    docs: "Datum zahájení, údaje o práci a pracovišti, expozice, počty pracovníků a protokoly.",
    service: "prace", offer: "Prověříme dostupné podklady a doplníme chybějící měření pro kategorizaci.", sources: ["category","factors"]
  },
  kategorieTri: {
    answer: "Podejte žádost o zařazení práce",
    title: "Žádost o zařazení nové práce do třetí nebo čtvrté kategorie",
    rule: "O zařazení obvykle rozhoduje krajská hygienická stanice. Zaměstnavatel musí ve standardním režimu předložit žádost do 30 kalendářních dnů od zahájení výkonu práce.",
    action: "Do žádosti zahrňte údaje podle § 37 odst. 3 včetně návrhu kategorie, výsledků hodnocení a opatření k ochraně zdraví. Pro potřebná měření ověřte příslušnou akreditaci nebo autorizaci podle § 38.",
    docs: "Datum zahájení, expozice v charakteristické směně, pracovní režim, počty pracovníků, protokoly a přijatá opatření.",
    service: "prace", offer: "Změříme dohodnuté faktory pracovního prostředí a předáme Vám protokoly k žádosti.", sources: ["category","factors"]
  },
  teploBez: {
    answer: "Naplánujte měření na typickou směnu",
    offer: "Změříme podmínky tam, kde lidé pracují. Dostanete protokol jako podklad pro kategorizaci práce.",
    title: "Podklady pro kategorizaci práce v horku",
    rule: "Pro zařazení práce do kategorie potřebujete vědět, jak náročná je práce a jak dlouho jsou lidé vystaveni teplu. Při překročení přípustné teploty záleží i na tom, zda musí práci střídat a dělat bezpečnostní přestávky.",
    action: "Sepište čas u zdroje tepla, v ostatních částech provozu i na přestávkách. Vyberte směnu odpovídající běžné zátěži.",
    docs: heatDocs, service: "teplo", sources: ["category", "factors", "heat"]
  },
  teploTeplomer: {
    answer: "Vedle teploty vzduchu zohledněte i sálavé teplo",
    offer: "Posoudíme, kde má na pracovníky vliv sálavé teplo, a navrhneme rozsah měření pro Vaše pracoviště.",
    title: "Od teploty vzduchu k posouzení tepelné zátěže",
    rule: "U pece může člověka výrazně zatěžovat sálavé teplo, které běžný teploměr nevystihne. Zohledňuje se také náročnost práce, proudění vzduchu, vlhkost a délka expozice.",
    action: "K záznamu teploty doplňte průběh typické směny. Podle pracoviště vybereme potřebná měření pro hodnocení zátěže.",
    docs: heatDocs, service: "teplo", sources: ["heat","factors","category"]
  },
  teploProtokol: {
    answer: "Podívejte se, kterou část směny protokol zachycuje",
    title: "Jak využít protokol při kategorizaci",
    rule: commonHeat,
    action: "V protokolu ověřte, jaké činnosti, délky expozice a pracovní režimy zahrnuje. Závěr pro teplo posuďte společně s ostatními faktory práce.",
    docs: "Protokol, popis profesí, přijatá opatření a případné dosavadní zařazení práce.",
    service: "teplo", offer: "Porovnáme podklady s dnešními podmínkami. Pokud některá část směny chybí, navrhneme cílené doplnění.", sources: ["category","heat","factors"]
  },
  teploZmena: {
    answer: "Porovnejte tepelnou zátěž před změnou a po ní",
    offer: "Projdeme s Vámi změny práce a zdrojů tepla. Podle dostupných podkladů navrhneme, co potřebujete změřit.",
    title: "Přehodnocení po změně práce v horku",
    rule: "Po změně technologie, fyzické náročnosti nebo délky práce u zdroje tepla mohou původní výsledky popisovat jiné podmínky, než jaké mají zaměstnanci dnes.",
    action: "Porovnejte stav před změnou a po ní. Ověřte, zda se změnila expozice a je nutné upravit opatření nebo kategorizaci. Pokud má změna vliv na zařazení do druhé rizikové, třetí nebo čtvrté kategorie, podejte bezodkladně žádost příslušnému orgánu ochrany veřejného zdraví.",
    docs: "Datum změny, původní a nový průběh směny, případné dřívější protokoly a rozhodnutí.",
    service: "teplo", sources: ["category","heat","risk"]
  },
  ochrana: {
    answer: "Omezte působení tepla už během směny",
    offer: "Změříme tepelnou zátěž a připravíme podklady pro nastavení práce a přestávek.",
    title: "Pracovní režim v horku",
    rule: "Zaměstnavatel musí vyhodnotit riziko a chránit zaměstnance. Potřeba přestávek, úpravy doby práce a ochranných nápojů závisí na podmínkách a pracovní zátěži.",
    action: "Prověřte možnosti omezit sálání, střídat pracovní místa a zajistit odpočinek v chladnějším prostředí. Při akutním přehřívání řešte ochranu pracovníků ihned.",
    docs: heatDocs, service: "teplo", sources: ["heat","risk"]
  },
  chlad: {
    answer: "Zjistěte, jak dlouho lidé pracují v chladu",
    offer: "Podle průběhu směny navrhneme měření zátěže chladem a připravíme protokol.",
    title: "Práce v chladírně nebo venku",
    rule: "Zátěž chladem se posuzuje podle podmínek pracoviště, délky práce a druhu činnosti. Důležité jsou také ochranný oděv a možnosti zahřátí.",
    action: "Rozlište práci uvnitř a venku. Zapište jednotlivé pobyty v chladu i přechody mezi teplotními pásmy. Pro kategorizaci posuzujte typickou směnu.",
    docs: "Teploty pracovišť, délka jednotlivých pobytů, oděv a režim přestávek.",
    service: "teplo", sources: ["cold","factors","category"]
  },
  klima: {
    answer: "Vyberte pracovní místa a dobu, kdy podmínky potřebujete ověřit",
    title: "Mikroklima pracovního místa",
    rule: "Pro hodnocení podmínek potřebujete znát druh práce i režim větrání. Stejné teplotě může odpovídat jiná zátěž při práci vsedě než při ruční manipulaci.",
    action: "Vyznačte, kde lidé sedí nebo stojí, jak dlouho tam pracují a jak se prostor větrá či vytápí. Pokud se potíže objevují jen někdy, poznamenejte si čas a nastavení zařízení v tu chvíli.",
    docs: "Plánek, profese, pracovní doba, způsob vytápění a větrání.",
    service: "klima", offer: "Změříme teplotu, vlhkost a rychlost proudění vzduchu na vybraných pracovních místech.", sources: ["heat","cold"]
  },
  kategorieNova: {
    answer: "Lhůta běží od chvíle, kdy zaměstnanci začnou práci vykonávat",
    title: "Zařazení nové práce",
    rule: "V běžném režimu máte od zahájení výkonu práce 30 kalendářních dnů na zařazení do druhé kategorie nebo na podání žádosti o zařazení do třetí či čtvrté kategorie. Druhou kategorii po zařazení neprodleně oznamte krajské hygienické stanici (KHS).",
    action: "Sepište činnosti během charakteristické směny, jak dlouho trvají a čemu jsou při nich zaměstnanci vystaveni. Posouzení si domluvte včas, aby byly k dispozici potřebné protokoly.",
    docs: "Datum zahájení práce, pracoviště, směnnost, počty pracovníků, ochranná opatření a dostupné podklady o expozici.",
    service: "prace", offer: "Projdeme s Vámi průběh směny a navrhneme, která měření budete pro kategorizaci potřebovat.", sources: ["category","factors"]
  },
  kategorieZmena: {
    answer: "Zkontrolujte, zda změna ovlivní kategorii práce",
    title: "Změna podmínek u stávající práce",
    rule: "Pokud má změna vliv na zařazení do druhé rizikové, třetí nebo čtvrté kategorie, předložte bezodkladně žádost příslušnému orgánu ochrany veřejného zdraví, zpravidla krajské hygienické stanici (KHS). O vyřazení z rizikových prací rozhoduje tento orgán.",
    action: "Porovnejte původní hodnocení s nynější směnou. Pokud změna odůvodňuje běžné zařazení z první do druhé kategorie, zaměstnavatel ho provede do 30 kalendářních dnů od změny a neprodleně oznámí KHS. Při novém rozhodnutí podle § 37 odst. 5 se pro zařazení do druhé kategorie počítá 10 dnů od vykonatelnosti rozhodnutí.",
    docs: "Dosavadní rozhodnutí nebo oznámení, protokoly, datum a popis změny, časy expozice před změnou a po ní.",
    service: "prace", offer: "Porovnáme dosavadní protokoly se změnami v provozu a navrhneme, která měření doplnit.", sources: ["category","categoryChange","factors"]
  },
  kategorieSoubeh: {
    answer: "U každého rizika sledujte dobu, po kterou působí",
    title: "Několik rizik během jedné směny",
    rule: "U každého rozhodujícího faktoru potřebujete znát míru a dobu expozice v charakteristické směně.",
    action: "Například u broušení zaznamenejte dobu práce s nářadím, pobyt u hlučných strojů i dobu v prašném prostředí. Tyto časy se mohou překrývat. Pokud už máte protokoly, ověřte, které činnosti zachycují.",
    docs: "Přehled činností s délkou trvání, používané stroje a materiály, délka a střídání směn, ochranná opatření a případné protokoly.",
    service: "prace", offer: "Navrhneme společný termín pro měření hluku, vibrací nebo prašnosti podle průběhu směny.", sources: ["category","factors"]
  },
  kategorieJine: {
    answer: "Pro fyzickou zátěž a pracovní polohu potřebujete jiné posouzení",
    title: "Určení odbornosti pro posouzení práce",
    rule: "Fyzická zátěž a pracovní poloha mají vlastní kritéria. Měření hluku nebo mikroklimatu je nenahrazuje. " + categorisation,
    action: "Rozlište manipulaci s břemeny, opakované pohyby a dlouhé setrvání v poloze. Ověřte, jaké odborné hodnocení nebo měření pro daný faktor potřebujete.",
    docs: "Popis operací a délka cyklů, hmotnosti břemen a požadavek KHS.",
    offer: "Upřesníme, které faktory spadají do našich měření. U ostatních si nejprve ověřte potřebnou odbornost pracoviště.", sources: ["category","factors"]
  },
  posouzeni: {
    answer: "Začněte přehledem profesí a činností",
    offer: "Pro každou profesi navrhneme rozsah měření podle činností, které zaměstnanci během směny vykonávají.",
    title: "Rozsah měření pracovního prostředí",
    rule: "Zaměstnavatel vyhledává a hodnotí rizika. U každé práce rozhoduje druh zátěže a délka expozice během směny.",
    action: "Sestavte přehled profesí a běžných operací. Zahrňte i údržbu, čištění a zásobování, pokud jsou součástí práce. K němu přiřaďte dostupná měření.",
    docs: "Průběh směny, používané látky a stroje, hygienické podmínky a případné dřívější hodnocení.",
    service: "prace", sources: ["risk","category","factors"]
  },
  hlukPrace: {
    answer: "Do hodnocení hluku zahrňte celou směnu",
    offer: "Změříme hluk při jednotlivých činnostech a připravíme protokol pro kategorizaci práce.",
    title: "Expozice zaměstnanců hluku",
    rule: "Pro kategorizaci se hodnotí hluk, kterému je pracovník vystaven při jednotlivých činnostech v průběhu směny. Hladina u jednoho stroje nemusí vystihnout jeho celou práci.",
    action: "Rozdělte směnu podle pracovišť a doby používání jednotlivých zařízení. Poznamenejte také nárazy, rázy a krátké hlučné operace.",
    docs: "Profese, stroje, časy jednotlivých operací a používané chrániče sluchu.",
    service: "hluk", sources: ["workplace","category","factors"]
  },
  svetlo: {
    answer: "Osvětlení posuzujte přímo v místě práce",
    offer: "Změříme umělé osvětlení tam, kde zaměstnanci pracují, a předáme Vám protokol s výsledky.",
    title: "Osvětlení pracovních míst",
    rule: "Pro posouzení osvětlení rozhoduje skutečný zrakový úkol. Montáž drobných dílů vyžaduje jiné podmínky než pohyb po chodbě. Samotná osvětlenost neurčuje kategorii práce pro zrakovou zátěž.",
    action: "Vyznačte místa práce, roviny úkonů a provozní režimy svítidel. Odlište umělé osvětlení od požadavku na denní světlo.",
    docs: "Plánek místností, popis práce, druh osvětlení a účel protokolu.",
    service: "svetlo", sources: ["lighting","factors"]
  },
  ruce: {
    answer: "Počítejte čas se zapnutým nářadím v rukou",
    offer: "Změříme vibrace u používaného nářadí při práci s Vaším materiálem.",
    title: "Vibrace přenášené na ruce",
    rule: "Pro expozici je podstatná velikost vibrací a skutečná doba práce s vibrujícím nástrojem. Celá směna může zahrnovat i dlouhé úseky bez vibrací.",
    action: "Rozlište nástroje, materiál a čas, kdy má pracovník ruce v kontaktu s běžícím nářadím.",
    docs: "Typy nástrojů, činnosti, doby používání a počty pracovníků.",
    service: "vibrace", sources: ["vibration","category","factors"]
  },
  telo: {
    answer: "U řidiče rozlište dobu jízdy a čekání",
    offer: "Změříme vibrace přenášené na celé tělo při běžné jízdě nebo obsluze stroje.",
    title: "Celkové vibrace u řidičů a obsluhy",
    rule: "U řidiče rozhodují vibrace působící přes sedadlo, u stojící obsluhy přes podlahu. Výsledek souvisí s délkou expozice, povrchem a režimem jízdy.",
    action: "Rozdělte směnu na jízdu s nákladem, bez nákladu, čekání a další činnosti. Pokud řidič také obsluhuje pevný stroj, uveďte zvlášť, kde a jak dlouho u něj pracuje.",
    docs: "Druh vozidla nebo stroje, povrch, trasa a doba práce.",
    service: "vibrace", sources: ["vibration","category","factors"]
  },
  stanoviste: {
    title: "Celkové vibrace u pevného stroje",
    answer: "Rozlište dobu u běžícího stroje a práci mimo něj",
    rule: "U lisu může obsluha stát na plošině, při kontrole výrobků zase u vedlejšího stolu. Pro posouzení je důležité, kde se člověk při jednotlivých úkonech nachází.",
    action: "U každého stanoviště uveďte, zda obsluha sedí nebo stojí. Zapište délku pracovního cyklu, dobu u stroje a to, které další stroje běží současně.",
    docs: "Typ stroje, rozmístění stanovišť, průběh cyklu a čas obsluhy na každém místě.",
    offer: "Projdeme s Vámi způsob přenosu vibrací na obsluhu a navrhneme místa a dobu měření při běžné práci.",
    service: "vibrace", sources: ["vibration","category","factors"]
  },
  oboji: {
    answer: "Zjistěte, kde je pracovník s vibrujícím zařízením v kontaktu",
    offer: "Podle popisu práce rozlišíme, zda má smysl měřit vibrace na ruce, na celé tělo nebo oba způsoby přenosu.",
    title: "Vibrace na ruce i celé tělo",
    rule: "Přenos vibrací na ruce a na celé tělo se hodnotí odděleně. U jedné profese se mohou oba způsoby střídat.",
    action: "Vypište, kdy pracovník řídí vozidlo, obsluhuje stroj nebo používá ruční nástroj.",
    docs: "Stroje, nástroje, časy a kontaktní místa při práci.",
    service: "vibrace", sources: ["vibration","category","factors"]
  },
  iso: {
    answer: "Zahrňte i míchání a čištění nářadí",
    offer: "Z bezpečnostních listů vybereme diisokyanáty, které připadají v úvahu, a navrhneme odběry při konkrétních činnostech.",
    title: "Expozice diisokyanátům",
    rule: "Expozice závisí na složení přípravků a způsobu práce. Při míchání, stříkání a čištění se může lišit.",
    action: "V bezpečnostních listech vyhledejte složky a údaje o omezování expozice. Ke každé operaci doplňte délku, způsob aplikace a odsávání.",
    docs: "Aktuální bezpečnostní listy složek, pracovní postup, doby operací a ochranné prostředky.",
    service: "iso", sources: ["risk","substances","category"]
  },
  prach: {
    answer: "Zjistěte, jaký prach lidé při práci vdechují",
    offer: "Podle zpracovávaného materiálu a způsobu práce navrhneme odběry prachu v pracovním prostředí.",
    title: "Prach, aerosoly a dýmy na pracovišti",
    rule: "Pro posouzení expozice je důležité složení materiálu a způsob, jakým prach nebo dým vzniká. Měření na výduchu popisuje emise ven, nikoli expozici pracovníka.",
    action: "Ke každé operaci přiřaďte materiál, povrchovou úpravu, spotřební materiál a dobu práce s odsáváním i bez něj.",
    docs: "Druhy materiálů, operace, délka práce, odsávání a případné protokoly.",
    service: "prace", sources: ["risk","substances","factors"]
  },
  vypary: {
    answer: "Zapište i krátké práce s otevřenými nádobami",
    offer: "Z bezpečnostních listů a popisu práce vybereme látky pro měření v pracovním ovzduší.",
    title: "Chemické látky v pracovním ovzduší",
    rule: "Expozici ovlivňuje složení a množství výrobků, větrání i délka práce. Významné mohou být i krátké úkony s otevřenými nádobami.",
    action: "Přiřaďte ke každému výrobku činnost během směny. Zahrňte i odmašťování, čištění a údržbu.",
    docs: "Bezpečnostní listy, spotřeby, doby expozice a způsob odsávání.",
    service: "prace", sources: ["substances","risk","category"]
  },
  list: {
    answer: "Rozhoduje, komu a kam výrobek dodáváte",
    offer: "Připravíme nový bezpečnostní list nebo zkontrolujeme, co ve stávajícím listu upravit.",
    title: "Bezpečnostní list pro látku nebo směs",
    rule: "Povinnosti při předávání bezpečnostního listu se řídí mimo jiné článkem 31 nařízení REACH. Rozhoduje role v dodavatelském řetězci, složení, klasifikace a způsob dodání.",
    action: "Ujasněte si, zda výrobek pouze používáte, nebo jej dodáváte dál. U dodávané směsi ověřte také cílový stát, jazyk a soulad etikety s klasifikací.",
    docs: "Role firmy, účel a trh výrobku, stávající list a etiketa. Citlivé složení sdílejte až po dohodě.",
    service: "list", sources: ["reach"]
  },
  chemProvoz: {
    answer: "Porovnejte bezpečnostní listy s tím, co lidé používají",
    offer: "Projdeme s Vámi seznam přípravků, značení a podmínky používání i skladování.",
    title: "Chemické látky používané v provozu",
    rule: "Zaměstnavatel posuzuje rizika práce s látkami podle jejich vlastností a skutečných podmínek použití.",
    action: "Spárujte obaly s aktuálními bezpečnostními listy. Zkontrolujte skladování, vzájemnou slučitelnost látek, potřebné větrání a ochranu pracovníků.",
    docs: "Seznam výrobků, používaná množství, bezpečnostní listy a popis skladu.",
    service: "chemie", sources: ["substances","risk","reach"]
  },
  skoleni: {
    answer: "Přizpůsobte školení konkrétní práci s látkami",
    offer: "Podle používaných přípravků domluvíme témata školení pro jednotlivé skupiny zaměstnanců.",
    title: "Školení pro konkrétní chemické látky",
    rule: "Školení zaměstnanců se vztahuje k práci a rizikům, kterým jsou vystaveni. Zaměstnavatel určuje obsah, četnost a ověřování znalostí. Pro vybrané látky platí i zvláštní požadavky.",
    action: "Oddělte potřeby obsluhy, skladu a vedoucích pracovníků. Podle složení přípravků ověřte, zda potřebujete také zvláštní školení, například k diisokyanátům.",
    docs: "Profese, používané látky, bezpečnostní listy, počet účastníků a očekávaný výstup.",
    service: "skoleni", sources: ["training","diiso"]
  },
  novyZdroj: {
    answer: "Před spuštěním ověřte, zda potřebujete povolení",
    offer: "Prověříme zařazení technologie a připravíme potřebné podklady i žádost o povolení provozu.",
    title: "Povolení nového stacionárního zdroje",
    rule: "Vyjmenovaný zdroj podle přílohy č. 2 vyžaduje povolení k provozu. U zařízení v režimu IPPC může potřebné podmínky obsahovat integrované povolení.",
    action: "Nejdříve ověřte činnost, projektovanou kapacitu a případné sčítání zdrojů. Poté zjistěte, jaké podklady jsou potřeba už pro povolení záměru a které pro provoz.",
    docs: "Popis technologie, kapacity, paliva či suroviny, výduchy a ostatní zdroje v provozovně.",
    service: "povoleni", airGuide: true, sources: ["air","permits","terms","operator"]
  },
  bezPovoleni: {
    answer: "Nejprve ověřte oprávnění k provozu",
    offer: "Pomůžeme určit kód zdroje a připravit žádost o povolení provozu.",
    title: "Zdroj v provozu bez doloženého povolení",
    rule: "Vyjmenovaný zdroj smíte provozovat jen s potřebným povolením. Technologii může zahrnovat i integrované povolení celého zařízení.",
    action: "Pokud oprávnění k provozu nemůžete ověřit, obraťte se hned na krajský úřad. Popište technologii a její kapacitu. Samotné měření ani podaná žádost povolení nenahradí.",
    docs: "Datum zahájení provozu, technické listy, celkové kapacity, suroviny, výduchy a přehled dalších zdrojů.",
    service: "povoleni", enquiry: "Prověření zařazení zdroje a povolení provozu", airGuide: true, sources: ["air","operator","permits"]
  },
  zmenaZdroje: {
    answer: "Před změnou technologie ověřte zařazení zdroje",
    offer: "Porovnáme obě varianty technologie a připravíme podklady pro případnou změnu povolení.",
    title: "Změna technologie nebo kapacity",
    rule: "Změna může zasáhnout do zařazení zdroje, rozsahu povolení i požadavků na rozptylovou studii. Rozhodující je také dopad na emise a napojení výduchů.",
    action: "Porovnejte současnou a plánovanou kapacitu, paliva, suroviny a výduchy. Pokud máte povolení, vyznačte rozdíly oproti schválenému stavu. S příslušným úřadem si předem vyjasněte, zda je potřeba nové povolení nebo změna stávajícího.",
    docs: "Popis změny, kapacity před a po změně, paliva, emise a případná rozhodnutí.",
    service: "povoleni", airGuide: true, sources: ["air","permits","terms"]
  },
  mereni: {
    answer: "Termín měření určete podle zdroje a jeho provozu",
    offer: "Ujasníme si s Vámi, které látky a výduchy měřit. Domluvíme termín a předáme Vám protokol s výsledky.",
    title: "Jednorázové měření emisí",
    rule: "První spuštění zařízení, změna technologie a pravidelná kontrola mohou mít různé lhůty. U každého výduchu si ověřte, které látky máte měřit a které můžete stanovit výpočtem.",
    action: "V průvodci zdrojem zadejte kód z povolení. Pokud ho neznáte, vyberte činnost. U povinného jednorázového měření ohlaste jako provozovatel termín přes ISPOP nejméně 5 pracovních dnů předem.",
    docs: "Popis zařízení nebo kód zdroje, datum spuštění či změny, seznam výduchů a případně poslední protokol.",
    service: "emise", airGuide: true, sources: ["measurement","period","terms","ispopJme"]
  },
  rad: {
    answer: "Podívejte se do sloupce C u svého zdroje",
    offer: "Zpracujeme provozní řád nebo ho upravíme podle změn ve Vaší technologii.",
    title: "Provozní řád zdroje",
    rule: "U zdrojů označených ve sloupci C v příloze č. 2 je provozní řád součástí povolení provozu. Podmínky se mohou lišit i v rámci jednoho kódu.",
    action: "Při změně technologie porovnejte skutečný chod zařízení, odlučování a postup při poruše se schválenou verzí. Zjistěte, jak změnu promítnout do povolení.",
    docs: "Zařazení zdroje, technologické schéma, režimy provozu a dostupná dokumentace.",
    service: "rad", airGuide: true, sources: ["air","terms","operatingCode"]
  },
  posudek: {
    answer: "Posudek hodnotí zdroj, rozptylová studie jeho vliv na okolí",
    offer: "Projdeme požadavek úřadu a připravíme odborný posudek pro dané řízení.",
    title: "Odborný posudek k ochraně ovzduší",
    rule: "Které dokumenty budete potřebovat, záleží na typu řízení, zařazení zdroje a rozsahu změny.",
    action: "Ve výzvě úřadu ověřte přesný název dokumentu. V zadání rozlište stávající a projektovaný stav a uveďte všechny související zdroje.",
    docs: "Požadavek úřadu, popis zařízení a odlučování, kapacita a bilance surovin.",
    service: "posudek", sources: ["permits","air"]
  },
  ippcZmena: {
    answer: "Změnu s možným vlivem na životní prostředí ohlaste úřadu",
    offer: "Připravíme popis změny a podle rozsahu také žádost o změnu integrovaného povolení.",
    title: "Změna zařízení s integrovaným povolením",
    rule: "Plánovanou změnu, která může mít důsledky pro životní prostředí, hlásí provozovatel úřadu. Ten posoudí význam změny a potřebu upravit integrované povolení.",
    action: "Před změnou popište, jak se liší stávající a budoucí kapacita, spotřeba, emise, nakládání s odpady a vodami. S úřadem vyjasněte další postup.",
    docs: "Platné integrované povolení včetně změn, schéma a srovnání obou stavů.",
    service: "ippc", sources: ["ippcChange","ippc"]
  },
  ippcNove: {
    answer: "Porovnejte kapacitu zařízení s hranicí pro Vaši činnost",
    offer: "Prověříme činnosti v areálu a pomůžeme Vám s žádostí o integrované povolení.",
    title: "Spadá zařízení pod integrované povolování?",
    rule: "Rozhodují činnosti vymezené v příloze č. 1 zákona o integrované prevenci a případné kapacitní hranice. U více činností se uplatňují i pravidla pro sčítání.",
    action: "Porovnejte činnosti a projektované kapacity v jednotkách dané položky. Do popisu zahrňte i technicky související procesy.",
    docs: "Umístění, seznam linek, technologické vazby, projektované výkony a povolení, pokud už byla vydána.",
    service: "ippc", sources: ["ippc"]
  },
  chov: {
    answer: "Za samotný chov souhrnnou provozní evidenci nehlásíte",
    title: "Samotný chov hospodářských zvířat",
    rule: "Na provozovatele samotného chovu se podle § 17 odst. 4 zákona o ochraně ovzduší nevztahuje povinnost ohlásit souhrnnou provozní evidenci podle odst. 3 písm. c).",
    action: "Samostatně prověřte případnou kotelnu, sušárnu a další zdroje v areálu. Výjimku pro chov nelze automaticky vztáhnout na celou provozovnu nebo na jiná hlášení.",
    docs: "Seznam ostatních technologií a jejich projektované kapacity.",
    offer: "Za samotný chov kvůli této evidenci službu objednávat nemusíte.", airGuide: true, sources: ["operator","air"]
  },
  vojensky: {
    answer: "Výjimka závisí na tom, kdo objekt provozuje",
    title: "Souhrnná evidence ve vojenském objektu",
    rule: "Výjimka z ohlašování se podle § 17 odst. 3 písm. c) týká zdroje ve vojenském objektu provozovaném Ministerstvem obrany nebo jím zřízenou organizací.",
    action: "Ověřte provozovatele objektu. Rozlišujte vedení a uchovávání evidence od jejího ohlašování. U ostatních objektů ověřte běžné podmínky pro daný zdroj.",
    docs: "Zařazení zdroje a informace o provozovateli objektu.",
    offer: "Režim hlášení ověřte s osobou odpovědnou za ochranu ovzduší v objektu. Údaje o objektu neposílejte přes veřejný formulář.",
    sources: ["operator"]
  },
  mimoSeznam: {
    answer: "Za nevyjmenovaný zdroj tuto evidenci nehlásíte",
    title: "Souhrnná evidence u nevyjmenovaného zdroje",
    rule: "Povinnost ohlašovat souhrnnou provozní evidenci podle § 17 odst. 3 písm. c) se váže na vyjmenované zdroje.",
    action: "Pokud se technologie nebo výkon změnily, znovu prověřte zařazení včetně pravidel pro sčítání zdrojů. Ostatní zdroje a další povinnosti posuzujte samostatně.",
    docs: "Popis technologie, kapacity a další zdroje v provozovně.",
    offer: "Za potvrzený nevyjmenovaný zdroj tuto evidenci do ISPOP nezadávejte. Při pochybnostech znovu projděte zařazení.",
    airGuide: true, sources: ["operator","air"]
  },
  spe: {
    answer: "Pro roční hlášení si pohlídejte 31. březen",
    offer: "Připravíme souhrnnou provozní evidenci a po dohodě za Vás hlášení podáme přes ISPOP.",
    title: "Souhrnná provozní evidence do ISPOP",
    rule: "Pokud máte povinnost hlásit souhrnnou provozní evidenci, podáváte přes ISPOP údaje za předchozí kalendářní rok. U samotného chovu hospodářských zvířat platí výjimka.",
    action: "Ověřte zařazení každého zdroje v provozovně a případné výjimky podle § 17 odst. 3 a 4. Pro hlášení porovnejte evidenci se skutečnou spotřebou a dobou provozu za celý rok.",
    docs: "Identifikace provozovny, seznam zdrojů, roční spotřeby, provozní hodiny a výsledky měření nebo výpočtů emisí.",
    service: "ispop", airGuide: true, sources: ["operator","air","spe"]
  },
  ghg: {
    answer: "Upřesněte si s odběratelem, co má výpočet zahrnout",
    title: "Uhlíková stopa pro odběratele",
    rule: "Odběratel může žádat údaje za celou firmu, jednu provozovnu nebo za výrobek. Z žádosti o uhlíkovou stopu samotné nelze usuzovat na povinnost vykazovat emise v EU ETS.",
    action: "Potvrďte s odběratelem období, hranice výpočtu, jednotku a požadovanou metodiku. U výrobku si ujasněte, které fáze životního cyklu zahrnout.",
    docs: "Zadání odběratele, přehled energií a paliv, výroby, materiálů a dopravy v požadovaném rozsahu.",
    service: "ghg", offer: "Spočítáme emise skleníkových plynů a připravíme podklady pro odběratele.", sources: ["ets"]
  },
  ets: {
    answer: "Vycházejte ze schváleného monitorovacího plánu",
    title: "Emisní data pro EU ETS",
    rule: "Pro zařízení v režimu EU ETS je při vykazování klíčový schválený monitorovací plán. Hlášení do ISPOP má odlišné zadání.",
    action: "Porovnejte používaná paliva, zdrojové toky a měřidla s plánem. Ujasněte si, zda potřebujete zpracovat výpočet, nebo zajistit nezávislé ověření.",
    docs: "Monitorovací plán, evidence spotřeb a podklady k použitým faktorům za vykazované období.",
    service: "ghg", offer: "Zkontrolujeme vstupní data a připravíme výpočty. Nezávislé akreditované ověření EU ETS nezajišťujeme.", sources: ["ets"]
  },
  eiaJedna: {
    answer: "U záměru kategorie I počítejte s posouzením EIA",
    offer: "Projdeme s Vámi varianty projektu a připravíme podklady pro oznámení záměru.",
    title: "Nový záměr v kategorii I",
    rule: "Pokud nový záměr skutečně naplňuje uvedenou položku kategorie I včetně případné limitní hodnoty, v běžném režimu podléhá posouzení EIA vždy.",
    action: "S příslušným úřadem vyjasněte zahájení procesu a rozsah podkladů. Při přípravě projektu počítejte také s dokumentací EIA a prověřte významné vlivy včetně souběhu s okolními záměry.",
    docs: "Bod přílohy č. 1, kapacita a jednotka, poloha, varianty, bilance, doprava a dostupná vyjádření.",
    service: "eia", sources: ["scope","annex","eia","documentation"]
  },
  eiaDva: {
    answer: "O dalším posouzení rozhodne zjišťovací řízení",
    offer: "Zpracujeme oznámení záměru a upřesníme, které odborné přílohy budete potřebovat.",
    title: "Nový záměr v kategorii II",
    rule: "Pokud nový záměr odpovídá položce kategorie II a splňuje i případný limit, úřad nejprve posoudí, zda bude třeba pokračovat v procesu EIA.",
    action: "Připravte oznámení záměru pro příslušný úřad. Rozsah případné další dokumentace upřesníte podle výsledku řízení.",
    docs: "Položka přílohy č. 1, projektovaná kapacita, situace, technologie, dopravní napojení a popis vlivů.",
    service: "zjisteni", sources: ["scope","annex","eia"]
  },
  eiaNovy: {
    answer: "K zařazení záměru potřebujete znát jeho kapacitu",
    offer: "Projdeme s Vámi jednotlivé části projektu a ověříme, ke kterým položkám zákona se vztahují.",
    title: "Zařazení nového záměru pro EIA",
    rule: "Zařazení vychází z druhu činnosti a kapacity podle přílohy č. 1 zákona o EIA. Pokud nový záměr splňuje podmínky kategorie I, posuzuje se vždy. U kategorie II při splnění podmínek rozhodne o dalším posouzení zjišťovací řízení.",
    action: "Vypište jednotlivé části projektu a jejich kapacity v jednotkách uvedených v příloze. Zahrňte i související činnosti, umístění a možný vliv na lokality Natura 2000.",
    docs: "Situace na mapě, soupis činností, projektované kapacity, doprava a varianty.",
    service: "eia", sources: ["scope","annex","eia"]
  },
  eiaZmena: {
    answer: "Porovnejte původní záměr s navrhovanou změnou",
    offer: "Porovnáme současný provoz s návrhem a prověříme dopady změny na okolí.",
    title: "Rozšíření provozu nebo změna záměru",
    rule: "U změn zákon rozlišuje například rozsah samotného navýšení, nové technologie a možnost významných negativních vlivů. Dřívější závěr pro původní záměr nemusí pokrýt novou variantu.",
    action: "Uveďte kapacitu před změnou i po ní. Pokud zůstává stejná, popište například změnu technologie, umístění nebo dopravních tras. Porovnejte vlivy obou variant na okolí.",
    docs: "Situace obou stavů, přehled změn a případná původní rozhodnutí a stanoviska.",
    service: "eia", sources: ["scope","annex"]
  },
  eiaMaly: {
    answer: "U menšího záměru záleží i na umístění",
    offer: "Podíváme se na mapu, činnosti a kapacity. Pomůžeme Vám určit, zda připravit oznámení podlimitního záměru.",
    title: "Prověření podlimitního nebo nejasného záměru",
    rule: "I u podlimitního záměru může rozhodovat umístění, podíl z limitní hodnoty a povaha zásahu. Samostatně se prověřují možné významné vlivy na evropsky významné lokality a ptačí oblasti.",
    action: "Nechte ověřit konkrétní bod přílohy č. 1 a postup podle § 4. Při nejasném zařazení projednejte s příslušným úřadem, zda bude potřebovat oznámení podlimitního záměru.",
    docs: "Parcelní čísla, mapa, činnost, maximální kapacita a dostupná vyjádření ochrany přírody.",
    service: "zjisteni", sources: ["scope","annex","eia"]
  },
  oznameni: {
    answer: "Ověřte, který typ oznámení úřad potřebuje",
    offer: "Zpracujeme oznámení záměru a domluvíme s Vámi rozsah odborných příloh.",
    title: "Oznámení záměru",
    rule: "Pro oznámení záměru stanoví rozsah podkladů příloha č. 3 zákona o EIA. U kategorie I popište také hlavní zvažované varianty a důvody výběru s ohledem na životní prostředí.",
    action: "Sjednoťte kapacity, varianty a údaje o dopravě ve všech přílohách. Určete, které vlivy je potřeba doložit výpočtem nebo průzkumem.",
    docs: "Situační výkres, technologický popis, bilance, doprava a dosavadní stanoviska.",
    service: "eia", sources: ["scope","eia"]
  },
  zjisteni: {
    answer: "Nejprve zkontrolujte lhůtu ve výzvě úřadu",
    offer: "Projdeme připomínky a domluvíme s Vámi, které části oznámení nebo studie doplníme.",
    title: "Doplnění podkladů ke zjišťovacímu řízení",
    rule: "Rozhodující je konkrétní výzva, její rozsah a lhůta. Požadavek na doplnění oznámení sám o sobě neurčuje výsledek řízení.",
    action: "Ke každému bodu výzvy přiřaďte výkres, údaj nebo studii, kterou jej doložíte. Při změně vstupů zkontrolujte také navazující výpočty.",
    docs: "Výzva včetně lhůty, odevzdaná verze oznámení a související odborné přílohy.",
    service: "zjisteni", sources: ["eia"]
  },
  eiaAno: {
    answer: "Závěr řízení použijte jako zadání pro dokumentaci EIA",
    offer: "Projdeme požadavky úřadu a připravíme dohodnuté odborné podklady pro dokumentaci EIA.",
    title: "Dokumentace pro další posuzování EIA",
    rule: "Podle zvoleného závěru bude úřad záměr dále posuzovat. Při přípravě dokumentace se vychází z požadavků uvedených v závěru a z obdržených vyjádření.",
    action: "Předejte závěr autorizovanému zpracovateli dokumentace. S projektantem dohodněte varianty a rozsah odborných studií podle jednotlivých požadavků.",
    docs: "Závěr zjišťovacího řízení, vyjádření, oznámení, jeho přílohy a aktuální projekt.",
    service: "eia", sources: ["eia","documentation"]
  },
  eiaNe: {
    answer: "Ověřte, že rozhodnutí platí pro dnešní podobu projektu",
    title: "Záměr bez dalšího posuzování EIA",
    rule: "Rozhodnutí, že se záměr nebude dále posuzovat, se vztahuje ke konkrétnímu návrhu. Povinnosti v dalších řízeních se posuzují samostatně.",
    action: "Ověřte právní moc rozhodnutí a shodu s aktuální verzí projektu. Další studii zadávejte podle skutečných požadavků navazujícího řízení.",
    docs: "Rozhodnutí, popis případných změn a požadavky k dalšímu povolení.",
    offer: "Pokud se projekt nezměnil a úřad další podklad nepožaduje, novou dokumentaci EIA z tohoto důvodu neobjednávejte.",
    sources: ["scope","eia"]
  },
  subRozptyl: {
    answer: "Ujasněte si, pro která řízení studii využijete",
    title: "Rozptylová studie jako subdodávka",
    rule: "Pro EIA a pro povolení zdroje podle § 11 zákona o ochraně ovzduší se mohou požadavky na studii lišit. Pokud ji potřebujete pro obě řízení, navrhneme společné zadání.",
    action: "U každé varianty popište, co už v areálu běží a co přibude. Uveďte látky, provozní dobu a počet jízd. U předběžných údajů označte, kdy je budete moci potvrdit.",
    docs: "Situace se souřadnicemi výduchů, jejich parametry, emise, doby provozu, doprava a varianty záměru.",
    offer: "Zpracujeme rozptylovou studii jako přílohu Vašeho projektu. Dohodneme s Vámi vstupy i podobu výstupů pro navazující dokumentaci.",
    service: "rozptyl", sources: ["permits","eia"]
  },
  subHluk: {
    answer: "Určete, která zařízení mohou běžet současně",
    offer: "Zpracujeme hlukovou studii pro dohodnuté varianty projektu, včetně denního a nočního provozu podle zadání.",
    title: "Hluková studie pro projekt",
    rule: "Potřebné vstupy se liší podle toho, zda posuzujete stavbu, běžný provoz, dopravu nebo jejich kombinaci. U každé varianty záleží také na denním a nočním režimu.",
    action: "Do výkresu zakreslete polohu zdrojů a nejbližší zástavbu. Rozlište denní a noční chod zařízení. U dodavatelů ověřte, pro jaký výkon stroje platí uvedené akustické údaje.",
    docs: "Situace a řezy, výšky a umístění zdrojů, technické listy, provozní časy a doprava.",
    service: "studie", sources: ["noise","eia"]
  },
  dopady: {
    title: "Hluková a rozptylová studie",
    answer: "Obě studie můžete zadat společně",
    rule: "Každá studie má vlastní výpočet. Pro oba použijeme stejný výkres, kapacitu provozu a trasy dopravy.",
    action: "Do výkresu vyznačte výduchy, hlučná zařízení a místa nakládky. Uveďte počet jízd ve dne, v noci a celkem za rok.",
    docs: "Pro první konzultaci stačí situační výkres, účel studií a termín. U předběžných údajů označte, co se ještě může změnit.",
    offer: "Pošlete nám jeden soubor podkladů. Projdeme s Vámi chybějící údaje a zpracujeme hlukovou i rozptylovou studii.",
    enquiry: "Hluková a rozptylová studie pro společný projekt",
    service: "dopady", sources: ["noise","permits","eia"]
  },
  priprava: {
    answer: "Porovnejte varianty, dokud lze návrh upravit",
    offer: "Spočítáme, jak se změna polohy zařízení nebo dopravy projeví v okolí.",
    title: "Porovnání variant před dokončením projektu",
    rule: "Předběžný výpočet pomůže porovnat umístění výduchů, zdrojů hluku nebo příjezdové trasy. Rozsah podkladů pro povolení se následně určí podle konkrétního návrhu.",
    action: "Vyberte rozhodnutí, které má výpočet usnadnit. Například zda přesunout chlazení na jinou stranu haly, nebo změnit trasu zásobování.",
    docs: "Výkres s vyznačením variant, sousední zástavba, technické parametry a odhad provozu.",
    service: "model", sources: ["noise","permits"]
  },
  priloha: {
    answer: "Vymezte, které části dokumentace chybí",
    offer: "S hlavním zpracovatelem sladíme podklady a zpracujeme dohodnutou část dokumentace.",
    title: "Technické přílohy k dokumentaci",
    rule: "Potřebný obsah se liší podle stupně projektu a řízení. Pro oznámení záměru a pro dokumentaci EIA se může lišit i podrobnost hodnocení vlivů.",
    action: "Vyznačte části, které má dodat náš tým. Přiložte zadání hlavního zpracovatele a uveďte, které varianty a podklady už byly odsouhlaseny.",
    docs: "Osnova dokumentace, případná výzva úřadu, verze projektu, požadovaný formát a termín.",
    service: "priloha", sources: ["eia","documentation"]
  },
  rozptylZakon: {
    answer: "Ověřte kód zdroje i druh řízení",
    offer: "Prověříme zadání a zpracujeme rozptylovou studii pro příslušný zdroj.",
    title: "Rozptylová studie pro povolování zdroje",
    rule: "Výchozím údajem je označení ve sloupci A přílohy č. 2 zákona o ochraně ovzduší. Podle § 11 odst. 8 záleží také na konkrétním řízení, druhu emisí a zákonných výjimkách.",
    action: "Ověřte přesný řádek přílohy, druh žádosti a změny emisí i způsobu jejich odvádění. Pokud úřad studii vyžaduje podle zákona, zajistěte autorizovaného zpracovatele.",
    docs: "Popis zdroje, kapacita, látky a emise, souřadnice, výšky a parametry výduchů, situace a dostupné stanovisko úřadu.",
    service: "rozptyl", airGuide: true, sources: ["air","permits"]
  },
  hlukPlan: {
    answer: "Hluk v okolí můžete posoudit ještě před nákupem zařízení",
    offer: "Spočítáme očekávaný hluk u okolních budov a porovnáme navržené varianty.",
    title: "Hluk plánovaného zařízení v okolí",
    rule: "U budoucího provozu lze hluk předem posoudit výpočtem. Při výběru zařízení záleží na umístění vůči chráněným prostorům, překážkách a souběhu s dalšími zdroji.",
    action: "Určete nejhlučnější běžný provoz ve dne i v noci. Požádejte dodavatele o hladinu akustického výkonu pro příslušný režim. U akustického tlaku je důležitá i vzdálenost a podmínky měření.",
    docs: "Situační plán, umístění a výšky zdrojů, technické listy, provozní doba a varianty.",
    service: "studie", sources: ["noise"]
  },
  akustika: {
    answer: "Zjistěte, kudy se zvuk šíří do sousední místnosti",
    offer: "Projdeme výkresy a provoz zařízení a navrhneme vhodný rozsah akustického posouzení.",
    title: "Přenos hluku uvnitř budovy",
    rule: "Zvuk ze strojovny se může šířit vzduchem, rozvody i přes uložení zařízení do konstrukce. Pro výběr řešení je podstatný účel sousední místnosti a způsob provozu.",
    action: "U nového návrhu porovnejte možné umístění a odpružení zařízení. U existujícího zdroje popište, jak se zvuk mění při zapnutí jednotlivých strojů.",
    docs: "Půdorysy, řezy, skladby konstrukcí, údaje o zařízení a způsob uchycení.",
    service: "akustika", sources: ["noise","equipment"]
  },
  hala: {
    answer: "Oddělte kolaudaci haly od posouzení práce zaměstnanců",
    offer: "Navrhneme, která měření lze spojit při jedné návštěvě a která vyžadují běžící výrobu.",
    title: "Nová hala a zahájení výroby",
    rule: "Pro užívání stavby platí podmínky povolení. Zaměstnavatel odpovídá za hodnocení rizik jednotlivých profesí. Pro kategorizaci může platit výjimka pro zkušební provoz podle § 37 odst. 1.",
    action: "Rozdělte požadavky na měření pro stavbu, vlivy na okolí a expozici zaměstnanců. Technologii, obsazení pracovišť a provozní režimy sladíme s účelem každého měření.",
    docs: "Podmínky povolení, vyjádření hygieny, půdorys, seznam profesí a plán spouštění výroby.",
    service: "hala", sources: ["building","risk","category"]
  },
  zkusebni: {
    answer: "Připravte vyhodnocení zkušebního provozu pro kolaudaci",
    offer: "Projdeme s Vámi rozhodnutí, domluvíme měření při požadovaném zatížení a předáme Vám protokoly ke kolaudaci.",
    title: "Vyhodnocení zkušebního provozu",
    rule: "Platí to, pokud Vám stavební úřad zkušební provoz povolil nebo nařídil. V rozhodnutí najdete, co máte ověřit a za jakých podmínek.",
    action: "U každé podmínky si poznamenejte termín a doklad, který úřad požaduje. Máte například doložit hluk při současném chodu linky a odsávání? Domluvte měření na směnu, kdy obě zařízení poběží společně.",
    docs: "Rozhodnutí o zkušebním provozu, termín jeho ukončení a plán směn s přehledem zapnutých zařízení.",
    service: "kolaudace", sources: ["building"]
  },
  kolaudaceHluk: {
    answer: "Měření naplánujte na dobu, kdy poběží potřebné stroje",
    offer: "Domluvíme měřicí místa u okolních domů a změříme hluk za podmínek, které úřad požaduje.",
    title: "Hluk u sousedních domů při kolaudaci",
    rule: "Výpočet pro projekt popisuje očekávaný stav. Pokud úřad žádá protokol z měření skutečného provozu, bude potřeba ověřit hluk po instalaci zařízení.",
    action: "Upřesněte chráněná místa, požadované provozní režimy a případné noční měření. Ověřte, kdy bude možné zajistit odpovídající provoz zařízení a přístup k místům měření.",
    docs: "Přesné znění podmínky, hluková studie, pokud vznikla, a situace zdrojů hluku.",
    service: "hluk", sources: ["building","noise"]
  },
  kolaudaceSvetlo: {
    title: "Osvětlení pracovišť pro kolaudaci",
    answer: "Porovnejte instalovaná svítidla s projektem osvětlení",
    rule: "U vnitřních pracovišť s trvalou prací se elektrické osvětlení po instalaci zpravidla ověřuje měřením. Pokud máte od úřadu výslovný požadavek na protokol, vyjasněte s ním případnou změnu dokladu předem.",
    dutiesTitle: "Který doklad potřebujete",
    duties: [
      ["Elektrické osvětlení", "Měření objednává investor u akreditované či autorizované laboratoře nebo u držitele osvědčení o odborné způsobilosti v oboru fotometrie."],
      ["Kdy lze měření vynechat", "Musíte prokázat shodu typů i rozmístění svítidel s návrhem. Současně musí vypočtená udržovaná osvětlenost dosáhnout alespoň 1,2násobku normové hodnoty pro daný zrakový úkol a činnost."],
      ["Denní světlo", "Požadované hodnoty denního osvětlení se ověřují výpočtem nebo měřením. Protokol o elektrickém osvětlení tuto otázku neřeší."]
    ],
    action: "V půdorysu označte místa práce a popište, co na nich lidé dělají. Pokud se po montáži změnil typ svítidel nebo jejich poloha, počítejte s měřením. Uveďte i regály či stroje, které mohou stínit.",
    docs: "Požadavek úřadu, návrh osvětlení s výpočtem, skutečné rozmístění svítidel a pracovišť.",
    offer: "Projdeme s Vámi projekt i požadavky úřadu. Pokud potřebujete měření elektrického osvětlení, domluvíme vhodný termín a předáme Vám protokol.",
    service: "svetlo", sources: ["building", "lighting", "lightingCheck"]
  },
  kolaudaceMereni: {
    answer: "Ujasněte si, která měření lze spojit do jednoho výjezdu",
    offer: "Projdeme podmínky kolaudace a navrhneme společný termín pro měření, která lze provést současně.",
    title: "Soubor měření pro kolaudaci",
    rule: building,
    action: "U každého požadavku označte místo, provozní podmínky a termín doložení. Lze tak naplánovat společný výjezd pro zkoušky, které mají stejné podmínky.",
    docs: "Přehled podmínek, projekt, stanoviska, přístup na stavbu a termín kolaudace.",
    service: "kolaudace", sources: ["building"]
  },
  kolaudaceNevim: {
    answer: "Požadovaná měření hledejte v povolení a stanoviscích",
    offer: "Popište nám stavbu a plánovaný provoz. Připravíme seznam otázek pro úřad a po upřesnění podmínek navrhneme rozsah měření.",
    contactLabel: "Upřesnit měření ke kolaudaci",
    title: "Jak zjistit rozsah měření ke kolaudaci",
    rule: building,
    action: "Pokud podklady nemáte, vyžádejte si je od stavebníka nebo projektanta. Před objednáním si s úřadem potvrďte, které výsledky chce doložit a při jakém provozu.",
    docs: "Účel stavby, dostupná rozhodnutí, stanoviska a popis zařízení.",
    service: "kolaudace", sources: ["building"]
  },
  zadani: {
    answer: "Ve výzvě úřadu vyhledejte termín a požadovaný doklad",
    title: "Vyjasnění požadavku úřadu",
    rule: "Pro určení dalšího postupu potřebujeme znát přesné znění požadavku a fázi řízení. Rozhodující může být i datum doručení.",
    action: "Vyznačte, kdo má jaký dokument dodat, v jaké lhůtě a kterého místa či zařízení se požadavek týká. Pokud lhůta běží, řešte případné nejasnosti přímo s úřadem.",
    docs: "Stačí relevantní část výzvy bez osobních údajů, obec, druh provozu a termín.",
    enquiry: "Upřesnění požadavku úřadu", offer: "Projdeme s Vámi zadání a určíme, které odborné podklady pro Vás můžeme připravit.",
    sources: []
  },
  konzultace: {
    answer: "Stačí popsat, co se u Vás děje",
    title: "Konzultace k Vaší situaci",
    rule: "Přesný rozsah povinností zatím nelze určit. Pro výběr postupu je důležité, zda řešíte připravovaný projekt, běžný provoz, podnět z okolí nebo požadavek úřadu.",
    action: "Popište, co se změnilo, kde problém vzniká a komu má výsledek sloužit. Odborný název služby můžete nechat na nás.",
    docs: "Obec, stručný popis situace a případný termín.",
    enquiry: "Výběr vhodného postupu", offer: "S technikem upřesníte, jestli pomůže měření, výpočet nebo jiný odborný podklad.",
    sources: []
  }
};
