import "@/app/guide.generated.css";
import { preload } from "react-dom";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { notFound } from "next/navigation";
import { DutyGuide } from "./GuideEntry";
import { DutyGuideIntl } from "./DutyGuideIntl";
import { intlStep } from "./intl-step";
import { resolveGuide } from "./period";
import { customerScreen } from "./customer-menu";
import { dateInPrague } from "./prague-date";
import { isLocale } from "@/lib/i18n/locales";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata({
    locale, path: "/nastroje/pruvodce",
    absoluteTitle: {
      cs: "Průvodce povinnostmi pro provoz i stavbu | NATURCHEM",
      en: "Guide to Czech environmental and workplace obligations | NATURCHEM",
      de: "Umwelt- und Arbeitsschutzpflichten in Tschechien | NATURCHEM"
    }[locale],
    description: {
      cs: "Vyberte svou situaci. Zjistíte, jaké povinnosti prověřit, které podklady připravit a kdy potřebujete měření nebo odbornou studii.",
      en: "Check which Czech requirements may apply to your site or project, what documents you need and when to arrange measurements or a study.",
      de: "Prüfen Sie, welche Vorgaben in Tschechien für Ihren Betrieb oder Ihr Vorhaben gelten können und wann Messungen oder Fachgutachten sinnvoll sind."
    }[locale]
  });
}

export default async function GuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  // Scope font hints to the text-first guide. React combines these with
  // streamed resource hints without adding a second link per font.
  for (const subset of ["latin-e1c0a9e157c9", "latin-ext-b6cfb4333aca"]) {
    preload(`/fonts/2026-10-13/naturchem-sans-${subset}.woff2`, {
      as: "font", type: "font/woff2", crossOrigin: "anonymous"
    });
  }
  const initialDate = dateInPrague();
  if (locale === "en" || locale === "de") return <DutyGuideIntl locale={locale} initialDate={initialDate}
    first={intlStep(locale, "", initialDate)} />;
  if (locale !== "cs") notFound();

  const state = resolveGuide("", initialDate);
  const { canPlan, planning, limited, year2027 } = state;
  return <DutyGuide initialDate={initialDate} first={{
    screen: customerScreen(state), canPlan, planning, limited, year2027
  }} />;
}
