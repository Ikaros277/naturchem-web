import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";

const links = {
  company: { href: "/proc-naturchem", cs: "Proč NATURCHEM: naše zkušenosti a odborné zázemí", en: "Why NATURCHEM: documented experience and expertise", de: "Warum NATURCHEM: belegte Erfahrung und Fachkompetenz" },
  emissions: { href: "/mereni-emisi-dieselagregat", cs: "Měření emisí dieselagregátu", en: "Diesel generator emission measurements", de: "Emissionsmessungen an Dieselaggregaten" }
};

export const noiseAreas = [
  { href: "/mereni-hluku-praha", area: "Praha", cs: "Měření hluku v Praze", en: "Noise measurements in Prague", de: "Lärmmessung in Prag" },
  { href: "/mereni-hluku-havlickuv-brod", area: "Vysočina", cs: "Měření hluku na Vysočině", en: "Noise measurements in the Vysočina Region", de: "Lärmmessung in der Region Vysočina" },
  { href: "/mereni-hluku-ceske-budejovice", area: "České Budějovice", cs: "Měření hluku v Českých Budějovicích", en: "Noise measurements in České Budějovice", de: "Lärmmessung in České Budějovice" }
];

export function ContextualPageLinks({ locale, topic }: { locale: Locale; topic: keyof typeof links | "noise" }) {
  if (topic === "noise") {
    return <nav className="context-links" aria-label={{ cs: "Měření hluku podle místa", en: "Noise measurements by location", de: "Lärmmessung nach Region" }[locale]}>
      {noiseAreas.map(area => <a key={area.href} href={localizeHref(area.href, locale)}>{area[locale]}</a>)}
    </nav>;
  }
  const item = links[topic];
  return <nav className="context-links" aria-label={locale === "cs" ? "Související stránky" : locale === "de" ? "Verwandte Seiten" : "Related pages"}>
    <a href={localizeHref(item.href, locale)}>{item[locale]} <span aria-hidden="true">→</span></a>
  </nav>;
}
