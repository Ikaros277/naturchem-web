import { preload } from "react-dom";
import { contactFormHref } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import { dutyGuidePath } from "@/lib/duty-guide-path";

import { HomeHeroShell } from "@/components/HomeHeroShell";
import { HomeLcpPhoto } from "@/components/HomeLcpPhoto";
import { getHeroLcpSources, type HeroTheme } from "@/lib/hero-images";
import type { Locale } from "@/lib/i18n/locales";
import styles from "./homepage.module.css";

type Props = {
  title: string;
  lead: string;
  theme: HeroTheme;
  ariaLabel: string;
  locale: Locale;
  credential: string;
};

/** Server komponenta — H1, lead a LCP fotka v prvním HTML bez čekání na JS. */
export function HomeHeroSection({ title, lead, theme, ariaLabel, locale, credential }: Props) {
  const [guide, subtitle, enquiry, browse] = {
    cs: ["Zjistit své povinnosti", "Interaktivní průvodce", "Nezávazně poptat", "Vybrat službu"],
    en: ["Check my obligations", "Interactive guide", "Request a quote", "View services"],
    de: ["Pflichten prüfen", "Interaktiver Leitfaden", "Angebot anfragen", "Leistungen"]
  }[locale];
  const { src, avifSrc, mobileAvifSrc } = getHeroLcpSources(theme);
  if (avifSrc && mobileAvifSrc) {
    preload(mobileAvifSrc, {
      as: "image",
      type: "image/avif",
      fetchPriority: "high",
      media: "(max-width: 767px)"
    });
    preload(avifSrc, {
      as: "image",
      type: "image/avif",
      fetchPriority: "high",
      media: "(min-width: 768px)"
    });
  } else {
    preload(src, { as: "image", fetchPriority: "high" });
  }

  return (
    <HomeHeroShell
      theme={theme}
      locale={locale}
      credential={credential}
      ariaLabel={ariaLabel}
      initialPhoto={<HomeLcpPhoto theme={theme} />}
    >
      <h1>{title}</h1>
      <p className={styles.heroLead}>{lead}</p>
      <div className={styles.heroActions}>
        <a className={styles.guideLink} href={localizeHref(dutyGuidePath, locale)}>
          <span className={styles.guideLabel}>
            {guide}
            <small>{subtitle}</small>
          </span>
          <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M2 10h15m-6-6 6 6-6 6" />
          </svg>
        </a>
        <a className={styles.directInquiry} href={localizeHref(contactFormHref, locale)}>{enquiry}</a>
        <a className={styles.serviceJump} href="#sluzby">{browse}<span aria-hidden="true">↓</span></a>
      </div>
    </HomeHeroShell>
  );
}
