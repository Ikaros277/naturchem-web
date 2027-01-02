import { localizeGuidance } from "@/lib/i18n/duty-guide/guidance";
import { contactUrl } from "@/lib/contact-url";
import { guideText, localizeGuideMenu } from "@/lib/i18n/duty-guide/menu";
import { sourceGuidePath } from "@/lib/stationary-source-guide";
import { choiceMenu } from "./choices";
import { delivery } from "./customer-outcomes";
import { measurementPlan } from "./measurement-plan";
import { resolveGuide } from "./period";
import { customerGuidance, decisionBasis, resultLabels } from "./customer-guidance";
import { routing, sources, sourceHref, workplaceExtra } from "./results";
import { helpFor } from "./journey";

// Only the view for the current question crosses the server/client boundary.
// The same resolver handles browser navigation, saved links and changes of year.
export function intlStep(locale: "en" | "de", hash: string, date: string) {
  const state = resolveGuide(hash, date);
  const { question, path, result, canPlan, planning, annualResult, year2027 } = state;
  const id = path.at(-1) ?? "start";
  const active = !state.invalid && !state.limited && !state.preparationOnly;
  const tx = (s?: string) => s ? guideText(locale, s) : "";
  const outcome = active && result ? customerGuidance(locale, path, localizeGuidance(locale, result)) : undefined;
  const showContact = Boolean(outcome?.service || outcome?.enquiry);
  const extra = outcome && !state.origin ? workplaceExtra(path, outcome) : undefined;
  return {
    active, path, canPlan, planning, annualResult, year2027, outcome, showContact,
    timing: outcome && delivery(locale, path, outcome),
    plan: outcome && measurementPlan(locale, path, outcome),
    basis: outcome && decisionBasis(path, path.map((key, index) =>
      tx(state.graph[path[index - 1] ?? "start"]?.options.find(o => o.next === key)?.label)), locale),
    sourceGuide: "/" + locale + sourceGuidePath,
    requestService: outcome?.service ? routing[outcome.service][1] : "Jiný požadavek" as const,
    additionalService: extra && routing[extra][1],
    servicePath: outcome?.service && routing[outcome.service][0],
    // Same service key as on the commercial page; never transfer guide answers.
    contactPath: outcome?.service ? contactUrl(routing[outcome.service][1]) : "/kontakt/#poptavkovy-formular",
    combinedPath: extra && outcome?.service ? contactUrl(routing[outcome.service][1], undefined, [routing[extra][1]]) : undefined,
    citations: outcome?.sources.map(key => ({
      key, label: sources[key].label, href: sourceHref(key, canPlan && year2027 && !annualResult)
    })),
    labels: resultLabels(locale, showContact),
    question: active && question ? {
      title: tx(question.title), help: tx(question.help), hint: path.length ? tx(helpFor(path)) : ""
    } : undefined,
    items: active && question ? localizeGuideMenu(locale, choiceMenu(id, question.options)) : []
  };
}
