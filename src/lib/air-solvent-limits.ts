import type { AirCase, DutyAnswers, DutyQuestion } from "@/lib/air-operator-rules";
import { permitContext } from "@/lib/air-permit-context";

export type SolventField = "printingMode" | "wireSize" | "recoveredSolvents" | "creosote" | "laminateCut" | "oilProduct" | "oilGroup";
const supplementaryCodes = new Set(["9.1", "9.2", "9.3", "9.4", "9.7", "9.15", "9.16", "9.17", "9.18", "9.20", "9.21", "9.22", "9.23", "9.24"]);
const oilLimits = [
  ["fat", "Živočišný tuk", "1,5"], ["castor", "Ricin", "3"], ["rape", "Řepková nebo slunečnicová semena", "1"],
  ["soya", "Sójové boby – normální drť", "0,8"], ["white", "Sójové boby – bílé vločky", "1,2"],
  ["other", "Ostatní semena a jiný rostlinný materiál – základní zpracování", "3"],
  ["fraction", "Ostatní semena a jiný rostlinný materiál – frakcionace bez odstraňování klovatiny či pryskyřic", "1,5"],
  ["degum", "Ostatní semena a jiný rostlinný materiál – odstraňování klovatiny či pryskyřic", "4"]
] as const;

const tonne = 1_000_000;
const noYes = [["yes", "Ano"], ["no", "Ne"]] as const;
export function isSupplementarySolvent(code: string) { return supplementaryCodes.has(code); }

function ask(field: SolventField, title: string, help: string, values: readonly (readonly [string, string])[]): DutyQuestion {
  return { field, title, help, options: [...values.map(([value, label]) => ({ value, label })), { value: "unknown", label: "Nevím" }] };
}

export function solventVariantQuestion(code: string, a: DutyAnswers, amount?: number): DutyQuestion | undefined {
  if (amount === undefined) return;
  if (code === "9.3" && amount > 15 * tonne && !a.printingMode) return ask("printingMode", "Kterou tiskařskou činnost posuzujete?",
    "Při spotřebě nad 15 t/rok ovlivňuje typ činnosti hodnotu pro fugitivní emise.",
    [["screen", "Rotační sítotisk na textil nebo lepenku"], ["other", "Jiná činnost uvedená v druhé skupině bodu 1.3"]]);
  if (code === "9.15" && amount > 5 * tonne && !a.wireSize) return ask("wireSize", "Je průměr natíraného drátu menší než 0,1 mm?",
    "Pokud povrchově upravujete více průměrů, posuzujte je zvlášť.", noYes);
  if ((code === "9.16" && amount > 5 * tonne || code === "9.22" && amount > 50 * tonne || code === "9.23" && amount > 15 * tonne) && !a.recoveredSolvents)
    return ask("recoveredSolvents", "Používáte v této technologii znovu regenerovaná rozpouštědla?",
      "Poznámka k tabulce rozlišuje právě opětovné využití regenerovaných rozpouštědel.", noYes);
  if (code === "9.17" && !a.creosote) return ask("creosote", "Používáte k impregnaci dřeva kreosot?",
    "Pro zařízení s kreosotem se tabulkový limit TOC podle poznámky nepoužije.", noYes);
  if (code === "9.18" && amount > 5 * tonne && !a.laminateCut) return ask("laminateCut", "Brousíte nebo řežete lamináty v rámci zdroje?",
    "Pro tuto část procesu tabulka samostatně uvádí limit TZL.", noYes);
  if (code === "9.24" && amount > 10 * tonne && !a.oilProduct && !a.oilGroup)
    return ask("oilGroup","Co zpracováváte?","Příloha č. 5, část II, bod 14.",[
      ["listed","Živočišný tuk, ricin, řepku, slunečnici nebo sóju"], ["other","Ostatní semena nebo jiný rostlinný materiál"]
    ]);
  if (code === "9.24" && amount > 10 * tonne && !a.oilProduct && ["listed","other"].includes(a.oilGroup??"")) return ask("oilProduct", "Jaký proces nebo surovinu posuzujete?",
    "Tabulka má různé hodnoty na tunu zpracované suroviny. U kombinovaných provozů posuďte každou činnost zvlášť.",
    (a.oilGroup==="listed"?oilLimits.slice(0,5):oilLimits.slice(5)).map(([key, label]) => [key, label]));
}

type SolventResult = { state: "rule" | "review" | "permit"; headline: string; text: string; measuredDefault?: "annual" | "threeYears" | "calculate" };

export function supplementSolventLimits(input: AirCase, a: DutyAnswers, amount?: number): SolventResult | undefined {
  const code = input.code;
  if (!isSupplementarySolvent(code)) return;
  const project = permitContext(a) === "absent";
  const needs = (text: string) => ({ state: "review" as const, headline: "Ověřte použitelnou hodnotu pro tuto činnost", text });
  const below = (point: string, min: number) => ({ state: "permit" as const, headline: input.operation2027 ? "Tabulkový limit platí až nad " + min + " t/rok" : "Číselná hodnota závisí na projektované spotřebě",
    text: `Tabulka v bodu ${point} začíná nad ${min} t/rok. Prověřte technické podmínky a případné limity dalších látek.` +
      (project ? "" : " Zkontrolujte také podmínky povolení.") });
  const limit = (point: string, headline: string, note: string, measuredDefault?: SolventResult["measuredDefault"]): SolventResult => ({
    state: "rule", headline, text: `Výchozí hodnoty přílohy č. 5 části II bodu ${point}. ${note}` +
      (project ? " Pro žádost potvrďte rozsah činnosti a posuzované látky." : " Porovnejte je s povolením a rozsahem činnosti."), measuredDefault
  });
  const tocText = "TOC se uvádí za normálních podmínek ve vlhkém plynu.";
  const ratioText = "VOCF je procentní podíl fugitivních emisí počítaný podle přílohy, ne koncentrace ve výduchu.";
  if (amount === undefined || a.solvents !== "ordinary") return needs("Potvrďte projektovanou spotřebu a případný zvláštní režim používaných látek.");
  const t = amount / tonne;
  if (["9.1", "9.2", "9.3", "9.4"].includes(code)) {
    if (t < 0.6 || a.outlet !== "yes") return needs("Ověřte hranici 0,6 t/rok, výduch a případný emisní strop.");
    if (code === "9.3" && t > 15 && !["screen", "other"].includes(a.printingMode ?? "")) return needs("Pro jiné tiskové činnosti nad 15 t/rok odlište rotační sítotisk na textil a lepenku od ostatních postupů uvedených v tabulce.");
    const toc = code === "9.1" && t > 15 ? 20 : 50;
    const fugitive = code === "9.1" ? 30 : code === "9.2" ? 10 : code === "9.4" ? 15 : t > (a.printingMode === "screen" ? 30 : 25) ? 20 : 25;
    const alternative = t > 200 && ["9.1", "9.2"].includes(code) ? ` Pokud je místo měření povolen výpočet, prověřte také hodnotu VOCE ${code === "9.1" ? 10 : 5} % podle poznámky.` : "";
    return limit("1." + code.split(".")[1], `TOC ${toc} mg/m³` + (t > 15 ? ` · VOCF ${fugitive} %` : ""), tocText +
      (t > 15 ? " " + ratioText : "") + alternative, t <= 15 ? "threeYears" : "annual");
  }
  if (code === "9.7") return t > 0 && a.solventUse === "yes" ? limit("3", "VOCE 20 g/kg vyčištěného a vysušeného výrobku",
    "Příloha vyžaduje také záchyt par s úplnou recyklací rozpouštědel. Pravidelné zjišťování je výpočtem podle § 3 odst. 6 písm. b).", "calculate") :
    needs("Ověřte, zda jde o chemické čištění využívající organická rozpouštědla.");
  if (code === "9.15") {
    if (t <= 5) return below("5", 5);
    if (!noYes.some(([value]) => value === a.wireSize)) return needs("Zkontrolujte průměr natíraného drátu; hranice je 0,1 mm.");
    return limit("5", `VOCE ${a.wireSize === "yes" ? 10 : 5} g/kg výrobku`, "Výpočet vychází z hmotnosti výrobku a celkových emisí VOC.");
  }
  if (code === "9.17") {
    if (t < 0.6 || a.outlet !== "yes" || a.creosote !== "no") return needs("Ověřte výduch, hranici 0,6 t/rok a výjimku pro TOC u zařízení používajícího kreosot.");
    return limit("7", "TOC 100 mg/m³" + (t > 5 ? ` · VOCF ${t <= 200 ? 45 : 35} %` : ""), tocText +
      ` Pro zjišťování výpočtem místo měření tabulka uvádí VOCE ${t <= 200 ? 11 : 9} kg/m³ impregnovaného dřeva.`, t <= 5 ? "threeYears" : "annual");
  }
  if (code === "9.18") {
    if (t <= 5) return below("8", 5);
    return limit("8", "VOCE 30 g/m² finální nalaminované plochy" + (a.laminateCut === "yes" && a.outlet === "yes" ? " · TZL 3 mg/m³" : ""),
      "Limit TZL se vztahuje na broušení a řezání laminátů v rámci zdroje. Ověřte příslušné výduchy, zvlášť pokud se nedají vyhodnotit společně.");
  }
  if (code === "9.21") return t > 5 ? limit("11", "VOCE 25 g/pár obuvi", "Jde o podíl hmotnosti VOC k počtu vyrobených párů.") : below("11", 5);
  if (code === "9.24") {
    if (t <= 10) return below("14", 10);
    const product = oilLimits.find(([name]) => name === a.oilProduct);
    return product ? limit("14", `VOCE ${product[2]} kg/t zpracované suroviny`, `Zvolená činnost: ${product[1]}.`) : needs("Zvolte přesnou surovinu a typ operace podle tabulky v bodu 14.");
  }
  const point = code === "9.16" ? "6" : code === "9.20" ? "10" : code === "9.22" ? "12" : "13";
  const min = code === "9.16" ? 5 : code === "9.20" ? 100 : code === "9.22" ? 50 : 15;
  if (t <= min) return below(point, min);
  if (a.outlet !== "yes" || code !== "9.20" && !noYes.some(([value]) => value === a.recoveredSolvents))
    return needs("Ověřte výduch a případnou podmínku opětovného využívání regenerovaných rozpouštědel.");
  const concentration = code === "9.20" ? 150 : code === "9.16" ? a.recoveredSolvents === "yes" ? t > 200 ? 100 : 150 : 50 : a.recoveredSolvents === "yes" ? 150 : 20;
  const fugitive = code === "9.20" ? t > 1000 ? 3 : 5 : code === "9.22" ? 5 : code === "9.23" ? 25 : t <= 15 ? 25 : t <= 200 ? 20 : 15;
  return limit(point, `TOC ${concentration} mg/m³ · VOCF ${fugitive} %`, tocText + " " + ratioText +
    (code === "9.16" ? "" : ` Při zjišťování emisí výpočtem namísto měření tabulka uvádí také VOCE ${fugitive} %.`), "annual");
}
