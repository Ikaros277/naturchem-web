import { eiaRegistryUrl } from "./eia-authorization";

export type AccreditationDocument = {
  id: string;
  title: string;
  description: string;
  href: string;
  linkLabel?: string;
  group: "akreditace" | "autorizace";
};

export const accreditationDocuments: AccreditationDocument[] = [
  {
    id: "osvedceni-akreditace",
    title: "Osvědčení o akreditaci č. 562/2023 včetně přílohy rozsahu",
    description: "Zkušební laboratoř č. 1599, ČSN EN ISO/IEC 17025:2018. Platnost do 26. 10. 2028.",
    href: "/dokumenty/osvedceni-akreditace-562-2023.pdf",
    group: "akreditace"
  },
  {
    id: "autorizace-eia",
    title: "Autorizace EIA/SEA",
    description: "Rozhodnutí MŽP o prodloužení autorizace č. j. MZP/2026/910/4834. Platnost do 31. 12. 2031.",
    href: eiaRegistryUrl,
    linkLabel: "Ověřit autorizaci v registru CENIA",
    group: "autorizace"
  },
  {
    id: "autorizace-rozptyl",
    title: "Autorizace k rozptylovým studiím",
    description: "Oprávnění k vypracování rozptylových studií.",
    href: "/dokumenty/autorizace-rozptylova-studie.pdf",
    group: "autorizace"
  },
  {
    id: "autorizace-ghg",
    title: "Dokument k emisím skleníkových plynů (GHG)",
    description: "Počítáme emise a uhlíkovou stopu, kontrolujeme vstupní data. Nezávislé akreditované ověření EU ETS neposkytujeme.",
    href: "/dokumenty/autorizace-emise-sklenikovych-plynu.pdf",
    group: "autorizace"
  },
  {
    id: "autorizace-posudek",
    title: "Autorizace k odborným posudkům",
    description: "Oprávnění k vypracování odborných posudků v ochraně ovzduší.",
    href: "/dokumenty/autorizace-odborny-posudek.pdf",
    group: "autorizace"
  }
];
