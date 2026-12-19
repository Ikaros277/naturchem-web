// Vyhláška 415/2012 Sb., příloha 8 část II, rok 2027. Jednotka mg/m³,
// pokud řádek výslovně neudává jinou. Podmínky jsou součástí výběru.
// Odbornou kontrolu této verze potvrdil zadavatel 19. 12. 2026.
import type { Operation } from "./air-annex8-periods";

const keys: Record<string, string> = {
  TZL: "dust",
  "SO₂": "so2",
  NOₓ: "nox",
  "NO₂": "nox",
  CO: "co",
  TOC: "toc",
  HCl: "chlorine",
  HF: "fluorine",
  "H₂S": "sulfide",
  "Cl₂": "chlorine",
};
function table(
  section: string,
  conditions: Operation["conditions"],
  help: string,
  values: string[],
  kind: Operation["kind"] = "annual",
): Operation {
  return {
    section,
    conditions,
    help,
    kind,
    rows: values.map((spec) => {
      const [limit, label = "", condition] = spec.split("|");
      const substance = limit.split(" ")[0];
      const key = Object.hasOwn(keys, substance) ? keys[substance] : "outside";
      if (condition && condition !== "C" && condition !== "B") throw Error("Neznámé vztažné podmínky");
      return [spec, label, key, limit, condition === "C" || condition === "B" ? condition : conditions];
    }),
  };
}

const heat = ["SO₂ 400|Palivo jiné než výhradně zemní plyn", "NOₓ 400", "CO 800"];
const rolling = "Pece s přímým procesním ohřevem nebo se speciální ochrannou atmosférou.";
const bath = "Technologický ohřev procesní vany. Pouze pece s přímým procesním ohřevem nebo se speciální ochrannou atmosférou.";
const glass =
  "Přepočet na kyslík ověřte podle poznámky 15 (zejména kyslíkové tavení, elektrický otop a chlazení přisáváním vzduchu).";
const melting = ["TZL 100|Tok pod 2,5 kg/h", "TZL 50|Tok od 2,5 kg/h", "SO₂ 500|Zemní plyn", "SO₂ 1600|Jiné palivo"];
export const secondaryTitaniumDust = "TZL 150|Vedlejší výpust, hodinový průměr";
const titanium = ["TZL 50|Hlavní výpust, hodinový průměr", secondaryTitaniumDust];
export const industry: Record<string, Operation> = {
  "3.4": table("2.2.2", "A", "Briketování, sušení nebo nízkoteplotní karbonizace uhlí.", ["TZL 20", "TOC 50"]),
  "3.5.1": table("2.3.1", "A", "Otop koksárenské baterie, referenční O₂ 5 %.", ["TZL 20", "SO₂ 500", "NOₓ 500"]),
  "3.5.2": table("2.3.2", "A", "Příprava uhelné vsázky.", ["TZL 20"]),
  "3.5.4": table("2.3.3", "A", "Vytlačování koksu s odsáváním do odprašovacího zařízení.", ["TZL 20"]),
  "3.5.5": table("2.3.4", "A", "Třídění koksu s odsáváním.", ["TZL 10"]),
  "3.6": table("2.4.1", "A", "Jen zplyňování a zkapalňování uhlí podle poznámky 1, mimo kód 2.1.", [
    "TZL 50",
    "SO₂ 2500",
    "NOₓ 500",
    "CO 800",
    "H₂S 10",
    "NH₃ 50",
  ]),
  "4.1.1": table("3.1.1", "A", "Příprava vsázky pro pražení nebo slinování rudy.", ["TZL 50"]),
  "4.1.2": table("3.1.2", "A", "Spékací pás aglomerace. U Hg a PCDD/F zkontrolujte také část A přílohy č. 4 zákona.", [
    "TZL 30",
    "SO₂ 400",
    "NOₓ 400",
    "Hg 0,05|Plynné sloučeniny rtuti",
    "PCDD/F 0,4 ng I-TEQ/Nm³",
  ]),
  "4.1.3": table("3.1.3", "A", "Manipulace se spečencem, jeho chlazení, drcení, mletí či třídění.", ["TZL 30"]),
  "4.1.4": table("3.1.4", "A", "Peletizace rudy. Rozlište přípravu a vytvrzování.", [
    "TZL 20|Drcení nebo sušení",
    "TZL 15|Vytvrzovací pás",
    "SO₂ 50|Vytvrzovací pás",
    "HF 3|Vytvrzovací pás",
    "HCl 3|Vytvrzovací pás",
  ]),
  "4.2.1": table("3.2.1", "A", "Doprava a manipulace s vysokopecní vsázkou.", ["TZL 20"]),
  "4.2.2": table("3.2.2", "A", "Odlévání z vysoké pece.", ["TZL 15"]),
  "4.2.3": table("3.2.3", "A", "Ohřívač větru, referenční O₂ 3 %.", ["SO₂ 200", "NOₓ 100", "CO 5000"]),
  "4.3.1": table("3.3.1", "A", "Doprava či manipulace při výrobě oceli, také mletí a třídění strusky.", ["TZL 20"]),
  "4.3.2": table("3.3.2", "A", "Nístějová pec s intenzifikací kyslíkem.", ["TZL 50", "SO₂ 400", "NOₓ 400"]),
  "4.3.3": table("3.3.3", "A", "Kyslíkový konvertor.", ["TZL 50|Mimo sekundární odprášení", "TZL 20|Sekundární odprášení"]),
  "4.3.4": table("3.3.4", "A", "Elektrická oblouková pec v ocelárně.", ["TZL 20"]),
  "4.3.5": table("3.3.5", "A", "Pánvová pec.", ["TZL 20", "SO₂ 400", "NOₓ 400", "CO 1000"]),
  "4.3.6": table("3.3.6", "A", "Indukční pece v ocelárně, projektovaná kapacita celkem od 2,5 t/h.", ["TZL 50"]),
  "4.4": table("3.4.1", "A", "Válcovny. " + rolling, heat),
  "4.5": table("3.4.2", "A", "Kovárny, celkový jmenovitý tepelný příkon od 1 MW. " + rolling, heat, "heat"),
  "4.6.2": table(
    "3.5.2",
    "A",
    "Spalovací jednotky žíhacích nebo sušicích pecí, celkový jmenovitý tepelný příkon od 0,3 MW.",
    heat,
    "heat",
  ),
  "4.6.3": table("3.5.3", "A", "Tavení v elektrické obloukové peci ve slévárně železných kovů.", ["TZL 20"]),
  "4.6.4": table("3.5.4", "A", "Indukční tavení ve slévárně železných kovů.", ["TZL 20"]),
  "4.6.5": table("3.5.5", "A", "Kuplovny.", [
    "TZL 20",
    "SO₂ 400",
    "NOₓ 400",
    "CO 1000|Horkovětrná kuplovna, komín za rekuperátorem",
    "TOC 50|Studenovětrná kuplovna",
  ]),
  "4.6.6": table("3.5.6", "A", "Ostatní tavicí pece na kapalná paliva.", ["TZL 20", "SO₂ 1700", "NOₓ 400", "CO 300"]),
  "4.6.7": table("3.5.7", "A", "Ostatní tavicí pece na plynná paliva.", ["TZL 20", "NOₓ 400", "CO 200"]),
  "4.8.2": table("3.7.2", "A", "Pecní agregát pro výrobu neželezných kovů.", [
    "TZL 10|Olovo",
    "TZL 20|Měď nebo zinek včetně Imperial Smelting",
    "TZL 30|Ostatní výroby",
    "NOₓ 400",
    "TOC 50",
  ]),
  "4.9": table(
    "3.7.3",
    "A",
    "Elektrolýza hliníku. Vedle koncentrace platí i limit z denních průměrů: TZL 5 kg/t Al a HF 0,5 kg/t Al.",
    ["TZL 20", "HF 2"],
  ),
  "4.10": table(
    "3.7.4",
    "A",
    "Tavení a odlévání od projektované kapacity 200 kg slitiny denně. Při roztavování hliníku nepoužívejte organické sloučeniny s chlorem.",
    ["TZL 20", "NOₓ 400|Mimo elektrický otop", "Zn 10|Zinek a jeho slitiny"],
  ),
  "4.15": table("3.8.5", "A", "Nejvýše 1 t pokovené oceli za hodinu. " + bath, ["TZL 50", "NO₂ 400"]),
  "4.16": table("3.8.6", "A", "Nad 1 t pokovené oceli za hodinu. " + bath, ["TZL 20", "NO₂ 400"]),
  "4.17": table("3.8.7", "A", "Žárové zinkování.", ["TZL 10", "Zn 5"]),
  "5.1.1": table(
    "4.1.1",
    "A",
    "Manipulace a skladování. U hydratace páleného vápna platí podmínky C.",
    ["TZL 30|Mimo hydrataci", "TZL 30|Hydratace páleného vápna|C"],
    "threeYears",
  ),
  "5.1.2": table("4.1.2", "A", "Rotační pec na slínek, referenční O₂ 10 %.", ["TZL 30", "SO₂ 400", "NOₓ 500"]),
  "5.1.3": table("4.1.3", "A", "Ostatní zařízení při výrobě cementu.", ["TZL 30"]),
  "5.1.4": table("4.1.4", "A", "Rotační pec na vápno, referenční O₂ 11 %.", ["TZL 30", "NOₓ 1200"]),
  "5.1.5": table("4.1.5", "A", "Nerotační vápenická pec, referenční O₂ 11 %.", [
    "TZL 30",
    "NOₓ 1200",
    "CO 3 % obj.|Pouze šachtová koksová pec",
  ]),
  "5.1.6": table("4.1.6", "A", "Pece na produkty odsíření provozované nezávisle na odsíření.", [
    "TZL 50",
    "NOₓ 200",
    "SO₂ 100",
    "CO 100",
  ]),
  "5.1.7": table("4.1.7", "A", "Rotační pec na jílovce nebo kaolín.", ["TZL 75", "NOₓ 500"]),
  "5.2": table("4.1.8", "C", "Výroba materiálů nebo výrobků s obsahem azbestu.", ["Azbest 0,1"]),
  "5.3:small": table(
    "4.2.2",
    "A",
    "Tavení do 150 t/rok včetně. Referenční O₂ 13 %. " + glass,
    [...melting, "NOₓ 2000"],
    "threeYears",
  ),
  "5.3:large": table(
    "4.2.1",
    "A",
    "Tavení nad 150 t/rok. O₂: kontinuální 8 %, diskontinuální 13 %, frity 15 %. " +
      glass +
      " U TZL a SO₂ ověřte vazbu na generální opravu podle poznámky 20.",
    [
      ...melting,
      "NOₓ 2000|Kontinuální regenerační pec bez čeření dusičnany",
      "NOₓ 4000|Kontinuální regenerační pec s čeřením dusičnany",
      "NOₓ 1000|Diskontinuální bez čeření dusičnany",
      "NOₓ 2000|Diskontinuální s čeřením dusičnany",
      "NOₓ 1200|Kontinuální rekuperační bez čeření dusičnany",
      "NOₓ 2400|Kontinuální rekuperační s čeřením dusičnany",
      "CO 800|Tok od 5 kg/h",
      "Kovy 5|Pb, Sb, Mn, V, Sn a Cu celkem od 0,05 kg/h",
      "Kovy 2|Co, Ni, Cr, As, Cd a Se celkem od 0,01 kg/h mimo barevné ploché selenové sklo",
      "Se 10|Barevné ploché selenové sklo",
      "HF 50|Tok od 0,05 kg/h",
      "HCl 30|Tok od 0,05 kg/h",
    ],
  ),
  "5.4": table("4.2.3", "C", "Skleněná vlákna s organickými pojivy.", [
    "TZL 50|Odsávání, doprava, manipulace a ostatní zdroje prachu",
    "TZL 75|Usazování, vytvrzování či sušení s pojivy",
    "SO₂ 800|Zemní plyn",
    "SO₂ 1600|Ostatní paliva",
    "NOₓ 2000",
    "VOC 50",
  ]),
  "5.5": table(
    "4.2.4",
    "A",
    "Jen tavení polotovarů nebo střepů s ohřevem spalováním paliv.",
    ["TZL 100|Jiné palivo než zemní plyn", "NOₓ 500", "CO 800"],
    "threeYears",
  ),
  "5.7": table("4.3.1", "A", "Magnezit a bazické žáruvzdorné výrobky.", [
    "TZL 20|Výpal nebo sušení",
    "TZL 10|Jiná operace",
    "SO₂ 400|Výpal nebo sušení",
    "NOₓ 1000|Do 1 300 °C včetně",
    "NOₓ 1500|Výpal z hmoty nad 1 300 °C",
  ]),
  "5.8": table("4.3.2", "A", "Kupolová pec na nerostné materiály.", ["TZL 20", "SO₂ 2500", "HF 10", "HCl 50"]),
  "5.9": table("4.3.3", "A", "Kompozitní nerostná vlákna s organickým pojivem.", ["TZL 20", "TOC 50"]),
  "5.10": table("4.4.1", "A", "Keramické výrobky podle bodu 4.4.1.", ["TZL 75", "SO₂ 1500", "NOₓ 500", "CO 800", "TOC 50"]),
  "6.1": table("5.1.1", "C", "Výroba dichlorethanu nebo vinylchloridu.", [
    "1,2-dichlorethan 5|Obě výroby",
    "Vinylchlorid 5|Jen výroba vinylchloridu",
  ]),
  "6.3": table("5.1.2", "C", "Akrylonitril. Vybírejte podle výrobku a místa odběru.", [
    "Akrylonitril 0,2|Vlákna, za spalovacím zařízením na snížení emisí",
    "Akrylonitril 5|Vlákna, za jiným čištěním",
    "Akrylonitril 10|ACN polymery, za čištěním",
    "Akrylonitril 20|ACN polymery, ze sušárny",
    "Akrylonitril 10|Mokré zvlákňování, za čištěním",
    "Akrylonitril 35|Suché zvlákňování, za čištěním",
    "Akrylonitril 25|ABS, ze sušárny",
  ]),
  "6.4": table(
    "5.1.3",
    "C",
    "PVC. Zvlášť zkontrolujte obsah vinylchloridu v hotovém výrobku (10 g/t PVC) a měsíční průměr v suspenzi při přechodu na otevřené zpracování či sušení (100 g/t PVC).",
    ["Vinylchlorid 5|Odpadní plyn"],
  ),
  "6.5": table("5.1.4", "C", "Mimo kapalné epoxidy zpracovávané přímo na místě konečného použití.", [
    "TZL 20|Mechanické zpracování od 1 000 t vstupu za rok podle projektu",
    "TOC 85|Kapalné epoxidy s aminy",
    "TOC 50|PUR dílce a stavebniny bez nadouvání uhlovodíkem",
    "NH₃ 50|Tepelné zpracování aminoplastů či fenoplastů",
  ]),
  "6.6": table("5.1.5", "C", "Viskóza. U střiže a textilního hedvábí ověřte také měrnou výrobní emisi sirouhlíku 200 000 g/t.", [
    "H₂S 10|Mimo kordové hedvábí",
    "H₂S 50|Kordové hedvábí",
    "CS₂ 100|Mimo kordové hedvábí",
    "CS₂ 400|Kordové hedvábí",
    "H₂S+CS₂ 200|Střiž a textilní hedvábí, součet",
  ]),
  "6.7": table("5.1.6", "B", "Gumárenské pomocné přípravky. Referenční O₂ 11 % mimo zařízení na saze.", [
    "TZL 20",
    "NOₓ 700|Spalování odpadních plynů mimo fléru a mimo výrobu sazí",
  ]),
  "6.10": table("5.1.8", "B", "Mokrá výroba acetylenu.", ["TOC 200"]),
  "6.12": table("5.2.2", "A", "Současně 50 g/t z měsíčního průměru výroby přepočtené na kyselinu o koncentraci 36 %.", [
    "HCl 25|Výroba kyseliny chlorovodíkové",
  ]),
  "6.13": table("5.2.3", "A", "Clausův proces. Výkon v tunách síry za den je projektovaný. Plyn se sulfanem se spaluje.", [
    "H₂S 10|Sulfan",
    "Síra 4 %|Sloučeniny jako S, do 20 t/den včetně",
    "Síra 2 %|Jako S, nad 20 až 50 t/den včetně",
    "Síra 1,5 %|Jako S, nad 50 t/den, povoleno nejpozději 1. 1. 2007",
    "Síra 0,5 %|Jako S, nad 50 t/den, povoleno po 1. 1. 2007",
  ]),
  "6.15": table("5.2.5", "C", "Měsíční průměr výroby v přepočtu na 100% kyselinu sírovou.", [
    "SO₂ 2,2 kg/t|Výroba kyseliny sírové",
  ]),
  "6.16": table("5.2.6", "C", "Vztaženo k měsíčnímu průměru výroby amoniaku.", ["NH₃ 0,2 kg/t|Výroba amoniaku"]),
  "6.17": table("5.2.7", "A", "Výroba kyseliny dusičné a jejích solí.", [
    "NO₂ 350|Mimo jednotky pro úpravu koncentrace",
    "NO₂ 1,6 kg/t|V přepočtu na 65% kyselinu",
    "NH₃ 300|Selektivní redukce oxidů dusíku amoniakem|C",
  ]),
  "6.18": table("5.2.8", "B", "Výroba hnojiv.", [
    "TZL 20|Drcení fosfátové horniny",
    "TZL 50|Ostatní operace",
    "SO₂ 2500|Použití kyseliny sírové",
    "NOₓ 500",
    "NH₃ 50",
    "HCl 50|NPK hnojiva",
    "HF 10|Hnojiva z fosfátové horniny",
  ]),
  "6.21": table(
    "5.2.9",
    "B",
    "Sulfátová výroba TiO₂. U SO₂ zahrňte i SO₃ a kapky kyseliny z rozkladu a kalcinace v přepočtu na SO₂.",
    [
      ...titanium,
      "SO₂ 500|Koncentrace kyselého odpadu, hodinový průměr",
      "SO₂ 6 kg/t|Rozklad a kalcinace, roční průměr na tunu TiO₂",
    ],
  ),
  "6.22": table("5.2.10", "B", "Chloridová výroba TiO₂.", [
    ...titanium,
    "Cl₂ 5|Denní průměr, žádný minutový průměr nad 40 mg/m³",
  ]),
  "6.23": table("5.2.11", "C", "Výroba ostatních pigmentů.", [
    "TZL 100|Litopon, stálá běloba nebo železité pigmenty",
    "TZL 50|Jiné pigmenty v bodu 5.2.11",
  ]),
  "7.8": table(
    "6.7",
    "C",
    "Výroba dřevních desek do 600 m³/den. Nad tuto kapacitu posuďte změnu podmínek podle poznámky 4 a integrované povolení.",
    [
      "TZL 10|Broušení",
      "TZL 30|Mimo broušení a sušení třísek a vláken",
      "TZL 30|Sušení třísek a vláken|B",
      "TOC 250|Sušení třísek a vláken|B",
      "Formaldehyd 15|Lisování s pryskyřicí na bázi formaldehydu",
    ],
  ),
  "7.9": table("6.8", "A", "Hmotnost síry včetně sloučenin se vztahuje na tunu absolutně suché vařákové buničiny.", [
    "TZL 50|Sulfitový regenerační kotel, O₂ 5 %",
    "TZL 50|Sulfátový regenerační kotel či vápenná pec, O₂ 6 %",
    "Síra 2000 g/t|Sulfitová výroba včetně spalování výluhů",
    "Síra 350 g/t|Sulfátová výroba, centrální odstraňování zápachu",
  ]),
  "7.10": table("6.9", "B", "Použití VOC při impregnaci nebo při výrobě speciálního papíru.", ["TOC 40"]),
  "7.14": table(
    "6.12",
    "C",
    "Mimo kategorii 6.8 přílohy č. 1 zákona o integrované prevenci, kde platí A. Rozsah PAH ověřte v poznámce 4.",
    [
      "TZL 50",
      "TOC 100|Míchání a formování s kapalnými pojivy za tepla",
      "TOC 200|Kruhová pec pro elektrody či uhlíkové cihly",
      "TOC 50|Komorové a tunelové pece impregnace na bázi dehtu",
      "PAH 0,2|Pevný dehet, surová pasta a bloky, výpal a impregnace uhlíku či grafitu",
    ],
  ),
  "7.15": table(
    "6.13",
    "A",
    "Krematoria a výhradní spalování zvířecích těl a zbytků. Referenční O₂ 17 %. Za posledním přívodem vzduchu nejméně 850 °C a setrvání spalin alespoň 2 s.",
    ["TZL 50", "NOₓ 350", "CO 100", "TOC 15"],
  ),
};
