import type { Metadata } from "next";
import "@/app/runtime.generated.css";
import { HomeHeroSection } from "@/components/HomeHeroSection";
import { CountUpStatValue } from "@/components/CountUpStatValue";
import { HomeServiceIndex } from "@/components/HomeServiceIndex";
import { noiseAreas } from "@/components/ContextualPageLinks";
import { JsonLd } from "@/components/Schema";
import { referenceClients } from "@/lib/client-logos";
import styles from "@/components/homepage.module.css";
import { HomePoradnaStrip } from "@/components/HomePoradnaStrip";
import { HomeDemandPaths } from "@/components/HomeDemandPaths";
import { getCompanyStatsContent } from "@/lib/i18n/company-stats-i18n";
import { getHomeHeroPillars } from "@/lib/i18n/content";
import { getMessages } from "@/lib/i18n/get-messages";
import { getHomeTrustBandItems } from "@/lib/i18n/home-content";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import { company, siteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

/** CMS publishing triggers a Vercel deployment, so the homepage stays static between deploys. */
export const revalidate = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const messages = await getMessages(locale);
  return pageMetadata({
    locale,
    path: "/",
    absoluteTitle: messages.home.metaTitle,
    description: messages.home.metaDescription
  });
}

export default async function Home({ params }: Props) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "cs";
  const messages = await getMessages(locale);
  const trustItems = getHomeTrustBandItems(locale);
  const heroPillars = await getHomeHeroPillars(locale);
  const statsContent = getCompanyStatsContent(locale);
  const link = (href: string) => localizeHref(href, locale);
  const homeUrl = `${siteUrl}${link("/")}/`.replace(/([^:]\/)\/+/g, "$1");

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: messages.common.breadcrumbHome, item: homeUrl }
    ]
  };

  return (
    <main className={styles.page}>
      <JsonLd data={breadcrumbData} />
      <HomeHeroSection
        title={messages.home.heroTitle}
        lead={messages.home.heroLead}
        theme={heroPillars[0].theme}
        ariaLabel={messages.homeHero.ariaLabel}
        locale={locale}
        credential={`${trustItems[0]} (${trustItems[1]})`}
      />

      <section
        className={styles.stats}
        aria-label={messages.home.statsAria}
      >
        <div className={`${styles.container} ${styles.statsGrid}`}>
          {statsContent.companyStats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <CountUpStatValue value={stat.value} />
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className={`${styles.container} ${styles.clients}`}>
        <a href={link("/reference#zakaznici")} className={styles.clientsLabel}>
          {messages.home.clientsTitle}
        </a>
        <div className={styles.clientLogos}>
          {referenceClients.slice(0, 5).map((client) => (
            <a key={client.name} href={link("/reference#zakaznici")} aria-label={client.name}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Pre-sized static logos avoid image transformations. */}
              <img src={client.logo} alt={client.name} width={120} height={40} loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
      </div>

      <section
        className={`${styles.section} ${styles.servicesSection}`}
        id="sluzby"
        aria-labelledby="home-offer-heading"
      >
        <div className={styles.container}>
          <h2 className={styles.offerHeading} id="home-offer-heading">{messages.home.offerTitle}</h2>
          <HomeServiceIndex locale={locale} />
          <nav className={styles.moreServices} aria-label={locale === "cs" ? "Další měření" : locale === "de" ? "Weitere Messungen" : "More measurements"}>
            <a href={link("/sluzby/mereni-vibraci")} className={styles.textLink}>{locale === "cs" ? "Měření vibrací na pracovišti" : locale === "de" ? "Vibrationen am Arbeitsplatz" : "Workplace vibration"}</a>
            <a href={link("/sluzby/mereni-osvetleni")} className={styles.textLink}>{locale === "cs" ? "Měření osvětlení" : locale === "de" ? "Beleuchtungsmessung" : "Lighting measurements"}</a>
            <a href={link("/sluzby/mereni-mikroklimatu")} className={styles.textLink}>{locale === "cs" ? "Měření mikroklimatu" : locale === "de" ? "Raumklimamessung" : "Thermal conditions"}</a>
            <a href={link("/sluzby")} className={styles.catalogLink}>
              {locale === "cs" ? "Všechny služby" : locale === "de" ? "Alle Leistungen" : "All services"}
            </a>
          </nav>
          {locale === "cs" ? (
            <aside id="laborator-ceske-budejovice" className={styles.regionalLab} aria-labelledby="home-regional-lab-heading">
              <div>
                <h3 id="home-regional-lab-heading">Měření a studie v celé ČR</h3>
                <p>Na měření přijedeme přímo k Vám. Do <a href={link("/kontakt#poptavkovy-formular")}>jedné poptávky</a> můžete zahrnout více pracovišť, třeba výrobu v Plzni, sklad v Jihlavě a kanceláře v Praze.</p>
                <nav aria-label="Měření hluku podle místa" className={styles.noiseAreas}>
                  <strong>Měření hluku</strong>
                  {noiseAreas.map(({ href, area }) => <a key={href} href={link(href)}>{area}</a>)}
                </nav>
                <div className={styles.labServices}>
                  <a href={link("/jihocesky-kraj")} className={styles.textLink}>Služby v Jihočeském kraji</a>
                </div>
              </div>
              <a className={styles.labLocation} href={link("/kontakt")}>
                <svg aria-hidden="true" viewBox="0 0 256 154" fill="none" strokeLinejoin="round">
                  <use href="/graphics/cesko-pracoviste-20261227.svg#offices" />
                  <g stroke="#fff" strokeWidth="2" fill="#12604f">
                    <g data-motif="pin">
                      <path d="M93 118Q81 104 81 98a12 12 0 0 1 24 0q0 6-12 20Z" fill="#133f52" />
                      <circle cx="93" cy="98" r="4" fill="#ffc65d" stroke="none" />
                    </g>
                  </g>
                </svg>
                <span><strong>Naše pracoviště</strong>
                  <span className={styles.officeCities}>Praha 5 a Havlíčkův Brod</span>
                  <span className={styles.officeLab}>Laboratoř: {`${company.labAddress.street}, ${company.labAddress.city}`}</span>
                  <span className={styles.mapLabel}>Mapa a kontakty</span>
                </span>
              </a>
            </aside>
          ) : (
            <a className={styles.textLink} href={link(locale === "de" ? "/jihocesky-kraj#projekt-tschechien" : "/jihocesky-kraj")}>
              {locale === "de" ? "Projekte in Südböhmen für Unternehmen aus Oberösterreich und Bayern" : "Measurements and studies in South Bohemia"}
            </a>
          )}
        </div>
      </section>

      <HomeDemandPaths locale={locale} />
      <HomePoradnaStrip locale={locale} />
    </main>
  );
}
