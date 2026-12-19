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
    "Zorientujte se v povinnostech provozovatele, přepočítejte výsledky měření nebo porovnejte vliv zdrojů hluku.",
  metaTitle: "Odborné nástroje pro ekology a technology",
  metaDescription:
    "Průvodce povinnostmi, emisní kalkulačky, sčítání hladin hluku, útlum se vzdáleností a bariérami a čtení měřicího protokolu."
} as const;

/** Existing duty guides already live on production. */
export const NASTROJE_GUIDES: NastrojGuideCard[] = [
  {
    id: "pruvodce",
    href: "/nastroje/pruvodce",
    title: "Průvodce povinnostmi",
    excerpt: "Popište svou situaci. Doporučíme Vám další postup, měření nebo studii.",
    badge: "Průvodce",
    accent: "docs",
    icon: "posudek"
  },
  {
    id: "pruvodce-stacionarnim-zdrojem",
    href: "/nastroje/pruvodce-stacionarnim-zdrojem",
    title: "Průvodce stacionárním zdrojem",
    excerpt: "Ověřte zařazení zdroje a zjistěte, jaké údaje hledat v povolení.",
    badge: "Ovzduší",
    accent: "measurement",
    icon: "emise"
  },
  {
    id: "pruvodce-plynovou-kotelnou",
    href: "/nastroje/pruvodce-plynovou-kotelnou",
    title: "Průvodce plynovou kotelnou",
    excerpt: "Podle příkonu a provozu kotlů zjistíte, jak se posuzují emise.",
    badge: "Kotelna",
    accent: "measurement",
    icon: "emise"
  }
];

export const NASTROJE: NastrojCard[] = [
  {
    id: "prepocet-o2",
    href: "/nastroje/prepocet-o2",
    title: "Emisní kalkulačky",
    excerpt: "Přepočty O₂, ppm a podmínek A/B/C, průtok, roční emise, bilance VOC a energie paliv.",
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
    badge: "Protokol",
    excerpt: "Najděte správnou hodnotu v protokolu o hluku, emisích nebo pracovním prostředí.",
    accent: "docs",
    icon: "posudek",
    serviceHref: "/sluzby/pracovni-prostredi",
    serviceLabel: "Pracovní prostředí"
  },
  {
    id: "utlum-hluku-vzdalenost",
    href: "/nastroje/utlum-hluku-vzdalenost",
    title: "Útlum hluku: vzdálenost a bariéry",
    excerpt: "Porovnejte více zdrojů a bariér v plánu po metrech. Zvolte materiál nebo vlastní Rw.",
    badge: "Model hluku",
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
  "Výsledky slouží k orientaci. Pro jednání s úřadem vycházejte z protokolu, rozhodnutí a platných předpisů.";
