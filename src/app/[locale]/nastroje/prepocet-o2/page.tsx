import "@/app/other.generated.css";
import type { Metadata } from "next";
import { O2Calculator } from "@/components/nastroje/O2Calculator";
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
    "Přepočet koncentrace ve spalinách na referenční obsah kyslíku (suchý plyn), převod ppm na mg/m³, hmotnostní tok a roční emise. Orientační kalkulačka od NATURCHEM."
  );
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  const shell = await toolShellProps(locale, "prepocet-o2");

  return (
    <NastrojShell {...shell}>
      <O2Calculator />
    </NastrojShell>
  );
}
