export const aboutPageMetadata = {
  title: {
    absolute: "O společnosti NATURCHEM"
  },
  description:
    "Akreditovaná laboratoř pod garancí Ing. Františka Heziny. Tým, historie a odborné zázemí — více než 36 let praxe."
} as const;

export const aboutPageContent = {
  schemaName: "O NATURCHEM",
  breadcrumbs: [
    { name: "Úvod", href: "/" },
    { name: "O NATURCHEM" }
  ],
  hero: {
    eyebrow: "Akreditovaná měřicí a poradenská firma",
    title: "O společnosti NATURCHEM",
    lead:
      "Měříme ve výrobních provozech, zpracováváme studie a připravujeme podklady pro povolení. Zakázky odborně vede Ing. František Hezina."
  },
  trustBandHeading: "Naše odborná oprávnění",
  statsAriaLabel: "Zkušenosti v číslech",
  whoWeAre: {
    title: "Kdo jsme",
    paragraphs: [
      "Jsme akreditovaná měřicí a poradenská firma. Z Havlíčkova Brodu, Českých Budějovic a Prahy zajišťujeme zakázky po celé České republice.",
      "Pracujeme pro průmyslové provozy, investory, projektanty i veřejnou správu. Předem s Vámi dohodneme, co změříme nebo posoudíme a v jaké podobě výsledky předáme.",
      "Když zakázka vyžaduje měření, výpočty i podklady pro úřady, sladíme je v jednom týmu."
    ],
    relatedLinksIntro:
      "Podrobnosti o službách a příklady naší práce:",
    relatedLinks: [
      { label: "Služby", href: "/sluzby" },
      { label: "Provozy a technologie", href: "/provozy-a-technologie" },
      { label: "Reference z praxe", href: "/reference" },
      { label: "FAQ", href: "/faq" }
    ]
  },
  guarantee: {
    title: "Odborná garance",
  },
  guaranteeCredentials:
    "Za odborné vedení zakázek odpovídá Ing. František Hezina — jednatel, soudní znalec a autorizovaná osoba pro měření emisí, odborné posudky, rozptylové studie a oznámení EIA.",
  team: {
    title: "Tým"
  },
  personSchema: {
    jobTitle: "Jednatel, odborná garance zakázek"
  },
  breadcrumbSchema: {
    home: "Úvod"
  }
} as const;
