import { NASTROJ_DISCLAIMER } from "@/lib/nastroje/catalog";
import type { Locale } from "@/lib/i18n/locales";

type Props = {
  className?: string;
  compact?: boolean;
  locale?: Locale;
};

export function NastrojDisclaimer({ className = "", compact = false, locale = "cs" }: Props) {
  return (
    <aside className={["nastroj-disclaimer", compact ? "nastroj-disclaimer--compact" : "", className].filter(Boolean).join(" ")} role="note">
      <p>
        {locale === "en" ? "These results are indicative. For official submissions, refer to the measurement report, the authority’s decision and applicable Czech regulations."
          : locale === "de" ? "Die Ergebnisse dienen der Orientierung. Für Behörden sind der Messbericht, der Bescheid und die geltenden tschechischen Vorschriften maßgeblich."
          : NASTROJ_DISCLAIMER}
      </p>
    </aside>
  );
}
