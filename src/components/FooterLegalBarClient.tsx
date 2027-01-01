"use client";

import { useSyncExternalStore } from "react";
import { getPragueYear } from "@/lib/prague-year";
import { CookieSettingsButton } from "@/components/CookieConsentBanner";
import { LocaleLink } from "@/lib/i18n/locale-link";
import { legalPaths } from "@/lib/legal";

type Props = {
  initialYear: string;
  copyright: string;
  legalAria: string;
  privacy: string;
  cookies: string;
};

function subscribeToYearChange(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}

export function FooterLegalBarClient({ initialYear, copyright, legalAria, privacy, cookies }: Props) {
  // Hydrate with the static HTML year, then follow Prague time even across New Year.
  const year = useSyncExternalStore(subscribeToYearChange, getPragueYear, () => initialYear);
  return (
    <div className="footer-bottom">
      <p className="footer-bottom-copy">{copyright.replace("{year}", year)}</p>
      <nav className="footer-legal-nav" aria-label={legalAria}>
        <LocaleLink href={legalPaths.privacy}>{privacy}</LocaleLink>
        <span aria-hidden="true">·</span>
        <LocaleLink href={legalPaths.cookies}>{cookies}</LocaleLink>
        <span aria-hidden="true">·</span>
        <CookieSettingsButton />
      </nav>
    </div>
  );
}
