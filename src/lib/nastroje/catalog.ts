export type NastrojId = "prepocet-o2" | "scitani-hladin-hluku" | "jak-cist-merici-protokol" | "utlum-hluku-vzdalenost";

export type NastrojCard = {
  id: NastrojId;
  href: `/nastroje/${NastrojId}`;
  title: string;
  excerpt: string;
  badge: string;
  accent: "measurement" | "studies" | "docs";
  icon: "emise" | "hluk" | "posudek" | "hlukova-studie" | "pracovni-prostredi";
  serviceHref: string;
  serviceLabel: string;
};

export type NastrojGuideCard = {
  id: string;
  href: string;
  title: string;
  excerpt: string;
  badge: string;
  accent: "measurement" | "studies" | "docs";
  icon: "emise" | "hluk" | "posudek" | "hlukova-studie" | "pracovni-prostredi";
};

export const NASTROJE_HUB = {
  title: "Odborné nástroje",
  intro:
    "Průvodci povinnostmi, orientační kalkulačky a applet pro ekology, technology a projektanty.",
  metaTitle: "Odborné nástroje pro ekology a technology",
  metaDescription:
    "Průvodce povinnostmi, přepočet emisí na referenční O₂, sčítání hladin hluku, útlum se vzdáleností a bariérou a čtení měřicího protokolu."
} as const;

/** Existing duty guides already live on production. */
export const NASTROJE_GUIDES: NastrojGuideCard[] = [
  {
    id: "pruvodce",
    href: "/nastroje/pruvodce",
    title: "Průvodce povinnostmi",
    excerpt: "Vyberte situaci a zjistěte, které podklady a měření obvykle připadají v úvahu.",
    badge: "Průvodce",
    accent: "docs",
    icon: "posudek"
  },
  {
    id: "pruvodce-stacionarnim-zdrojem",
    href: "/nastroje/pruvodce-stacionarnim-zdrojem",
    title: "Průvodce stacionárním zdrojem",
    excerpt: "Zařazení zdroje, povinnosti a podklady podle přílohy zákona o ochraně ovzduší.",
    badge: "Ovzduší",
    accent: "measurement",
    icon: "emise"
  },
  {
    id: "pruvodce-plynovou-kotelnou",
    href: "/nastroje/pruvodce-plynovou-kotelnou",
    title: "Průvodce plynovou kotelnou",
    excerpt: "Rychlá orientace u plynové kotelny: výkon, měření a typické podklady.",
    badge: "Kotelna",
    accent: "measurement",
    icon: "emise"
  }
];

export const NASTROJE: NastrojCard[] = [
  {
    id: "prepocet-o2",
    href: "/nastroje/prepocet-o2",
    title: "Přepočet koncentrace na referenční O₂",
    excerpt: "Suchý plyn, převod ppm na mg/m³, volitelný hmotnostní tok a roční emise.",
    badge: "Emise",
    accent: "measurement",
    icon: "emise",
    serviceHref: "/sluzby/mereni-emisi",
    serviceLabel: "Měření emisí"
  },
  {
    id: "scitani-hladin-hluku",
    href: "/nastroje/scitani-hladin-hluku",
    title: "Sčítání, odečet a průměr hladin hluku",
    excerpt: "Součet zdrojů, odečet pozadí a průměr hladin v dB, i s dobou trvání a přepočtem na 8 h.",
    badge: "Hluk",
    accent: "studies",
    icon: "hluk",
    serviceHref: "/sluzby/hlukove-studie",
    serviceLabel: "Hlukové studie"
  },
  {
    id: "jak-cist-merici-protokol",
    href: "/nastroje/jak-cist-merici-protokol",
    title: "Jak číst měřicí protokol",
    excerpt: "Zkratky LAeq, LCpeak, LA10/50/90, LEX,8h, suchý plyn, nejistota a kde hledat shodu.",
    badge: "Průvodce",
    accent: "docs",
    icon: "posudek",
    serviceHref: "/sluzby/pracovni-prostredi",
    serviceLabel: "Pracovní prostředí"
  },
  {
    id: "utlum-hluku-vzdalenost",
    href: "/nastroje/utlum-hluku-vzdalenost",
    title: "Útlum hluku: vzdálenost a bariéra",
    excerpt: "Více zdrojů, měřicí místo a volitelná bariéra v plánu.",
    badge: "Applet",
    accent: "studies",
    icon: "hlukova-studie",
    serviceHref: "/sluzby/mereni-hluku",
    serviceLabel: "Měření hluku"
  }
];

export function getNastroj(id: NastrojId): NastrojCard | undefined {
  return NASTROJE.find((item) => item.id === id);
}

/**
 * Czech-only tool URLs for sitemap.
 * Hub + calculators/applets. Duty guide is added separately (higher priority).
 * Nested duty guides (kotelna / stacionární zdroj) stay reachable but not indexed.
 */
export function sitemapNastrojePaths(): string[] {
  return ["/nastroje", ...NASTROJE.map((t) => t.href)];
}

export const NASTROJ_DISCLAIMER =
  "Výsledek je orientační pomůcka pro rychlou představu. U úřadu vycházejte z protokolu, rozhodnutí a platných předpisů.";
