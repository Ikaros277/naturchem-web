import type { Locale } from "@/lib/i18n/locales";
import topics from "./topics.json";
import decisions from "./decisions.json";
import hints from "./hints.json";
import help from "./help.json";
import period from "./period.json";

// Presentation only. All dates, routing, selections, source references and
// decision rules stay in the Czech guide. No automatic translation fallback.
const messages: Record<string, string[]> = { ...topics, ...decisions, ...hints, ...help, ...period };
export function guideText(locale: Locale, text: string): string {
  if (!text || locale === "cs") return text;
  const pair = Object.hasOwn(messages, text) ? messages[text] : undefined;
  const translation = pair?.[locale === "en" ? 0 : 1];
  if (!translation?.trim()) throw new Error("Missing guide translation: " + text);
  return translation;
}

type Option = { next: string; label: string; note?: string };
type MenuItem = Option & {
  followUp?: { title: string; returnLabel?: string; items: Option[] };
};

export function localizeGuideMenu<T extends MenuItem>(locale: Locale, items: readonly T[]) {
  const tx = (text: string) => guideText(locale, text);
  const localize = (item: Option) => ({
    ...item, label: tx(item.label), note: item.note && tx(item.note)
  });
  return items.map(item => ({
    ...localize(item),
    followUp: item.followUp && {
      ...item.followUp,
      title: tx(item.followUp.title),
      returnLabel: item.followUp.returnLabel && tx(item.followUp.returnLabel),
      items: item.followUp.items.map(localize)
    }
  }));
}
