import "@/app/other.generated.css";
import type { Metadata } from "next";
import { EmissionCalculators } from "@/components/nastroje/EmissionCalculators";
import { NastrojShell } from "@/components/nastroje/NastrojShell";
import { resolveLocale, toolMetadata, toolShellProps } from "@/lib/nastroje/page-helpers";
import "../nastroje.css";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return toolMetadata(
    locale,
    "prepocet-o2",
    "Osm emisních kalkulaček: referenční O₂, ppm na mg/m³, podmínky A/B/C, hmotnostní tok, emisní faktory, VOC, průtok výduchem a energie paliv."
  );
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  const shell = await toolShellProps(locale, "prepocet-o2");

  return (
    <NastrojShell {...shell}>
      <EmissionCalculators />
    </NastrojShell>
  );
}
