import "@/app/other.generated.css";
import type { Metadata } from "next";
import { DbLevelsCalculator } from "@/components/nastroje/DbLevelsCalculator";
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
    "scitani-hladin-hluku",
    "Energetické sčítání hladin hluku v dB, odečet pozadí, průměr s dobou trvání a přepočet na LEX,8h. Orientační kalkulačka od NATURCHEM."
  );
}

export default async function Page({ params }: Props) {
  const locale = resolveLocale((await params).locale);
  const shell = await toolShellProps(locale, "scitani-hladin-hluku");

  return (
    <NastrojShell {...shell}>
      <DbLevelsCalculator />
    </NastrojShell>
  );
}
