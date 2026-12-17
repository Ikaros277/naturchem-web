import "@/app/other.generated.css";
import type { Metadata } from "next";
import { ProtocolGuide } from "@/components/nastroje/ProtocolGuide";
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
    "jak-cist-merici-protokol",
    "Výklad pojmů v protokolech o měření hluku, emisí a pracovního prostředí: LAeq, LEX,8h, suchý plyn, referenční O2, nejistota a shoda s limitem."
  );
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  const shell = await toolShellProps(locale, "jak-cist-merici-protokol");

  return (
    <NastrojShell {...shell}>
      <ProtocolGuide />
    </NastrojShell>
  );
}
