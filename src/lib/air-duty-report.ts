import type { DutyAnswers, DutyCard } from "@/lib/air-operator-rules";
import { contactUrl } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";

// Only the public catalogue code belongs in the URL, never individual responses.
export function airEnquiryLink(code: string) {
  const message = "Prosím o konzultaci k povinnostem stacionárního zdroje. Kód k prověření: " + code + ".\nTechnologie a místo provozu: ";
  return localizeHref(contactUrl("Jiný požadavek").replace("#", "&message=" + encodeURIComponent(message) + "#"), "cs");
}

/** Only order existing facts. A missing/permit-dependent rule cannot become a finding. */
export function arrangeAirReport(cards: readonly DutyCard[], stage: DutyAnswers["stage"]) {
  const lead = cards.find(card => card.id === "permitNext") ?? cards.find(card => card.id === "version") ??
    cards.find(card => card.id === "periodic") ?? cards[0];
  const keyIds = [...(lead?.id === "permitNext" ? ["version", "application", "periodic"] : []),
    "limits", "monitor", "specialSpot", ...(stage === "new" || stage === "change" ? ["initial"] : [])];
  const key = keyIds.flatMap(id => cards.filter(card => card.id === id && card !== lead));
  const unresolved = key.filter(card => card.state !== "rule");
  const uncertainSource = cards.find(card => card.id === "classification" && card.state === "review" && card !== lead);
  if (uncertainSource) unresolved.unshift(uncertainSource);
  return {
    lead,
    findings: key.filter(card => card.state === "rule"),
    unresolved,
    other: cards.filter(card => card !== lead && !key.includes(card) && card !== uncertainSource)
  };
}
