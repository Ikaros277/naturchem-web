"use client";

import { useLocale } from "@/lib/i18n/locale-context";
import type { ReactNode } from "react";

type Props = {
  title?: string;
  children: ReactNode;
  note?: string;
};

/** Lay explanation block with a typeset formula line. */
export function NastrojFormula({ title, children, note }: Props) {
  const locale = useLocale();
  const heading = { cs: "Jak to počítáme", en: "How the calculation works", de: "Berechnungsgrundlagen" }[locale];
  return (
    <details className="nastroj-formula nastroj-more">
      <summary className="nastroj-formula-title">{title ?? heading}</summary>
      <div className="nastroj-formula-body">{children}</div>
      {note ? <p className="nastroj-formula-note muted">{note}</p> : null}
    </details>
  );
}
