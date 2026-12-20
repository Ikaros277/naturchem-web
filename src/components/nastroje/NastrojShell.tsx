import type { ReactNode } from "react";
import { PageHeroBand } from "@/components/PageHeroBand";
import { JsonLd } from "@/components/Schema";
import { NastrojDisclaimer } from "@/components/nastroje/NastrojDisclaimer";
import { contactFormHref } from "@/lib/contact-url";
import { getPageHeroTheme } from "@/lib/hero-images";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import { siteUrl } from "@/lib/site";
import type { NastrojCard } from "@/lib/nastroje/catalog";

type Props = {
  locale: Locale;
  tool: NastrojCard;
  breadcrumbHome: string;
  hubLabel: string;
  children: ReactNode;
};

export async function NastrojShell({
  locale,
  tool,
  breadcrumbHome,
  hubLabel,
  children
}: Props) {
  const link = (href: string) => localizeHref(href, locale);
  const calculator = ["utlum-hluku-vzdalenost", "prepocet-o2", "scitani-hladin-hluku"].includes(tool.id);
  const pageUrl = `${siteUrl}${link(tool.href)}/`.replace(/([^:]\/)\/+/g, "$1");
  const hubUrl = `${siteUrl}${link("/nastroje")}/`.replace(/([^:]\/)\/+/g, "$1");

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: breadcrumbHome, item: `${siteUrl}${link("/")}/` },
      { "@type": "ListItem", position: 2, name: hubLabel, item: hubUrl },
      { "@type": "ListItem", position: 3, name: tool.title, item: pageUrl }
    ]
  };

  return (
    <main className={`section premium-page nastroje-page nastroje-page--${tool.accent}`} data-calculator={calculator ? tool.id : undefined}>
      <JsonLd data={breadcrumbData} />
      <PageHeroBand
        locale={locale}
        theme={getPageHeroTheme(tool.serviceHref)}
        breadcrumbs={[
          { name: breadcrumbHome, href: link("/") },
          { name: hubLabel, href: link("/nastroje") },
          { name: tool.title }
        ]}
      >
        <header className="premium-page-hero page-hero--photo">
          {!calculator && <p className="eyebrow">{tool.badge}</p>}
          <h1>{tool.title}</h1>
          <p className="page-lead">{tool.excerpt}</p>
        </header>
      </PageHeroBand>
      <section className="nastroj-tool-section">
        <div className="container page-first-section nastroj-layout">
          {children}
          {tool.id !== "utlum-hluku-vzdalenost" && <NastrojDisclaimer locale={locale} compact />}
          <p className="nastroj-back">
            {tool.id !== "utlum-hluku-vzdalenost" && (
              <a
                href={link(tool.id === "jak-cist-merici-protokol" ? contactFormHref : tool.serviceHref)}
                className="button nastroj-btn nastroj-btn--accent"
              >
                {tool.id === "jak-cist-merici-protokol" ? ({ cs: "Probrat výsledky měření", en: "Discuss your results", de: "Messergebnisse besprechen" })[locale] : tool.serviceLabel}
              </a>
            )}
            <a href={link("/nastroje")} className="button nastroj-btn nastroj-btn--ghost">
              ← {{ cs: "Přehled nástrojů", en: "All tools", de: "Alle Werkzeuge" }[locale]}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
