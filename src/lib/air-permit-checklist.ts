import { annexRowsFor, annexSourceRows, type AnnexMark } from "@/lib/air-source-codes";
import type { AirCase, DutyAnswers, DutyCard, DutyQuestion } from "@/lib/air-operator-rules";
import { permitContext } from "@/lib/air-permit-context";

const withThermalVariants = new Set(["1.1", "1.2", "1.3", "1.4", "3.1", "4.5"]);

// Příloha č. 20, část I. Kódy s omezenou působností se ptají na typ provozu.
const distances = new Map<string, number>([
  ["2.2", 300], ["2.3", 200], ["2.6", 200], ["2.7", 200], ["2.8", 100], ["3.6", 300],
  ["4.6.1", 200], ["5.11", 200], ["5.14", 400], ["6.5", 200], ["6.8", 200],
  ["7.1", 150], ["7.2", 200], ["7.3", 300], ["7.6", 150], ["7.16", 500], ["7.18", 200],
  ["8", 200], ["9.8", 100], ["9.19", 200], ["9.23", 150], ["9.24", 250]
]);
const partialDistanceCode = new Map<string, string>([
  ["2.2", "Posuzujete skládku jiných odpadů než železného nebo ocelového šrotu?"],
  ["4.6.1", "Jde o jádrovnu nebo formovnu slévárny?"],
  ["6.5", "Vznikají emise styrenu při výrobě nebo zpracování polymerů či kompozitů?"]
]);

function alreadyPermittedChange(a: DutyAnswers) {
  return a.stage === "change" && ["standard", "specific", "integrated"].includes(a.permit ?? "");
}

export function distanceQuestion(input: AirCase, a: DutyAnswers): DutyQuestion | undefined {
  const title = partialDistanceCode.get(input.code);
  if (!title || a.distanceScope || !["new", "change"].includes(a.stage ?? "") || alreadyPermittedChange(a)) return;
  return {
    field: "distanceScope", title, help: "Pro minimální vzdálenosti vyhláška zahrnuje jen určité činnosti pod tímto kódem.",
    options: [{value: "yes", label: "Ano"}, {value: "no", label: "Ne"}, {value: "unknown", label: "Nevím"}]
  };
}

function sitingGuidance(input: AirCase, a: DutyAnswers) {
  const meters = distances.get(input.code);
  if (meters === undefined || !["new", "change"].includes(a.stage ?? "")) return;
  if (alreadyPermittedChange(a)) return "Při změně povolení již povoleného zdroje se podle § 12a odst. 5 minimální vzdálenosti neuplatní. Samostatný nový zdroj posuďte zvlášť.";
  if (input.code === "5.14" && !["plant", "mixer"].includes(a.asphaltVariant ?? ""))
    return "Tabulková vzdálenost je u tohoto kódu uvedena jen pro obalovnu a mísírnu živic. Ověřte druh činnosti, případný souběh a jiné podmínky umístění.";
  if (partialDistanceCode.has(input.code) && a.distanceScope !== "yes") return a.distanceScope === "no" ?
    "U této varianty se nepoužije tabulková vzdálenost uvedená pro jiný typ činnosti pod stejným kódem. Jiné zdroje a podmínky umístění posuďte zvlášť." :
    "Nejprve upřesněte variantu zdroje. Příloha č. 20 se u tohoto kódu nevztahuje na všechny činnosti.";
  return `Tabulka uvádí ${meters} m vůči určeným plochám územního plánu. Ověřte, zda zdroj může emitovat prach či pachové látky, jaké plochy jsou dotčené a zda se použije výjimka podle § 12a; nejde o posouzení konkrétního umístění.`;
}

function marks(input: AirCase, amount: number | undefined, chosenVariant: string | undefined) {
  const variants = annexRowsFor(input.code);
  const selected = input.annexRow === undefined ? undefined : annexSourceRows[input.annexRow];
  if (withThermalVariants.has(input.code) && amount !== undefined && amount < 300_000) return [];
  if (variants.length === 2 && withThermalVariants.has(input.code) && amount !== undefined)
    return [variants[amount > 5_000_000 ? 1 : 0]];
  const picked = chosenVariant !== undefined && /^\d+$/.test(chosenVariant) ? variants[Number(chosenVariant)] : undefined;
  if (picked) return [picked];
  return selected?.[0] === input.code ? [selected] : variants;
}

function commonMark(values: AnnexMark[]) {
  return values.length && values.every(mark => mark === values[0]) ? values[0] : undefined;
}

export function permitChecklist(input: AirCase, answer: DutyAnswers, thermalAmount: number | undefined): DutyCard {
  const withoutPermit = permitContext(answer) === "absent";
  const variants = marks(input, thermalAmount, answer.annexVariant);
  const a = commonMark(variants.map(row => row[2]));
  const b = commonMark(variants.map(row => row[3]));
  const c = commonMark(variants.map(row => row[4]));
  const gas = input.gasBoiler || answer.fuel === "gas";
  const inSmallBand = thermalAmount !== undefined && thermalAmount >= 300_000 && thermalAmount <= 5_000_000;
  const smallGas = inSmallBand && gas && ["1.1", "1.2", "1.3", "1.4"].includes(input.code);
  const smallBackup = inSmallBand && ["1.2", "1.3"].includes(input.code) && (gas || answer.fuel === "diesel" || answer.fuel === "fluid") &&
    answer.use === "reserve" && ["under", "exact"].includes(answer.hours300 ?? "");
  const smallProcess = input.code === "3.1" && gas && inSmallBand && thermalAmount !== undefined && thermalAmount < 1_000_000;
  const newOrChanged = withoutPermit || answer.stage === "new" || answer.stage === "change";
  const siting = sitingGuidance(input, answer);
  const minor = alreadyPermittedChange(answer) && answer.changeEffect === "unchanged";
  const minorTechnical = alreadyPermittedChange(answer) && answer.changeEffect === "condition";
  const operatingRules = c === "X" ? (withoutPermit ?
    "Připravte provozní řád jako podklad. U položky označené ve sloupci C jej zákon stanoví jako součást povolení." :
    "Sloupec C je označený. Provozní řád je u této položky součástí povolení.") :
    c === "type" ? "U tohoto kódu rozhoduje, zda je provozní řád vzhledem k typu činnosti nebo jednotky relevantní." :
      c === "" ? "Sloupec C u této položky označený není. " + (withoutPermit ?
        "Pro žádost přesto prověřte potřebné technické podmínky." : "Závazné technické podmínky ověřte v povolení.") :
        "U stejného kódu může rozhodovat varianta či kapacita. " + (withoutPermit ?
          "Porovnejte řádek přílohy č. 2 s projektem." : "Ověřte odpovídající řádek a výrok povolení.");
  const expert = smallGas || smallBackup ? "Zadaný malý plynový nebo potvrzený záložní zdroj odpovídá výjimce podle § 11 odst. 7. Zkontrolujte palivo, příkon a účel v dokumentaci." :
    minor ? "Podle zadaných údajů odpovídá změna výjimce pro změny bez navýšení výkonu, kapacity či emisí, pokud se neřeší technická podmínka nahrazující limit." :
      "Pro příslušné řízení ověřte odborný posudek podle § 11 odst. 7 včetně výjimek. Záleží na typu řízení a na tom, co se mění.";
  const dispersion = minor || minorTechnical ? "Změna bez zvýšení výkonu, kapacity a emisí nespouští požadavek pro změnu podle § 11 odst. 8; ověřte případné další řízení." :
    a === "" ? "Sloupec A u této položky označený není. Zkontrolujte souběh s jiným zdrojem nebo dalším řízením." :
      a === "X" && (smallGas || smallBackup || smallProcess) ? "Sloupec A je označený, ale pro zadané podmínky lze prověřit výjimku podle § 11 odst. 8. Krajský úřad může studii vyžádat kvůli místním podmínkám." :
        a === "X" ? "Sloupec A je označený. Pro příslušné řízení prověřte rozptylovou studii, dotčené látky s imisními limity a výjimky podle § 11 odst. 8." :
          a === "type" ? "U tohoto kódu rozhoduje relevance podle typu činnosti nebo jednotky." :
            "Ověřte sloupec A u přesné varianty kódu, druh řízení, změnu kapacity nebo emisí a zákonné výjimky.";
  const compensation = b === "" ? "Sloupec B u této položky označený není." :
    b === "gas" && gas ? "Značka B má u této položky výjimku pro spalování zemního plynu." :
      b === "X" || b === "gas" ? "Prověřte podmínky § 11 odst. 4, především dotčený roční imisní limit v místě. Značka B sama neznamená, že musíte opatření provést." :
        "Ověřte přesnou variantu kódu nebo relevanci zdroje a podmínky § 11 odst. 4 pro dané řízení a místo.";
  return {
    id: "application", label: "Podklady k povolení", state: withoutPermit ? "review" : "permit",
    headline: withoutPermit ? "Dokumenty k prvnímu povolení" : newOrChanged ? "Co si připravit pro řízení" : "Provozní řád a změny povolení",
    text: input.basis === "candidate" ? "Podklady níže vycházejí z vybrané položky. Nejprve ověřte, zda odpovídá Vašemu zdroji." :
      "Rozhoduje přesná varianta zdroje, druh řízení a platné podmínky. Označení A, B a C vycházejí z přílohy č. 2 zákona.",
    items: [
      { label: "Provozní řád (C)", text: operatingRules },
      ...(newOrChanged ? [
        { label: "Odborný posudek", text: expert },
        { label: "Rozptylová studie (A)", text: dispersion },
        { label: "Kompenzační opatření (B)", text: compensation }
      ] : []),
      ...(siting ? [{ label: "Minimální vzdálenost", text: siting }] : [])
    ],
    sources: ["annex2", "lawOperatingRules", ...(newOrChanged ? ["lawExpertReport", "lawDispersion", "lawCompensation"] as const : []),
      ...(siting ? ["lawDistance", "decreeDistance"] as const : [])]
  };
}
