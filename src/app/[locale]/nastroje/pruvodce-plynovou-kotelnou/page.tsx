import "@/app/other.generated.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { boilerRules } from "@/lib/boiler-guide";
import { sourceGuidePath } from "@/lib/stationary-source-guide";
import { BoilerGuide } from "./BoilerGuide";
import styles from "./guide.module.css";

const boilerArticle = "/poradna/plynova-kotelna-03-50-mw-nox-co-mereni-povoleni/";

export const metadata: Metadata = {
  title: "Je můj zdroj vyjmenovaný? | Průvodce plynovou kotelnou",
  description: "Průvodce zařazením samostatného kotle na zemní plyn a emisními limity.",
  robots: { index: false, follow: true }
};

export default async function BoilerGuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "de") redirect(`/${locale}${boilerArticle}`);
  if (locale !== "cs") notFound();

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav aria-label="Drobečková navigace" className={styles.breadcrumbs}>
            <Link href="/poradna/" prefetch={false}>Poradna</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Průvodce plynovou kotelnou</span>
          </nav>
          <p className={styles.preview}>Orientační posouzení</p>
          <h1>Je můj zdroj vyjmenovaný?</h1>
          <p className={styles.heroDescription}>
            Zjistěte předběžné zařazení kotle na zemní plyn a výchozí emisní limity pro Váš případ.
          </p>
        </div>
      </header>

      <div className={styles.layout}>
        <BoilerGuide />
        <aside className={styles.sidebar} aria-label="Podklady a rozsah průvodce">
          <div className={styles.sidebarInner}>
            <h2>Co si připravit</h2>
            <ul>
              <li>Typový štítek nebo technický list kotle</li>
              <li>Datum uvedení do provozu</li>
              <li>Provozní hodiny a případné povolení</li>
            </ul>
            <h3>Rozsah průvodce</h3>
            <p>Jeden samostatný kotel výhradně na zemní plyn do {boilerRules.pilotMaximumWatts / 1_000_000} MW včetně. Další zdroje a zvláštní režimy vyžadují individuální posouzení.</p>
            <Link href={boilerArticle} prefetch={false}>Kdy kotelna potřebuje povolení <span aria-hidden="true">→</span></Link>
            <p><Link href={sourceGuidePath} prefetch={false}>Posoudit jiný typ zdroje <span aria-hidden="true">→</span></Link></p>
            <p className={styles.privacy}>Odpovědi zůstávají v prohlížeči. Průvodce je neposílá ani neukládá.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
