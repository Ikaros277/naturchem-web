import styles from "./service-detail.module.css";

// Illustrative client briefs, never presented as completed assignments.
const examples: Record<string, [string, string]> = {
  "akusticke-posudky": [
    "Přenos zvuku mezi místnostmi",
    "V sousední kanceláři je slyšet provoz zasedací místnosti. V půdorysu jsme označili společnou příčku, dveře a trasu vzduchotechniky. Potřebujeme zjistit, kudy zvuk prochází."
  ],
  "bezpecnostni-listy": [
    "Kontrola dokumentace výrobku",
    "Měníme dodavatele čisticí směsi. Přikládáme původní a nový bezpečnostní list a popis použití. Potřebujeme zjistit, které pokyny pro obsluhu upravit."
  ],
  "chemicke-latky": [
    "Změna lepidla ve výrobě",
    "Zavádíme nové lepidlo. Směs připravujeme ručně a nanášíme válečkem. Přikládáme bezpečnostní list a popis odsávání. Potřebujeme posoudit jednotlivé pracovní úkony."
  ],
  "eia-oznameni-zameru": [
    "Rozšíření provozu",
    "V průmyslové zóně plánujeme druhou linku. V situaci jsme vyznačili obec, hranici areálu a příjezd. V tabulce uvádíme stávající a plánovanou roční kapacitu i počet jízd."
  ],
  "eia-posudky-poradenstvi": [
    "Příprava investice",
    "Zvažujeme dvě lokality pro stejnou technologii. Potřebujeme určit, které vlivy má projektant prověřit před výběrem pozemku. Přikládáme popis záměru a obě situace."
  ],
  "ghg-overovani": [
    "Podklady k ověření emisí GHG",
    "Připravujeme výkaz za uplynulý rok. V přehledu uvádíme zahrnuté provozy, zdroje dat o spotřebě paliv a používanou metodiku. Potřebujeme ověřit, zda zakázka spadá do Vašeho rozsahu."
  ],
  "hlukove-studie": [
    "Porovnání umístění technologie",
    "Uvažujeme o umístění chladicí jednotky na střechu nebo za halu. V noci má běžet na snížený výkon. Potřebujeme porovnat obě varianty u nejbližších obytných domů."
  ],
  "imisni-dopady": [
    "Změna výduchu",
    "Projektant navrhuje přesun výduchu na druhou stranu haly. Chceme porovnat vliv obou poloh na okolní zástavbu. Přikládáme výkres, parametry výduchu a údaje o emisích."
  ],
  "ippc-integrovana-povoleni": [
    "Změna integrovaného povolení",
    "Ve stávajícím zařízení zvýšíme kapacitu jedné linky. Přikládáme platné povolení, popis změny a porovnání spotřeby surovin i množství odpadů před úpravou a po ní."
  ],
  "ispop": [
    "Hlášení za provozovnu",
    "Potřebujeme připravit hlášení za jednu ze tří provozoven. Uvádíme ohlašovací rok, agendu a změny od minulého podání. Máme zájem i o pravidelnou roční spolupráci."
  ],
  "mereni-diisokyanatu": [
    "Práce s dvousložkovým nátěrem",
    "Pracovník míchá tužidlo, stříká díly a čistí pistoli. Uvádíme délku každé činnosti a způsob větrání. Přikládáme bezpečnostní listy obou složek."
  ],
  "mereni-emisi": [
    "Měření na výduchu lakovny",
    "Lakovací kabina a sušárna mají samostatné výduchy. Přikládáme schéma odsávání a část povolení se seznamem látek. Obě zařízení mohou běžet současně v ranní směně."
  ],
  "mereni-hluku": [
    "Hluk v okolí provozu",
    "Po spuštění nového ventilátoru se sousedé ozývají hlavně v noci. Přikládáme fotografii výduchu a zákres nejbližšího domu. Ventilátor můžeme během měření krátce vypnout."
  ],
  "mereni-mikroklimatu": [
    "Rozdíly mezi pracovními místy",
    "V hale jsou stanoviště u vrat a u pece. Pracovníci se mezi nimi střídají. V půdorysu jsme označili místa práce a doplnili dobu pobytu u každého z nich."
  ],
  "mereni-osvetleni": [
    "Přejímka osvětlení ve výrobní hale",
    "Po výměně svítidel potřebujeme ověřit osvětlení montážních stolů i míst pro vizuální kontrolu výrobků. Přikládáme půdorys s rozmístěním stolů a výškou pracovních ploch."
  ],
  "mereni-tepelna-chladova-zatez": [
    "Střídání teplot během směny",
    "Skladníci přecházejí mezi mrazírnou, expedicí a venkovní rampou. Pro každou část směny uvádíme délku práce, manipulovaná břemena a pracovní oděv."
  ],
  "mereni-vibraci": [
    "Vibrace ve směně údržby",
    "Potřebujeme posoudit expozici pracovníka při broušení a vrtání. Máme seznam nářadí a čistou dobu práce s každým nástrojem. U řidiče vozíku uvádíme zvlášť dobu jízdy po hale a po dvoře."
  ],
  "modelove-vypocty": [
    "Porovnání dvou variant provozu",
    "Porovnáváme dvě trasy nákladních aut v areálu. Potřebujeme podklad pro výběr trasy s ohledem na okolní domy. Posíláme situaci a počty jízd ve dne i v noci."
  ],
  "odborne-posudky": [
    "Výměna technologie",
    "Nahrazujeme sušárnu výkonnějším zařízením. Přikládáme parametry obou zařízení, popis paliva, zapojení do komína a požadavek úřadu."
  ],
  "povoleni-provozu": [
    "Nový zdroj ve stávající hale",
    "Instalujeme záložní zdroj. Posíláme technický list motoru, předpokládané provozní hodiny a stávající povolení areálu. Potřebujeme připravit podklady ke změně."
  ],
  "pracovni-prostredi": [
    "Prašnost a výpary na jednom pracovišti",
    "Brusič během směny také odmašťuje díly. Uvádíme materiál, používaný přípravek a dobu jednotlivých činností. Přikládáme bezpečnostní list a popis místního odsávání."
  ],
  "provozni-rady": [
    "Aktualizace po změně filtrace",
    "Na odsávání jsme vyměnili filtr a změnili způsob kontroly jeho stavu. Přikládáme dosavadní provozní řád, návod výrobce a nové schéma odsávání."
  ],
  "rozptylove-studie": [
    "Nový zdroj a související doprava",
    "Do areálu přibude sušárna. Posíláme umístění komína, parametry spalin, provozní dobu a změnu počtu jízd nákladních aut. Potřebujeme porovnat stav před rozšířením a po něm."
  ],
  "skoleni-chemicke-legislativy": [
    "Školení pro sklad a výrobu",
    "Potřebujeme proškolit skladníky a vedoucí směn. Chceme projít příjem směsi, práci s bezpečnostním listem a označování obalů na příkladech z našeho provozu. Uvádíme počet účastníků a místo školení."
  ],
  "technicke-prilohy": [
    "Doplnění dokumentace stavby",
    "Projektant připravuje změnu výrobní haly. Přikládáme výzvu úřadu a seznam hotových příloh. Potřebujeme doplnit podklady k hluku a ochraně ovzduší."
  ],
  "vypocty-osvetleni": [
    "Projekt výrobní linky",
    "Před objednáním svítidel chceme ověřit návrh pro přesnou montáž. Přikládáme rozměry haly, polohu pracovních ploch a světelnětechnická data navržených svítidel."
  ],
  "zjistovaci-rizeni-eia": [
    "Příprava podkladů k záměru",
    "Chystáme rozšíření recyklačního areálu. Posíláme druhy zpracovaných materiálů, změnu kapacity a dopravní napojení. Potřebujeme určit, které podklady k záměru ještě doplnit."
  ]
};

export function AssignmentExample({ slug }: { slug: string }) {
  const example = examples[slug.replace(/^sluzby\//, "")];
  if (!example) return null;
  return <details className={styles.optionalDocs} data-assignment-example={slug}>
    <summary>Příklad zadání – {example[0].charAt(0).toLocaleLowerCase("cs") + example[0].slice(1)}</summary>
    <p>{example[1]}</p>
  </details>;
}
