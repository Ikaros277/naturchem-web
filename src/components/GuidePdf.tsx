"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/locales";

export type GuideDocument = {
  locale: Locale;
  period: string;
  title: string;
  answer: string;
  lead?: string;
  ruleLabel?: string;
  rule: string;
  dutiesTitle?: string;
  duties?: [string, string][];
  choices: string[];
  sections: [string, string][];
  links: { label: string; href: string }[];
};

const labels = {
  cs: ["Stáhnout výsledek v PDF", "Připravuji PDF…", "PDF se nepodařilo vytvořit. Zkuste to znovu nebo použijte tisk."],
  en: ["Download results as PDF", "Preparing PDF…", "Could not create the PDF. Try again or print this page."],
  de: ["Ergebnis als PDF herunterladen", "PDF wird erstellt…", "PDF konnte nicht erstellt werden. Versuchen Sie es erneut oder drucken Sie diese Seite."]
};

export function GuidePdf({ report }: { report: GuideDocument }) {
  const [status, setStatus] = useState<"idle" | "busy" | "failed">("idle");
  const [label, busy, error] = labels[report.locale];
  async function save() {
    setStatus("busy");
    try {
      const { createGuidePdf } = await import("@/lib/guide-pdf");
      await createGuidePdf(report).download("NATURCHEM-" + report.locale + "-" + new Date().toISOString().slice(0, 10) + ".pdf");
      setStatus("idle");
    } catch {
      setStatus("failed");
    }
  }
  return <div data-guide-download="">
    <button type="button" onClick={save} disabled={status === "busy"}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>
      {status === "busy" ? busy : label}
    </button>
    {status === "failed" && <p role="alert">{error}</p>}
  </div>;
}
