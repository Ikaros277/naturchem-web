import "@/app/other.generated.css";
import type { Metadata } from "next";
import { PageHeroBand } from "@/components/PageHeroBand";

import { NastrojHubMotif, motifForTool } from "@/components/nastroje/NastrojHubMotif";
import { JsonLd } from "@/components/Schema";
import { getPageHeroTheme } from "@/lib/hero-images";
import { localizeHref } from "@/lib/i18n/navigation";
import { getMessages } from "@/lib/i18n/get-messages";
import { toolHub } from "@/lib/nastroje/localized";
import { hubMetadata, resolveLocale } from "@/lib/nastroje/page-helpers";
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
  const ui = toolHub(locale);
  const messages = await getMessages(locale);
  const link = (href: string) => localizeHref(href, locale);
  const hubUrl = `${siteUrl}${link("/nastroje")}/`.replace(/([^:]\/)\/+/g, "$1");

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: messages.common.breadcrumbHome, item: `${siteUrl}${link("/")}/` },
      { "@type": "ListItem", position: 2, name: ui.label, item: hubUrl }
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
          { name: ui.label }
        ]}
      >
        <header className="premium-page-hero page-hero--photo">
          <p className="eyebrow">{ui.audience}</p>
          <h1>{ui.title}</h1>
          <p className="page-lead">{ui.intro}</p>
        </header>
      </PageHeroBand>

      <section className="nastroj-hub-section" aria-labelledby="nastroje-pruvodci">
        <div className="container page-first-section">


          <header className="nastroj-hub-header">
            <h2 id="nastroje-pruvodci">{ui.guides}</h2>
            <p>{ui.guideHint}</p>
          </header>
          <ul className="nastroj-hub-grid nastroj-hub-grid--guides" role="list">
            {ui.guideCards.map((tool) => (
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
            <h2 id="nastroje-seznam">{ui.tools}</h2>
            <p>{ui.toolHint}</p>
          </header>
          <ul className="nastroj-hub-grid" role="list">
            {ui.toolCards.map((tool) => (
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
