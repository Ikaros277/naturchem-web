import { hasAirRuleReview } from "@/lib/air-regulation-sources";
import type { DutyCard } from "@/lib/air-operator-rules";

export function unlistedSourceDuties(reviewed: boolean, asOf: string, fuel?: string, power?: number, directHeat?: string): DutyCard[] {
  if (!hasAirRuleReview(asOf)) return [{ id: "version", label: "Právní znění", state: "review", headline: "Pravidla čekají na ověření",
    text: "Pro dnešní datum zde nemáme ověřené znění. Před posouzením otevřete aktuální zákon.", sources: ["lawLatest", "decreeLatest"] }];
  const result: DutyCard[] = [{ id: "entry", label: "Zařazení", state: "review", headline: reviewed ? "Obecná pravidla pro ověřený nevyjmenovaný zdroj" : "Zařazení zůstává k ověření",
    text: reviewed ? "Vycházíme z Vašeho ověření, že zdroj nespadá pod přílohu č. 2. Výběr této větve zařazení sám nepotvrzuje." :
      "To, že v katalogu nenajdete název činnosti, neznamená, že zdroj je nevyjmenovaný. Prověřte souběh zařízení, příslušné kapacity a případnou roční emisi podle § 4a.",
    sources: ["annex2", "classification", "lawPermit"] }, {
    id: "shared", label: "Běžný provoz", state: "rule", headline: "Provozní podmínky platí i mimo přílohu č. 2",
    text: "Dodržujte podmínky výrobce i příslušných předpisů. Prověřte použitelné emisní limity, případné technické podmínky, tmavost kouře a kvalitu povolených paliv. Na vyžádání připravte informace o provozu a používaných palivech.",
    sources: ["lawDuties", "lawLimits", "decreeGeneralLimits"]
  }];
  if (fuel === "solidWater" && power !== undefined && power > 0 && power <= 300_000) {
    const items: NonNullable<DutyCard["items"]>[number][] = [];
    if (power >= 10_000) items.push({ label: "Kontrola technického stavu a provozu", text: "U tohoto zdroje se provádí nejméně jednou za tři roky odborně způsobilou osobou. Doklad uchovejte pro obecní úřad obce s rozšířenou působností. § 17 odst. 1 písm. h) upravuje i uznání energetické kontroly kotle v témže roce." });
    if (directHeat !== "yes") items.push({ label: "Minimální požadavky na provoz", text: directHeat === "no" ? "Zkontrolujte požadavky přílohy č. 11 zákona podle § 17 odst. 1 písm. g)." :
      "U zdroje, který není navržen i pro přímé vytápění místa instalace, se ověřují požadavky přílohy č. 11 zákona." });
    items.push({ label: "Paliva", text: "Ověřte vhodné palivo podle výrobce a zákazu vybraných paliv do 300 kW podle § 17 odst. 5. Zkontrolujte také místní pravidla." });
    result.push({ id: "solid", label: "Teplovodní zdroj na pevná paliva", state: "rule", headline: "Doplňující pravidla při malém příkonu",
      text: "Technická kontrola není autorizovaným měřením emisí. Při přesně 300 kW je nutné samostatně posoudit i zařazení do přílohy č. 2.",
      items, sources: ["lawSmallHeating", "lawDuties", "annex2"] });
  } else if (fuel === "solidWater") result.push({ id: "solid", label: "Teplovodní zdroj na pevná paliva", state: "review", headline: "Ověřte příkon a zařazení zdroje",
    text: "Bez zadaného příkonu v příslušném pásmu nelze z této větve potvrdit režim technické kontroly. Pro skupiny kotlů zkontrolujte sčítání.", sources: ["lawSmallHeating", "classification"] });
  return result;
}
