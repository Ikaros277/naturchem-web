import "@/app/other.generated.css";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { notFound } from "next/navigation";
import { DutyGuide } from "./DutyGuide";

export const metadata = pageMetadata({
  locale: "cs",
  path: "/nastroje/pruvodce",
  absoluteTitle: "Průvodce povinnostmi pro provoz i stavbu | NATURCHEM",
  description: "Vyberte svou situaci. Zjistíte, jaké povinnosti prověřit, které podklady připravit a kdy potřebujete měření nebo odbornou studii.",
  availableLocales: ["cs"]
});

export default async function GuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "cs") notFound();

  return <DutyGuide />;
}
