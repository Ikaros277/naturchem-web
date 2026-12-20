"use client";

import { useCallback } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { errorsText } from "./text/errors";

export type ToolText = (message: string) => string;

type Messages = Record<string, readonly [string, string]>;

// Keep field identifiers, numerical inputs and calculation results independent of the UI language.
export function useToolText(messages: Messages): ToolText {
  const locale = useLocale();
  return useCallback((message: string) => {
    if (locale === "cs") return message;
    const column = locale === "de" ? 1 : 0;
    const pair = messages[message] ?? errorsText[message];
    if (pair) return pair[column];
    const range = message.match(/^Hladiny zadejte v rozsahu (-?\d+) až (-?\d+) dB\.$/);
    if (range) return `${errorsText["Hladiny zadejte v rozsahu"][column]} ${range[1]} ${errorsText["až"][column]} ${range[2]} dB.`;
    const source = message.match(/^Zdroj „(.*)(“ (?:má neplatnou hladinu nebo referenční vzdálenost|je příliš blízko měřicího místa)\.)$/);
    if (source) return errorsText["Zdroj „"][column] + source[1] + errorsText[source[2]][column];
    return message;
  }, [locale, messages]);
}
