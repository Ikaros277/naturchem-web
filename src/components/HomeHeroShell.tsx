import type { ReactNode } from "react";
import { HomeSituationPaths } from "@/components/HomeDemandPaths";
import { getAuthenticPhoto } from "@/lib/authentic-photos";
import type { HeroTheme } from "@/lib/hero-images";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import styles from "./homepage.module.css";

/** Stable server-rendered hero: native links need no per-link hydration or prefetch. */
export function HomeHeroShell({ initialPhoto, children, theme, ariaLabel, locale, credential }: {
  initialPhoto: ReactNode;
  children: ReactNode;
  theme: HeroTheme;
  ariaLabel: string;
  locale: Locale;
  credential: string;
}) {
  const photo = getAuthenticPhoto(theme);
  return (
    <section className={styles.hero} aria-label={ariaLabel}>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <a className={styles.credential} href={localizeHref("/akreditace-autorizace-dokumenty", locale)}>
            <span aria-hidden="true">✓</span><span>{credential}</span>
          </a>
          {children}
        </div>
        <HomeSituationPaths locale={locale} />
        <figure className={styles.heroMedia}>
          {initialPhoto}
          {photo ? <figcaption className={styles.photoCaption}>{photo.caption[locale]}</figcaption> : null}
        </figure>
      </div>
    </section>
  );
}
