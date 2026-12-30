import { contactUrl } from "@/lib/contact-url";
import type { ContactServiceOption } from "@/lib/contact-services";
import { localizeHref } from "@/lib/i18n/navigation";
import styles from "./article-reading.module.css";

function brief(service: ContactServiceOption, message: string) {
  return localizeHref(contactUrl(service, message), "cs");
}

function target(value: string) {
  return value.startsWith("/") ? value : `/sluzby/${value}/#podklady`;
}

const notes: Record<string, [string, string, string, string, string, string]> = {
  "bezpecnostni-list-novy-vyrobek-podklady-revize": [
    "Příprava nového výrobku",
    "K podkladům od dodavatelů přiložte návrh štítku a popis zamýšleného použití. Při změně výrobku vyznačte rozdíly proti původní verzi.",
    "bezpecnostni-listy",
    "Zpracování a revize listu",
    "skoleni-chemicke-legislativy",
    "Školení obsluhy"
  ],
  "chyby-souhrnna-provozni-evidence": [
    "Kontrola před podáním",
    "Označte provozovnu, období a zdroje, u nichž se údaje liší od minulé evidence. Připojte dotčenou část rozhodnutí.",
    "ispop",
    "Pomoc s hlášením",
    "povoleni-provozu",
    "Změna povolení"
  ],
  "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni": [
    "Umístění zařízení u stavby",
    "Přiložte technický list a situaci s nejbližšími okny. Rozlišujte plánovaný výkon a skutečný režim při provozu.",
    "hlukove-studie",
    "Výpočet pro projekt",
    "mereni-hluku",
    "Měření u stavby"
  ],
  "kotelna-a-plynovy-kotel-kdy-se-meri-emise-co-a-nox": [
    "Příprava měření kotelny",
    "Uveďte označení jednotlivých kotlů a připojte schéma vedení spalin. Vyznačte, které kotle pracují současně.",
    "/mereni-emisi-kotelen/",
    "Měření emisí kotelen",
    "/provozy-a-technologie/kotelny/",
    "Seznam podkladů pro kotelnu"
  ],
  "rozptylova-studie-kdy-je-povinna-a-jake-podklady-jsou-potreba": [
    "Srovnání variant provozu",
    "K jednotlivým variantám přiřaďte výduchy, provozní dobu a počet jízd. Vyznačte body v okolí, které chcete porovnat.",
    "rozptylove-studie",
    "Zadání studie",
    "imisni-dopady",
    "Vliv v okolí areálu"
  ],
  "galvanovna-povoleni-provozu": [
    "Kde potřebujete zjistit obsah kovů?",
    "U vany popište práci obsluhy a dobu manipulace. Pro výduch zakreslete vedení vzduchu od lázní přes odlučovač.",
    "/mereni-tezkych-kovu-emise/#podklady",
    "Kovy ve výduchu a na pracovišti",
    "povoleni-provozu",
    "Změna technologie"
  ],
  "brouseni-kovu-plastu-emisni-limit-2028": [
    "Broušení plastových dílů ve výrobě",
    "Uveďte druh plastu, příměsi, typ brusky a délku série. Oddělte prach u obsluhy od prachu odváděného z haly.",
    "/mereni-prasnosti/#podklady",
    "Prašnost u pracovníka",
    "mereni-emisi",
    "Měření na výduchu"
  ],
  "drevozpracujici-provoz-prach-piliny-odsavani-hluk-a-povoleni-zdroje": [
    "Rozpis práce v truhlárně",
    "Připojte dobu na pile, u brusky a při lepení. Zvlášť označte ruční práci a obsluhu uzavřeného stroje.",
    "/provozy-a-technologie/drevozpracujici/",
    "Podklady pro truhlárnu",
    "chemicke-latky",
    "Posouzení lepidel"
  ],
  "svarovna-prach-kovy-odsavani-pracovni-prostredi-a-emise": [
    "Příprava měření ve svařovně",
    "Ke každé metodě přiřaďte drát nebo elektrodu, základní materiál a dobu svařování. Doplňte broušení svarů.",
    "/provozy-a-technologie/svarovny/",
    "Seznam podkladů pro svařovnu",
    "pracovni-prostredi",
    "Rozsah měření u svářeče"
  ],
  "mereni-osvetleni-skladu-regaly-expedice": [
    "Příjem potravin a expedice",
    "Na plánku skladu vyznačte čtení etiket, kontrolu zboží a balení. U chlazeného skladu doplňte také pohyb mezi zónami.",
    "mereni-osvetleni",
    "Osvětlení pracovních ploch",
    "mereni-tepelna-chladova-zatez",
    "Pobyt v chladu"
  ],
  "dodavatel-zmenil-bezpecnostni-list-smesi": [
    "Dokumentace a pokyny pro obsluhu",
    "Označte změněný výrobek a pracoviště, kde se používá. Přiložte obě verze listu a štítek.",
    "bezpecnostni-listy",
    "Kontrola dokumentace",
    "skoleni-chemicke-legislativy",
    "Program školení pro směnu"
  ],
  "uhlikova-stopa-firmy-podklady-pro-odberatele": [
    "Zadání od odběratele",
    "Uveďte období a zda se požadavek týká celé firmy, provozovny nebo výrobku. Přiložte formulář odběratele.",
    "ghg-overovani",
    "Výpočet uhlíkové stopy",
    "/o-spolecnosti-naturchem/#tym",
    "Odborný tým"
  ],
  "podani-ispop-za-firmu-zmocneni-podklady": [
    "Předání evidence",
    "K provozovně přiřaďte období, poslední podání a seznam změněných zdrojů. Upřesněte, zda potřebujete jednorázovou nebo pravidelnou pomoc.",
    "ispop",
    "Hlášení za provozovatele",
    "provozni-rady",
    "Evidence a provozní řád"
  ],
  "odborne-prilohy-eia-hluk-rozptyl-doprava": [
    "Společné údaje pro projektový tým",
    "U všech příloh ověřte číslo výkresu, kapacitu a počet jízd. Rozdíly zvýrazněte ještě před zadáním výpočtů.",
    "technicke-prilohy",
    "Soupis podkladů",
    "eia-oznameni-zameru",
    "Příprava oznámení"
  ],
  "dve-varianty-umisteni-venkovni-jednotky": [
    "Porovnání poloh u Vašeho objektu",
    "Do stejného výkresu vyznačte obě polohy, směr výfuku a nejbližší okna. Přiložte technický list jednotky.",
    "hlukove-studie",
    "Výpočet před montáží",
    "/poradna/cena-hlukove-studie-podklady-nabidka/",
    "Cena podle rozsahu"
  ],
  "mereni-emisi-kotelna-vice-kotlu": [
    "Co připravit k měření",
    "Označte společné a samostatné komíny a ke každému kotli připojte plánovaný režim v době měření.",
    "/mereni-emisi-kotelen/",
    "Měření emisí kotelen",
    "/provozy-a-technologie/kotelny/",
    "Seznam podkladů pro kotelnu"
  ],
  "jak-cist-zaver-rozptylove-studie": [
    "Změna projektu po výpočtu",
    "Vyznačte změněnou polohu výduchu a domy, kterých se změna může týkat. Uveďte, zda se mění i provozní doba.",
    "rozptylove-studie",
    "Podklady pro studii",
    "imisni-dopady",
    "Dopady v okolí"
  ],
  "zmena-integrovaneho-povoleni-ippc-podstatna-zmena": [
    "Přehled úprav výrobní linky",
    "Srovnejte kapacitu, vstupy a výstupy linky před úpravou a po ní. Vyznačte, kterých částí rozhodnutí se změna týká.",
    "ippc-integrovana-povoleni",
    "Zadání změny IPPC",
    "technicke-prilohy",
    "Přehled příloh"
  ],
  "bezpecnostni-listy-v-provozu-co-musi-zamestnavatel": [
    "Potřebujete prověřit dokumentaci výrobku, nebo podmínky při práci?",
    "U směsi začněte kontrolou bezpečnostního listu. Pro posouzení expozice popište i způsob aplikace, délku práce a odsávání.",
    brief("Bezpečnostní listy", "Potřebujeme prověřit bezpečnostní listy. Výrobky a způsob použití:"),
    "Zadat kontrolu dokumentace",
    brief("Měření pracovního prostředí", "Potřebujeme posoudit expozici při práci. Profese, směs, délka práce a odsávání:"),
    "Zadat měření expozice"
  ],
  "emise-vs-imise-proc-provozovatel-resi-oboji": [
    "Výduch a okolí provozu",
    "Na výduchu změříme, co ze zdroje odchází. Pro posouzení příspěvku zdroje ke koncentracím u okolních domů pracujeme s rozptylovým modelem.",
    "mereni-emisi",
    "Měření na výduchu",
    "rozptylove-studie",
    "Rozptylová studie"
  ],
  "oznameni-zameru-eia-co-to-je-a-kdy-je-potreba": [
    "Co připravit k prvnímu posouzení",
    "Uveďte obec, druh záměru a plánovanou kapacitu. Při rozšíření provozu pomůže srovnání se současným stavem na jednom výkresu.",
    brief("EIA a oznámení záměru", "Potřebujeme posoudit záměr. Obec, druh záměru a kapacita:"),
    "Popsat záměr",
    "technicke-prilohy",
    "Technické přílohy"
  ],
  "provozni-rad-zdroje-znecistovani-ovzdusi": [
    "Nový řád, nebo aktualizace?",
    "U nového zdroje vycházíme z technického popisu. Při změně nám stačí pro první orientaci dosavadní řád a označení částí provozu, které se mění. Řád můžete přiložit k zadání.",
    brief("Provozní řády", "Potřebujeme zpracovat nový provozní řád. Technologie a místo provozu:"),
    "Zadat nový řád",
    brief("Provozní řády", "Potřebujeme aktualizovat stávající provozní řád. Změny v provozu:"),
    "Zadat aktualizaci řádu"
  ],
  "plynova-kotelna-03-50-mw-nox-co-mereni-povoleni": [
    "Jak popsat kotelnu",
    "Uveďte typ a příkon každého kotle, palivo a zapojení do komína. U plánované výměny připojte také technický list nového kotle.",
    "mereni-emisi",
    "Měření emisí kotlů",
    brief("Povolení provozu zdroje", "Řešíme změnu kotelny. Palivo, původní a nový příkon kotlů:"),
    "Popsat změnu kotelny"
  ],
  "praskova-lakovna-povoleni": [
    "Kde v lakovně vzniká prach?",
    "Pro posouzení výduchu zakreslete cestu vzduchu z kabiny přes filtr. Pro měření u obsluhy popište také přesypávání prášku, čištění a délku jednotlivých úkonů.",
    brief("Povolení provozu zdroje", "Řešíme povolení práškové lakovny. Kapacita, filtrace a výduchy:"),
    "Zadat povolení lakovny",
    "pracovni-prostredi",
    "Expozice pracovníků"
  ],
  "chladova-zatez-na-pracovisti": [
    "Jak zachytit průběh směny",
    "Rozepište dobu v chladírně, na rampě a ve vytápěném skladu. Připojte činnosti pracovníka a používaný oděv.",
    brief("Měření tepelné a chladové zátěže", "Potřebujeme posoudit zátěž chladem. Profese, typ skladu a doba práce v chladu za směnu:"),
    "Zadat posouzení zátěže chladem",
    "mereni-mikroklimatu",
    "Mikroklima pracoviště"
  ],
  "cena-hlukove-studie-podklady-nabidka": [
    "Podklady pro konkrétní nabídku",
    "Pro jednu jednotku pošlete technický list a polohu vůči sousedním domům. U areálu přidejte provozní režimy zdrojů a počet jízd. U již instalovaného zařízení uveďte, zda potřebujete ověřit skutečný hluk.",
    "hlukove-studie",
    "Výpočet plánovaného stavu",
    "mereni-hluku",
    "Měření za provozu"
  ],
  "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci": [
    "V jaké fázi je instalace?",
    "Před montáží lze porovnat polohy jednotky ve výpočtu. U instalovaného zařízení nás zajímá, kdy a při jakém výkonu je hluk slyšet.",
    "hlukove-studie",
    "Porovnání poloh jednotky",
    "mereni-hluku",
    "Ověření skutečného provozu"
  ],
  "mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci": [
    "Nářadí a vozidla ve stejné směně",
    "Dobu práce s každým nástrojem uveďte zvlášť. U řidiče doplňte trasu, povrch a dobu jízdy s nákladem.",
    "mereni-vibraci",
    "Měření u pracovníka",
    "pracovni-prostredi",
    "Více faktorů ve směně"
  ],
  "kalendar-povinnosti-podnikoveho-ekologa": [
    "Příprava ročních podkladů",
    "Rozdělte údaje podle provozoven a označte změny proti předchozímu roku. Uveďte, které agendy si zpracováváte sami.",
    brief("ISPOP", "Potřebujeme pomoc s ISPOP. Provozovny, agendy, období a požadovaná četnost spolupráce:"),
    "Popsat rozsah hlášení",
    "provozni-rady",
    "Aktualizace dokumentace"
  ],
  "mereni-osvetleni-pracoviste-khs-kolaudace": [
    "Projekt, nebo přejímka?",
    "V projektu lze porovnat varianty rozmístění svítidel. Po instalaci označte v půdorysu konkrétní pracovní plochy a místa vizuální kontroly.",
    "vypocty-osvetleni",
    "Výpočet před montáží",
    "mereni-osvetleni",
    "Měření po instalaci"
  ],
  "diisokyanaty-expozicni-limity-duben-2026": [
    "Příprava odběru v lakovně",
    "K bezpečnostním listům připojte popis míchání, nanášení a čištění. U jednotlivých úkonů uveďte dobu trvání a způsob větrání.",
    "mereni-diisokyanatu",
    "Odběry při práci s diisokyanáty",
    "chemicke-latky",
    "Posouzení používaných směsí"
  ],
  "odborny-posudek-podle-zakona-o-ochrane-ovzdusi-kdy-je-potreba-a-co-musi-obsahovat": [
    "Změna stávajícího zdroje",
    "Z technického popisu vyznačte, co se změní na výkonu, palivu nebo odvodu spalin. Přiložte i zadání úřadu, pokud je máte.",
    brief("Odborné posudky", "Potřebujeme odborný posudek. Typ zdroje, výkon a plánovaná změna:"),
    "Zadat odborný posudek",
    "povoleni-provozu",
    "Příprava žádosti"
  ],
  "mereni-rozpoustedel-pracovniho-ovzdusi": [
    "Odběry při odmašťování",
    "Rozlište ruční čištění dílů, vlastní odmašťování a výměnu lázně. Popište také, jak dlouho je pracovník u otevřené vany.",
    "pracovni-prostredi",
    "Měření pracovního ovzduší",
    "bezpecnostni-listy",
    "Údaje o přípravku"
  ],
  "kolaudace-vyrobni-haly-provozovny-khs-mereni": [
    "Před nastěhováním strojů",
    "Zaznamenejte do půdorysu plánované pracovní plochy. U strojů doplňte termín spuštění, abychom mohli rozvrhnout měření v jednotlivých fázích.",
    "mereni-osvetleni",
    "Osvětlení haly",
    "mereni-hluku",
    "Hluk při provozu strojů"
  ]
};

export function ArticlePracticeNote({ slug }: { slug: string }) {
  const note = notes[slug];
  if (!note) return null;
  const [title, body, first, label, second, alternative] = note;
  return <aside className={styles.practiceNote} data-service-placement="article_practice" aria-label={title}>
    <strong>{title}</strong>
    <p>{body}</p>
    <div><a href={target(first)}>{label}</a>
      <a href={target(second)}>{alternative}</a></div>
  </aside>;
}
