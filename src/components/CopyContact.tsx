"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "@/lib/i18n/locale-context";

export function CopyContact({ value, label, billing }: { value: string; label?: string; billing?: boolean }) {
  const t = useTranslations("contactForm");
  const [result, setResult] = useState<"copied" | "failed">();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const action = billing ? t.copyBilling : t.copy + ": " + label;
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setResult("copied");
      timer.current = window.setTimeout(() => setResult(undefined), 2200);
    } catch {
      setResult("failed");
    }
  }
  return <span className="contact-copy">
    <button type="button" className={billing ? "contact-billing" : undefined}
      aria-label={action} title={action} onClick={copy}>
      <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {result === "copied" ? <path d="m4 12 5 5L20 6" /> : <>
          <rect x="8" y="8" width="13" height="13" rx="2" /><path d="M15 5V3H3v12h2" />
        </>}
      </svg>
      {billing && (result === "copied" ? t.copied : action)}
    </button>
    <span role="status" className={result === "failed" ? "contact-copy-failure" : "contact-copy-status"}>
      {result === "failed" ? <>{t.copyFailed}<span>{value}</span></> : result === "copied" ? t.copied : ""}
    </span>
  </span>;
}
