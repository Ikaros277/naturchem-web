import { localizeHref } from "@/lib/i18n/navigation";
import styles from "./field-guide.module.css";

type Guide = [title: string, first: string, firstText: string, second: string, secondText: string, article: string, label: string];

const guides: Record<string, Guide> = {
  "sluzby/hlukove-studie": [
    "Kam umístit venkovní jednotku",
    "Varianta u fasády",
    "Do situace zakreslete výšku jednotky, směr výfuku a nejbližší okna sousedního domu.",
    "Varianta za rohem",
    "Vyznačte hranu budovy a druhou polohu. Pro obě varianty použijeme stejné provozní režimy, aby bylo zřejmé, jak výsledek ovlivní samotné umístění.",
    "",
    ""
  ],
  "sluzby/mereni-hluku": [
    "Jak připravit měření při stížnosti na hluk",
    "Běžný provoz",
    "Uveďte, v kterou hodinu je zařízení nejlépe slyšet a která další zařízení v tu dobu běží. Pomůže krátký provozní záznam.",
    "Srovnávací režim",
    "Pokud lze zdroj bezpečně odstavit, domluvíme s obsluhou vhodný čas. Při kontrole po úpravě budeme potřebovat i původní režim a místa měření.",
    "hluk-z-provozovny-co-delat-kdyz-si-sousede-stezuji",
    "Postup při stížnosti na hluk"
  ],
  "sluzby/pracovni-prostredi": [
    "Příklad rozpisu směny v lakovně",
    "Příprava a nástřik",
    "U míchače zaznamenejte směsi a dobu míchání. U lakýrníka rozlište nástřik, čekání mezi vrstvami a práci mimo kabinu.",
    "Čištění zařízení",
    "Připište, kdo čistí pistole, čím a kde. Podle rozpisu a bezpečnostních listů navrhneme odběry pro jednotlivé profese.",
    "",
    ""
  ],
  "sluzby/mereni-emisi": [
    "Jak rozlišit výduchy v zadání měření",
    "Kotelna",
    "Ke každému kotli přiřaďte označení komína a palivo. U společného kouřovodu vyznačte, které kotle mohou pracovat současně.",
    "Lakovna",
    "Rozlište odsávání kabiny a sušárny. Ke každému výduchu připojte příslušnou část povolení se seznamem sledovaných látek.",
    "",
    ""
  ],
  "sluzby/mereni-osvetleni": [
    "Co zakreslit do půdorysu haly",
    "Pracovní plocha",
    "U montážního stolu označte místo sestavování dílů a místo výstupní kontroly. Připište výšku a sklon kontrolované plochy.",
    "Okolí pracoviště",
    "Vyznačte průchody a vyšší překážky. V protokolu pak můžete přiřadit naměřené hodnoty ke konkrétním činnostem.",
    "mereni-osvetleni-skladu-regaly-expedice",
    "Osvětlení ve skladu"
  ],
  "sluzby/bezpecnostni-listy": [
    "Revize bezpečnostního listu podle role firmy",
    "Výrobce nebo dovozce",
    "Připravte složení směsi, informace od dodavatelů a návrh štítku. Při revizi označte, co se změnilo od poslední verze.",
    "Distributor nebo uživatel",
    "Pošlete list od dodavatele a fotografii označení. Pokud se liší názvy výrobku na obalu a v listu, připojte obě označení i kód výrobku.",
    "",
    ""
  ],
  "sluzby/eia-oznameni-zameru": [
    "Jak členíme podklady pro oznámení záměru",
    "Investor a projektant",
    "Připraví umístění technologie, současnou a plánovanou kapacitu, provozní dobu a trasy dopravy.",
    "Zpracovatel oznámení",
    "Propojíme popis záměru s posouzením vlivů a odbornými přílohami. U doplnění označíme, ke které připomínce se změna vztahuje.",
    "odborne-prilohy-eia-hluk-rozptyl-doprava",
    "Jak sladit hluk, dopravu a rozptyl"
  ],
  "sluzby/akusticke-posudky": [
    "Přenos zvuku mezi dvěma místnostmi",
    "Půdorys",
    "Vyznačte, odkud je zvuk slyšet, kde ruší a zda se projevuje i při zavřených dveřích.",
    "Řez konstrukcí",
    "Přiložte skladbu příčky, napojení na strop a umístění prostupů. Budeme moci odlišit otázky ke konstrukci od hluku technického zařízení.",
    "kdy-je-potreba-hlukova-studie-a-kdy-mereni-hluku",
    "Kdy využít výpočet a kdy měření"
  ],
  "sluzby/mereni-diisokyanatu": [
    "Od bezpečnostního listu k plánu odběrů",
    "Výrobek a tužidlo",
    "Pošlete listy obou složek. U každé uveďte obchodní název a činnost, při které s ní obsluha pracuje.",
    "Průběh operace",
    "U nástřiku zapište začátek a konec jednotlivých sérií, větrání a pobyt pracovníka v kabině. Zohledníme také míchání a čištění.",
    "mereni-rozpoustedel-pracovniho-ovzdusi",
    "Odběry při práci s rozpouštědly"
  ],
  "sluzby/mereni-vibraci": [
    "Záznam práce s nářadím a vozidlem",
    "Ruce obsluhy",
    "U každého nástroje oddělte dobu chodu v rukou pracovníka od přípravy dílu a výměny nástroje.",
    "Celé tělo",
    "U řidiče rozdělte jízdu podle povrchu, zatížení a délky trasy. Výsledkem je hodnocení expozice pracovníka během směny.",
    "",
    ""
  ],
  "sluzby/mereni-tepelna-chladova-zatez": [
    "Příklad záznamu teplotních podmínek",
    "Skladník v chladírně",
    "Zapište jednotlivé vstupy, práci na rampě a dobu ve vytápěném prostoru. Připojte popis oděvu a manipulace se zbožím.",
    "Obsluha pece",
    "Rozlište zakládání, dohled a vyjímání výrobku. Uveďte místo obsluhy při otevření pece a kde pracovník tráví přestávku.",
    "",
    ""
  ],
  "sluzby/mereni-mikroklimatu": [
    "Kde pracovník vnímá průvan nebo přehřívání",
    "Kancelář",
    "V půdorysu označte pracovní stůl, okno a vyústění klimatizace. Připište, kdy se potíže opakují.",
    "Výrobní hala",
    "Zakreslete stanoviště pod světlíkem a mimo něj i pohyb obsluhy. Pro posouzení tepelné zátěže doplňte také náročnost a dobu práce.",
    "automotive-provoz-co-se-typicky-meri-a-posuzuje",
    "Podmínky na výrobní lince"
  ],
  "sluzby/chemicke-latky": [
    "Příklad kontroly chemických látek v provozu",
    "Zjištění při obchůzce",
    "Na pracovním stole je nádoba s místním názvem čisticí směsi. Nejdříve s obsluhou přiřadíme původní balení a bezpečnostní list.",
    "Záznam pro vedoucího směny",
    "Do přehledu uveďte místo, označení výrobku, rozdíl proti dokumentaci, odpovědnou osobu a způsob následné kontroly.",
    "bezpecnostni-listy-v-provozu-co-musi-zamestnavatel",
    "Dokumentace směsí na pracovišti"
  ],
  "sluzby/rozptylove-studie": [
    "Jak číst mapu rozptylové studie",
    "Výpočtový bod",
    "Najděte označení místa v mapě a stejný kód v tabulce. Zkontrolujte látku, jednotku a období, ke kterému se hodnota vztahuje.",
    "Porovnání variant",
    "U stejného bodu porovnejte současný a navržený provoz. V legendě ověřte, zda mapa zachycuje samotný příspěvek zdroje, nebo také pozadí.",
    "",
    ""
  ],
  "sluzby/odborne-posudky": [
    "Který dokument řeší změnu technologie",
    "Odborný posudek",
    "Popisuje a hodnotí navržené řešení. V zadání rozlište původní a nový výkon, způsob odsávání i odlučování.",
    "Žádost a provozní řád",
    "V žádosti vymezíme požadovanou změnu. V provozním řádu popíšeme, jak má obsluha zařízení používat, kontrolovat a vést záznamy.",
    "cena-odborneho-posudku-ovzdusi-rozptylove-studie-provozniho-radu",
    "Rozsah a cena dokumentace"
  ],
  "sluzby/provozni-rady": [
    "Příklad aktualizace po výměně filtru",
    "Popis zařízení",
    "Vyznačte v původním řádu označení filtru, jeho umístění a návaznost na výduch. Přiložte technický list náhrady.",
    "Kontrola a evidence",
    "Porovnáme dosavadní pokyny s návodem nového zařízení. Upravíme popis kontrol, zápisů obsluhy a postupu při poruše.",
    "lakovna-emise-voc-provozni-rad-mereni-a-povoleni-provozu",
    "Změny v provozu lakovny"
  ],
  "sluzby/povoleni-provozu": [
    "Podklady ke změně povolení podle technologie",
    "Výměna kotle",
    "Přiložte platné rozhodnutí, porovnání příkonů, údaje o palivu a schéma odvodu spalin před změnou a po ní.",
    "Rozšíření lakovny",
    "K rozhodnutí přidejte plán kabin, odsávání, filtraci a předpokládanou spotřebu materiálů. Označte, co zůstává beze změny.",
    "",
    ""
  ],
  "sluzby/ispop": [
    "Předání ročních údajů pro ISPOP",
    "Jednorázové zpracování",
    "Pro každou provozovnu uveďte období, zdroj, spotřebu včetně jednotky a původ údaje. Přiložte předchozí hlášení, pokud je k dispozici.",
    "Opakovaná spolupráce",
    "Domluvte s provozem termín uzavření evidence, osobu pro vysvětlení rozdílů a způsob předání potvrzení o podání.",
    "",
    ""
  ],
  "sluzby/vypocty-osvetleni": [
    "Dvě varianty osvětlení stejné haly",
    "Pravidelný rastr",
    "Do výkresu zaneseme navržené řady svítidel, výšku zavěšení a místa obsluhy. Označíme plochy pro montáž a kontrolu.",
    "Svítidla podle pracovišť",
    "Ve druhé variantě posuneme řady podle linky a regálů. Na stejných plochách porovnáme osvětlenost a rovnoměrnost. Po montáži lze návrh ověřit měřením.",
    "nedostatecne-osvetleni-pracoviste-co-se-meri-podklady",
    "Jak prověřit stávající osvětlení"
  ],
  "sluzby/zjistovaci-rizeni-eia": [
    "Co se změnilo proti původnímu záměru",
    "Před podáním",
    "Přiřaďte ke každé variantě kapacitu, plochu, druh vstupů a dopravní nároky. Označte datum a verzi výkresu.",
    "Při doplnění",
    "K jednotlivým připomínkám přiřadíme upravenou část oznámení a příslušnou přílohu. Investor tak může změny projít po jednotlivých bodech.",
    "recyklacni-stredisko-stavebnich-odpadu-hluk-prach-doprava-a-eia",
    "Příprava recyklačního střediska"
  ],
  "sluzby/eia-posudky-poradenstvi": [
    "Rozdělení práce při přípravě EIA",
    "První návrh investora",
    "Začneme umístěním, účelem a velikostí záměru. S projektantem upřesníme, které varianty mají zůstat ve hře.",
    "Konkrétní požadavek úřadu",
    "Pošlete zadání včetně příloh. Rozdělíme podklady na údaje od provozovatele, výkresy projektanta a navazující odborná posouzení.",
    "projektant-vs-ekologicky-konzultant-kdy-zapojit-odbornika-na-ovzdusi-hluk-a-eia",
    "Spolupráce projektanta a konzultanta"
  ],
  "sluzby/technicke-prilohy": [
    "Příklad soupisu příloh pro lakovnu",
    "Technologie",
    "Situace haly, schéma odsávání, označení výduchů a parametry filtrace. Stejná označení použijte na výkresech i v popisu.",
    "Provozní údaje",
    "Seznam směsí, spotřeby a doba provozu jednotlivých kabin. Přiložte zadání úřadu, podle kterého upřesníme skladbu příloh.",
    "praskova-lakovna-povoleni",
    "Příprava práškové lakovny"
  ],
  "sluzby/imisni-dopady": [
    "Doprava k novému skladu",
    "Trasy a počty jízd",
    "Zakreslete vjezdy a rozdělení dopravy na příjezdové komunikace. Odlište počet vozidel od počtu průjezdů.",
    "Porovnání v okolí",
    "Pro vybraná místa porovnáme příspěvek dopravy při běžné a zvýšené expedici. U obou variant zachováme stejné označení tras a bodů.",
    "deponie-materialu-v-arealu-povoleni-rozptylova-studie-odborny-posudek",
    "Doprava a prašnost u deponie"
  ],
  "sluzby/modelove-vypocty": [
    "Příklad porovnání dvou poloh výduchu",
    "Společné vstupy",
    "Pro obě polohy použijeme stejné množství emisí, provozní dobu a parametry odpadního plynu. Na výkresu vyznačíme obě místa.",
    "Rozdíl mezi variantami",
    "Porovnáme hodnoty ve stejných bodech u okolní zástavby. Pokud se mění i výkon technologie, vyhodnotíme tuto změnu odděleně.",
    "odborne-prilohy-eia-hluk-rozptyl-doprava",
    "Vstupy pro více odborných příloh"
  ],
  "sluzby/ippc-integrovana-povoleni": [
    "Rozšíření výrobní linky a IPPC",
    "Podklady investora",
    "Připravte aktuální znění povolení, schéma linky a přehled změn kapacity, spotřeb, emisí a odpadů.",
    "Zpracování změny",
    "Ke každé změně přiřadíme dotčenou část popisu zařízení a navazující přílohu. U nezměněných podkladů ověříme jejich aktuálnost.",
    "",
    ""
  ],
  "sluzby/ghg-overovani": [
    "Jak připravit výpočet uhlíkové stopy firmy",
    "Rozsah a období",
    "Uveďte provozovny, vykazovaný rok a účel výpočtu. Oddělte údaje za celou firmu od spotřeb vztahujících se k jednomu výrobku.",
    "Kontrola podkladů",
    "U elektřiny a paliv uveďte množství, jednotku a období fakturace. Ve výstupu rozlišíme převzaté hodnoty a přepočty. Výpočet nenahrazuje nezávislé ověření EU ETS.",
    "",
    ""
  ],
  "sluzby/skoleni-chemicke-legislativy": [
    "Ukázka programu školení pro sklad a výrobu",
    "Skladníci a příjem materiálu",
    "Na obalu konkrétní směsi vyhledáme označení výrobku a porovnáme ho s listem dodavatele. Projdeme příjem, uložení a předání do výroby.",
    "Vedoucí směn a obsluha",
    "Na příkladu přelévání do pracovní nádoby projdeme označení a dostupnost pokynů. Na závěr si účastníci zkusí dohledat postup při úniku směsi.",
    "",
    ""
  ],
  "mereni-hluku-tepelneho-cerpadla-vzt": [
    "Co ovlivní rozsah nabídky měření",
    "Jedna jednotka",
    "Připojte obec, polohu vůči sousednímu domu a dobu, kdy se hluk projevuje. Uveďte, zda lze na místě přepínat běžný a tichý režim.",
    "Více jednotek",
    "Označte jednotlivá zařízení na fotografii a popište, která běží současně. Podle toho upřesníme počet měřicích míst, režimy i potřebné výjezdy.",
    "tonove-slozky-hluku-ceska-legislativa-provozovatel",
    "Tónové složky hluku"
  ],
  "mereni-hluku-ke-kolaudaci": [
    "Co zajistit v den měření VZT",
    "Před příjezdem",
    "Domluvte přístup k místům měření a přítomnost obsluhy, která zná nastavení jednotek. Připravte jejich označení podle projektu.",
    "Při měření",
    "Společně zaznamenáme zapnuté jednotky a nastavení výkonu. Uveďte také další zařízení, která mohou být v místě slyšet.",
    "hluk-nocni-provoz-arealu",
    "Posouzení nočního provozu"
  ],
  "mereni-nove-haly": [
    "Jak sladit měření s instalací linky",
    "Hala před montáží",
    "Vyznačte budoucí pracoviště a polohu vysokých strojů. Upřesníme, kde má smysl měřit osvětlení už v této fázi.",
    "Zkušební provoz",
    "Po spuštění domluvíme reprezentativní směnu pro měření hluku a dalších faktorů. Při změně dispozice vyznačíme i nově zastíněná místa.",
    "mereni-osvetleni-pracoviste-khs-kolaudace",
    "Osvětlení před kolaudací"
  ],
  "mereni-tezkych-kovu-emise": [
    "Odběr kovů u jedné technologie",
    "Na výduchu",
    "Pro měření emisí rozlište jednotlivé větve odsávání, místa filtrace a měřicí otvory. Připojte seznam kovů ze zadání.",
    "V pracovním ovzduší",
    "Pro měření u svářeče nebo brusiče uveďte složení materiálu, polohu obsluhy vůči zdroji a dobu každé operace.",
    "galvanovna-povoleni-provozu",
    "Podklady pro galvanovnu"
  ],
  "mereni-pro-kolaudaci": [
    "Kontrolní seznam pro projektanta",
    "Zadání a výkresy",
    "Přiřaďte každý bod požadavku úřadu ke konkrétní místnosti, označení technologie a aktuálnímu výkresu.",
    "Připravenost provozu",
    "Uveďte termín dokončení osvětlení, spuštění vzduchotechniky a zahájení výroby. Navrhneme pořadí měření a přehled protokolů pro jednotlivé části stavby.",
    "zmena-technologie-vyrobni-areal-ovzdusi-hluk-odpady-eia",
    "Změny výrobní technologie"
  ],
  "mereni-prasnosti": [
    "Příklad osobního odběru při broušení",
    "Práce u brusky",
    "Do rozpisu směny uveďte materiál, nástroj, místní odsávání a dobu broušení. U osobního odběru sledujeme prach v dýchací zóně pracovníka.",
    "Další činnosti",
    "Oddělte výměnu dílů, úklid a práci mimo brusírnu. K výsledku tak můžeme přiřadit skutečný průběh směny pro podklady ke kategorizaci.",
    "",
    ""
  ]
};

const expertTopics = new Set(["sluzby/mereni-emisi", "sluzby/odborne-posudky", "sluzby/rozptylove-studie", "sluzby/eia-oznameni-zameru"]);

export function FieldGuide({ slug }: { slug: string }) {
  const guide = guides[slug];
  if (!guide) return null;
  const [title, first, text, second, more, article, label] = guide;
  return <section className={styles.guide} data-field-guide={slug} aria-labelledby="priprava-zakazky">
    <h2 id="priprava-zakazky">{title}</h2>
    <div className={styles.pair}>
      <div><h3>{first}</h3><p>{text}</p></div>
      <div><h3>{second}</h3><p>{more}</p></div>
    </div>
    <div className={styles.links}>
      {article && <a href={`/poradna/${article}/`}>{label}</a>}
      {expertTopics.has(slug) && <a href={localizeHref("/o-spolecnosti-naturchem#frantisek-hezina", "cs")}>Odborné zaměření Ing. Františka Heziny</a>}
      {slug === "sluzby/mereni-hluku" && <a href={localizeHref("/poradna/cena-hlukove-studie-podklady-nabidka", "cs")}>Orientační ceny hlukových studií</a>}
    </div>
  </section>;
}
