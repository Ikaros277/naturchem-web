import "@/app/other.generated.css";
import { pageMetadata } from "@/lib/i18n/metadata-helpers";
import { notFound } from "next/navigation";
import { DutyGuide, DutyGuideIntl } from "./GuideEntry";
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
  if (locale === "en" || locale === "de") return <DutyGuideIntl locale={locale} initialDate={dateInPrague()} />;
  if (locale !== "cs") notFound();

  const initialDate = dateInPrague();
  const state = resolveGuide("", initialDate);
  const { canPlan, planning, limited, year2027 } = state;
  return <DutyGuide initialDate={initialDate} first={{
    screen: customerScreen(state), canPlan, planning, limited, year2027
  }} />;
}
