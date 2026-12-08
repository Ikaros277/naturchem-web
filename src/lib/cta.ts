/** Globální a kontextové texty výzev k akci na webu NATURCHEM. */

import { contactCategoryUrl, contactFormHref, contactUrl } from "@/lib/contact-url";

export const globalCta = "Nezávazně poptat";

export const heroCtaMeasurement = "Poptat měření";

export const heroCtaStudy = "Poptat studii / posudek";

export const contactSubmitCta = "Odeslat poptávku";

export type PageCtaStripProps = {
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
};

export const pageCtaPresets = {
  contact: {
    text: "Napište, které měření nebo dokument potřebujete a čeho se zakázka týká.",
    primaryLabel: "Kontaktovat NATURCHEM",
    primaryHref: contactFormHref
  },
  uncertain: {
    text: "Když vybíráte mezi měřením, studií a posudkem, pošlete nám znění požadavku úřadu nebo popište, co chcete ověřit.",
    primaryLabel: "Poslat podklady k posouzení",
    primaryHref: contactUrl("Nejsem si jistý")
  },
  servicesIndex: {
    text: "Napište nám, co řešíte. Pokud máte požadavek úřadu, přiložte ho; pomůže upřesnit rozsah měření nebo studie.",
    primaryLabel: globalCta,
    primaryHref: contactFormHref
  },
  accreditation: {
    text: "Pro ověření našeho oprávnění k Vaší zakázce uveďte zdroj, provoz a látky nebo faktory, které potřebujete měřit.",
    primaryLabel: "Kontaktovat NATURCHEM",
    primaryHref: contactFormHref,
    secondaryLabel: "Přehled služeb",
    secondaryHref: "/sluzby"
  },
  cooperation: {
    text: "Pošlete stručné zadání projektu. Domluvíme, která měření nebo studie potřebujete a jaké podklady už máte.",
    primaryLabel: "Kontaktovat NATURCHEM",
    primaryHref: contactFormHref,
    secondaryLabel: "Přehled služeb",
    secondaryHref: "/sluzby"
  },
  training: {
    text: "Obsah školení přizpůsobíme typu provozu, rozsahu chemických látek a skupině zaměstnanců.",
    primaryLabel: "Poptat školení",
    primaryHref: contactUrl("Školení chemického zákona / chemické legislativy")
  },
  measurement: {
    text: "Uveďte, kterou technologii máme měřit a k čemu bude protokol sloužit. Přiložte rozhodnutí nebo výzvu úřadu, pokud je máte.",
    primaryLabel: "Poptat měření",
    primaryHref: contactUrl("Měření emisí"),
    secondaryLabel: "Akreditace a oprávnění",
    secondaryHref: "/akreditace-autorizace-dokumenty"
  },
  reference: {
    text: "Pokud některá realizace odpovídá Vašemu zadání, odkažte na ni v poptávce. Připojte místo a popis Vašeho provozu.",
    primaryLabel: "Poslat podklady k posouzení",
    primaryHref: contactUrl("Nejsem si jistý")
  },
  sectorIndex: {
    text: "Uveďte, co ve Vašem provozu vyrábíte a jaký výstup potřebujete. U nové investice pomůže i situace areálu.",
    primaryLabel: "Poslat podklady k posouzení",
    primaryHref: contactUrl("Nejsem si jistý")
  },
  sectorDetail: {
    text: "Popište technologii a důvod poptávky. Řešíte-li změnu stávajícího provozu, přiložte související povolení nebo výzvu.",
    primaryLabel: "Poslat podklady k posouzení",
    primaryHref: contactUrl("Nejsem si jistý"),
    secondaryLabel: "Přehled provozů",
    secondaryHref: "/provozy-a-technologie"
  },
  typicalOrders: {
    text: "Poznáváte mezi příklady svoji situaci? Napište, který provoz nebo pracoviště řešíte a zda je potřeba stihnout termín úřadu.",
    primaryLabel: globalCta,
    primaryHref: contactFormHref
  },
  poradna: {
    text: "K dotazu na konkrétní provoz přiložte podklad, ze kterého vycházíte. Třeba protokol, povolení nebo požadavek úřadu.",
    primaryLabel: "Kontaktovat NATURCHEM",
    primaryHref: contactFormHref
  },
  equipment: {
    text: "Pro měření ve Vašem provozu uveďte látku nebo faktor, který potřebujete ověřit, a místo měření.",
    primaryLabel: "Poptat měření",
    primaryHref: contactUrl("Nejsem si jistý"),
    secondaryLabel: "Akreditace a rozsah laboratoře",
    secondaryHref: "/akreditace-autorizace-dokumenty"
  },
  sales: {
    text: "Napište typ přístroje nebo parametry měření, pro které ho vybíráte. Podle zadání připravíme nabídku přístroje a příslušenství.",
    primaryLabel: "Poptat přístroj",
    primaryHref: contactCategoryUrl("pristroj"),
    secondaryLabel: "Laboratorní služby — měření emisí",
    secondaryHref: "/sluzby/mereni-emisi"
  }
} as const satisfies Record<string, PageCtaStripProps>;
