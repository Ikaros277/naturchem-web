import "@/app/other.generated.css";
import type { Metadata } from "next";
import { NoiseAttenuationApplet } from "@/components/nastroje/NoiseAttenuationApplet";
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
    "utlum-hluku-vzdalenost",
    "Interaktivní půdorys: útlum hluku se vzdáleností od více zdrojů a zjednodušená bariéra. Orientační nástroj od NATURCHEM, ne model podle ISO 9613-2."
  );
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  const shell = await toolShellProps(locale, "utlum-hluku-vzdalenost");

  return (
    <NastrojShell {...shell}>
      <NoiseAttenuationApplet />
    </NastrojShell>
  );
}
