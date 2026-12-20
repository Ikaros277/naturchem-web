import type { Metadata } from "next";
import { getMessages } from "@/lib/i18n/get-messages";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { getNastroj, type NastrojId } from "@/lib/nastroje/catalog";
import { toolHub, localizedTool } from "@/lib/nastroje/localized";

export const NASTROJE_HUB_LABEL = "Nástroje";

export function resolveLocale(param: string): Locale {
  return isLocale(param) ? param : "cs";
}

export function hubMetadata(locale: Locale): Metadata {
  const ui = toolHub(locale);
  return pageMetadata({ locale, path: "/nastroje", title: ui.metaTitle, description: ui.metaDescription });
}

export function toolMetadata(locale: Locale, id: NastrojId, description: string): Metadata {
  const tool = getNastroj(id);
  if (!tool) throw new Error(`Unknown nastroj: ${id}`);
  return pageMetadata({
    locale,
    path: tool.href,
    title: localizedTool(tool, locale).title,
    description: locale === "cs" ? description : localizedTool(tool, locale).excerpt
  });
}

export async function toolShellProps(locale: Locale, id: NastrojId) {
  const tool = getNastroj(id);
  if (!tool) throw new Error(`Unknown nastroj: ${id}`);
  const messages = await getMessages(locale);
  return {
    locale,
    tool: localizedTool(tool, locale),
    breadcrumbHome: messages.common.breadcrumbHome,
    hubLabel: toolHub(locale).label
  };
}
