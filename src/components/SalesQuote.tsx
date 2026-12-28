"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/locales";

export const dualModel = "mod-8807-nr-portable-gc-for-nmh-or-specifics";

function subscribe(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  return () => window.removeEventListener("popstate", refresh);
}

function detector() {
  const key = new URLSearchParams(location.search).get("detector");
  return key === "FID" || key === "PID" ? key : "";
}

export function useDetector() {
  return useSyncExternalStore(subscribe, detector, () => "");
}

export function DetectorChoice({ locale }: { locale: Locale }) {
  const selection = useDetector();
  return <div className="pcf-choice">
    <strong>{{ cs: "Provedení do poptávky", en: "Detector for your enquiry", de: "Detektor für Ihre Anfrage" }[locale]}</strong>
    <div>{["", "FID", "PID"].map(key =>
      <a key={key} href={key ? "?detector=" + key : "./"} aria-current={key === selection ? "true" : undefined}>
        {key || { cs: "Nechám si poradit", en: "Help me choose", de: "Beratung gewünscht" }[locale]}
      </a>)}</div>
  </div>;
}

export function withDetector(href: string, value: string) {
  if (!value) return href;
  const url = new URL(href, "https://www.naturchem.cz");
  url.searchParams.set("message", (url.searchParams.get("message") || "8807/NR") + " – " + value);
  return url.pathname + url.search + url.hash;
}

import { PageCtaStrip } from "@/components/PageCtaStrip";
import type { PageCtaStripProps } from "@/lib/cta";

export function VariantQuote({ cta, footer }: { cta: PageCtaStripProps; footer?: boolean }) {
  const value = useDetector();
  const href = withDetector(cta.primaryHref, value);
  return footer ? <PageCtaStrip {...cta} primaryHref={href} className="container" />
    : <a className="button primary" href={href}>{cta.primaryLabel}{value && " – " + value}</a>;
}
