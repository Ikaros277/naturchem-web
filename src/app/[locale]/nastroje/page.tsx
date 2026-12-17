import "@/app/other.generated.css";
import type { Metadata } from "next";
import { PageHeroBand } from "@/components/PageHeroBand";
import { NastrojDisclaimer } from "@/components/nastroje/NastrojDisclaimer";
import { NastrojHubMotif, motifForTool } from "@/components/nastroje/NastrojHubMotif";
import { JsonLd } from "@/components/Schema";
import { getPageHeroTheme } from "@/lib/hero-images";
import { localizeHref } from "@/lib/i18n/navigation";
import { getMessages } from "@/lib/i18n/get-messages";
import { NASTROJE, NASTROJE_GUIDES, NASTROJE_HUB } from "@/lib/nastroje/catalog";
import { NASTROJE_HUB_LABEL, hubMetadata, resolveLocale } from "@/lib/nastroje/page-helpers";
import { siteUrl } from "@/lib/site";
import "./nastroje.css";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return hubMetadata(locale);
}

function ToolCard({
  id,
  href,
  accent,
  badge,
  title,
  excerpt
}: {
  id: string;
  href: string;
  accent: string;
  badge: string;
  title: string;
  excerpt: string;
}) {
  const motif = motifForTool(id);
  return (
    <a href={href} className={`nastroj-card nastroj-card--${accent}`} data-accent={accent} data-motif-kind={motif}>
      <span className="nastroj-card-motif" aria-hidden="true">
        <NastrojHubMotif kind={motif} />
      </span>
      <span className="nastroj-card-kicker">{badge}</span>
      <strong className="nastroj-card-title">{title}</strong>
      <span className="nastroj-card-excerpt">{excerpt}</span>
      <span className="nastroj-card-arrow" aria-hidden="true">
        →
      </span>
    </a>
  );
}

export default async function NastrojeHubPage({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  const messages = await getMessages(locale);
  const link = (href: string) => localizeHref(href, locale);
  const hubUrl = `${siteUrl}${link("/nastroje")}/`.replace(/([^:]\/)\/+/g, "$1");

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: messages.common.breadcrumbHome, item: `${siteUrl}${link("/")}/` },
      { "@type": "ListItem", position: 2, name: NASTROJE_HUB_LABEL, item: hubUrl }
    ]
  };

  return (
    <main className="section premium-page nastroje-page nastroje-page--hub">
      <JsonLd data={breadcrumbData} />
      <PageHeroBand
        locale={locale}
        theme={getPageHeroTheme("/nastroje")}
        breadcrumbs={[
          { name: messages.common.breadcrumbHome, href: link("/") },
          { name: NASTROJE_HUB_LABEL }
        ]}
      >
        <header className="premium-page-hero page-hero--photo">
          <p className="eyebrow">Pro ekology a technology</p>
          <h1>{NASTROJE_HUB.title}</h1>
          <p className="page-lead">{NASTROJE_HUB.intro}</p>
        </header>
      </PageHeroBand>

      <section className="nastroj-hub-section" aria-labelledby="nastroje-pruvodci">
        <div className="container page-first-section">
          <NastrojDisclaimer compact />

          <header className="nastroj-hub-header">
            <h2 id="nastroje-pruvodci">Průvodci povinnostmi</h2>
            <p>Situace, podklady a typický další krok.</p>
          </header>
          <ul className="nastroj-hub-grid" role="list">
            {NASTROJE_GUIDES.map((tool) => (
              <li key={tool.id}>
                <ToolCard
                  id={tool.id}
                  href={link(tool.href)}
                  accent={tool.accent}
                  badge={tool.badge}
                  title={tool.title}
                  excerpt={tool.excerpt}
                />
              </li>
            ))}
          </ul>

          <header className="nastroj-hub-header nastroj-hub-header--spaced">
            <h2 id="nastroje-seznam">Kalkulačky a applet</h2>
            <p>Orientační výpočty a čtení protokolu – od emisí po hluk.</p>
          </header>
          <ul className="nastroj-hub-grid" role="list">
            {NASTROJE.map((tool) => (
              <li key={tool.id}>
                <ToolCard
                  id={tool.id}
                  href={link(tool.href)}
                  accent={tool.accent}
                  badge={tool.badge}
                  title={tool.title}
                  excerpt={tool.excerpt}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
