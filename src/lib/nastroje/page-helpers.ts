import type { Metadata } from "next";
import { getMessages } from "@/lib/i18n/get-messages";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { pageMetadata, withNoindex } from "@/lib/i18n/metadata-helpers";
import { NASTROJE_HUB, getNastroj, type NastrojId } from "@/lib/nastroje/catalog";

export const NASTROJE_HUB_LABEL = "Nástroje";

export function resolveLocale(param: string): Locale {
  return isLocale(param) ? param : "cs";
}

/** Tools are Czech-only for now: non-Czech locales stay reachable but are not indexed. */
function csOnlyMetadata(locale: Locale, metadata: Metadata): Metadata {
  return locale === "cs" ? metadata : withNoindex(metadata);
}

export function hubMetadata(locale: Locale): Metadata {
  return csOnlyMetadata(
    locale,
    pageMetadata({
      locale,
      path: "/nastroje",
      title: NASTROJE_HUB.metaTitle,
      description: NASTROJE_HUB.metaDescription,
      availableLocales: ["cs"]
    })
  );
}

export function toolMetadata(locale: Locale, id: NastrojId, description: string): Metadata {
  const tool = getNastroj(id);
  if (!tool) throw new Error(`Unknown nastroj: ${id}`);
  return csOnlyMetadata(
    locale,
    pageMetadata({
      locale,
      path: tool.href,
      title: tool.title,
      description,
      availableLocales: ["cs"]
    })
  );
}

export async function toolShellProps(locale: Locale, id: NastrojId) {
  const tool = getNastroj(id);
  if (!tool) throw new Error(`Unknown nastroj: ${id}`);
  const messages = await getMessages(locale);
  return {
    locale,
    tool,
    breadcrumbHome: messages.common.breadcrumbHome,
    hubLabel: NASTROJE_HUB_LABEL
  };
}
