import type { AirCase, DutyAnswers, DutyCard } from "@/lib/air-operator-rules";
import { airRegulationVersion, hasAirRuleReview, normalizeAirDate } from "@/lib/air-regulation-sources";

export function resolvedPermitStatus(a: DutyAnswers) {
  if (a.permit) return a.permit;
  if (a.permitPresence === "no") return "missing";
  if (a.permitPresence === "unknown") return "unconfirmed";
}

export function permitContext(a: DutyAnswers) {
  switch (resolvedPermitStatus(a)) {
    case "standard":
    case "specific":
    case "integrated":
      return "reviewed";
    case "unknown":
      return "unread";
    case "missing":
      return "absent";
    default:
      return "unconfirmed";
  }
}

export function canUseSourceScope(source: AirCase, a: DutyAnswers) {
  const permit = permitContext(a);
  // A code entered on its own does not establish the technology, the thresholds
  // or the existence of a valid decision.
  return source.basis !== "permit" || permit === "reviewed";
}

export function isProjectCase(source: AirCase, a: DutyAnswers) {
  return a.stage === "new" && permitContext(a) === "absent" && canUseSourceScope(source, a);
}

export function needsAirTargetDate(source: AirCase, a: DutyAnswers) {
  const permit = permitContext(a);
  return isProjectCase(source, a) || canUseSourceScope(source, a) &&
    (a.stage === "new" || a.stage === "change") && (permit === "reviewed" || permit === "unread");
}

export function airTargetInReview(a: DutyAnswers) {
  const date = normalizeAirDate(a.targetDate);
  return !!date && hasAirRuleReview(date);
}

export function showProjectRules(source: AirCase, a: DutyAnswers) {
  return isProjectCase(source, a) && airTargetInReview(a);
}

export function formatAirDate(date: string) {
  const [year, month, day] = date.split("-");
  return Number(day) + ". " + Number(month) + ". " + year;
}

export function firstPermitAction(source: AirCase, a: DutyAnswers): DutyCard | undefined {
  const permit = permitContext(a);
  if (permit === "reviewed" || permit === "unread") return;
  const checkedScope = canUseSourceScope(source, a);
  if (permit === "absent") return {
    id: "permitNext",
    label: "Další krok · Bez povolení",
    state: "review",
    headline: !checkedScope ? "Nejdříve prověřte zařazení zdroje" :
      a.stage === "new" ? "Připravte žádost o povolení provozu" : "Povolení provozu řešte s krajským úřadem",
    text: (!checkedScope ? "Zadaný kód je předběžný. " :
      a.stage === "new" ? "Podle zadaných údajů zdroj předběžně odpovídá příloze č. 2. " : "") +
      (a.stage === "new" ? "Pokud je zdroj vyjmenovaný, potřebujete povolení před jeho spuštěním. Zařazení a podmínky řeší krajský úřad." :
        "Pokud je zdroj vyjmenovaný, provoz vyžaduje povolení. S krajským úřadem projednejte zařazení a další postup."),
    items: [
      { label: "Podklady", text: "Připravte popis činnosti, projektovanou kapacitu nebo příkon, výduchy a informace o souvisejících technologiích." },
      ...(isProjectCase(source, a) && !showProjectRules(source, a) ? [{ label: "Datum plánovaného spuštění",
        text: "Úplný přehled zpracovaných pravidel máme pro období od " + formatAirDate(airRegulationVersion.checkedOn) +
          " do " + formatAirDate(airRegulationVersion.reviewThrough) +
          ". Pro jiné nebo neznámé datum nejprve prověřte, které znění předpisů se použije." }] : [])
    ],
    sources: ["annex2", "lawClassificationDecision", "lawPermit", "lawListedPermit",
      ...(isProjectCase(source, a) && !showProjectRules(source, a) ? ["decreeLatest" as const] : [])]
  };
  return {
    id: "permitNext",
    label: "Další krok · Stav povolení neznámý",
    state: "review",
    headline: "Zjistěte, zda je zdroj povolený",
    text: "Ověřte, zda je pro tento zdroj vydané platné povolení provozu nebo integrované povolení. Pokud žádný doklad nemáte, projednejte zařazení a další postup s krajským úřadem.",
    sources: ["lawClassificationDecision", "lawPermit", "lawListedPermit"]
  };
}
