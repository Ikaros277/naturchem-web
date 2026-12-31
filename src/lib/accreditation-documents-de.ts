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
    title: "Akkreditierungsurkunde Nr. 562/2023 einschließlich Anwendungsbereichsanhang",
    description: "Testing laboratory no. 1599, ČSN EN ISO/IEC 17025:2018. Valid until 26 October 2028.",
    href: "/dokumenty/osvedceni-akreditace-562-2023.pdf",
    group: "akreditace"
  },
  {
    id: "autorizace-eia",
    title: "EIA/SEA-Zulassung (UVP/SUP)",
    description: "Verlängerungsbescheid des Umweltministeriums, Az. MZP/2026/910/4834. Gültig bis 31. Dezember 2031.",
    href: eiaRegistryUrl,
    linkLabel: "Zulassung im CENIA-Register prüfen",
    group: "autorizace"
  },
  {
    id: "autorizace-rozptyl",
    title: "Genehmigung für Ausbreitungsstudien",
    description: "Berechtigung zur Erstellung von Ausbreitungsstudien.",
    href: "/dokumenty/autorizace-rozptylova-studie.pdf",
    group: "autorizace"
  },
  {
    id: "autorizace-ghg",
    title: "Dokument zu Treibhausgasemissionen (THG)",
    description: "Wir berechnen Emissionen und den CO₂-Fußabdruck und prüfen die Daten. Eine unabhängige akkreditierte Verifizierung im EU-Emissionshandel bieten wir nicht an.",
    href: "/dokumenty/autorizace-emise-sklenikovych-plynu.pdf",
    group: "autorizace"
  },
  {
    id: "autorizace-posudek",
    title: "Genehmigung für Gutachten",
    description: "Befugnis zur Erstellung von Gutachten im Luftschutz.",
    href: "/dokumenty/autorizace-odborny-posudek.pdf",
    group: "autorizace"
  }
];
