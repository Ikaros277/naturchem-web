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
    title: "Accreditation certificate no. 562/2023 including scope appendix",
    description: "Testing laboratory no. 1599, ČSN EN ISO/IEC 17025:2018. Valid until 26 October 2028.",
    href: "/dokumenty/osvedceni-akreditace-562-2023.pdf",
    group: "akreditace"
  },
  {
    id: "autorizace-eia",
    title: "EIA/SEA authorisation",
    description: "Ministry of the Environment decision ref. MZP/2026/910/4834 extending the authorisation. Valid until 31 December 2031.",
    href: eiaRegistryUrl,
    linkLabel: "Verify authorisation in the CENIA register",
    group: "autorizace"
  },
  {
    id: "autorizace-rozptyl",
    title: "Authorisation for dispersion studies",
    description: "Authorisation to prepare dispersion studies.",
    href: "/dokumenty/autorizace-rozptylova-studie.pdf",
    group: "autorizace"
  },
  {
    id: "autorizace-ghg",
    title: "Greenhouse gas emissions (GHG) document",
    description: "We calculate emissions and carbon footprints and check the underlying data. We do not provide independent accredited EU ETS verification.",
    href: "/dokumenty/autorizace-emise-sklenikovych-plynu.pdf",
    group: "autorizace"
  },
  {
    id: "autorizace-posudek",
    title: "Authorisation for expert reports",
    description: "Authorisation to prepare expert reports in air protection.",
    href: "/dokumenty/autorizace-odborny-posudek.pdf",
    group: "autorizace"
  }
];
