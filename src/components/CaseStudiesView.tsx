"use client";

import { LocaleLink } from "@/lib/i18n/locale-link";
import { useTranslations } from "@/lib/i18n/locale-context";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import { contactFormHref, contactUrl } from "@/lib/contact-url";
import { caseMeasurement } from "@/lib/case-measurement";
import styles from "./case-content.module.css";

const trainingCopy = {
  cs: {
    title: "Jak zaměřit školení pro Váš provoz",
    intro: "Při přípravě školení vycházíme z toho, kdo s chemickými látkami pracuje a při jakých činnostech. Pro první domluvu nám stačí tři informace.",
    questions: ["Kdo se zúčastní školení?", "S jakými látkami nebo směsmi pracujete?", "Které situace chcete se zaměstnanci probrat?"],
    service: "Obsah školení chemické legislativy",
    inquiry: "Poptat školení",
  },
  en: {
    title: "Planning chemical safety training",
    intro: "To discuss the scope of training, tell us about the people using chemicals and their work.",
    questions: ["Who will attend?", "Which substances or mixtures do you use?", "Which situations should the training cover?"],
    service: "Chemical legislation training", inquiry: "Request training",
  },
  de: {
    title: "Ihre Schulung zum Chemikalienrecht",
    intro: "Zur Vorbereitung der Schulung benötigen wir drei Angaben zu Ihrem Betrieb.",
    questions: ["Wer nimmt teil?", "Mit welchen Stoffen oder Gemischen arbeiten Sie?", "Welche Situationen sollen behandelt werden?"],
    service: "Schulungsinhalte", inquiry: "Schulung anfragen",
  },
};
import { SemanticCard } from "@/components/SemanticCard";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getServiceCategoryFromHref } from "@/lib/service-categories";
import type { CaseStudyCategory, LegacyCaseStudy } from "@/lib/case-studies";

const caseServices: Record<string, string> = {
  "hygienicka-mereni": "Měření pracovního prostředí",
  eia: "EIA a oznámení záměru",
};

type Props = {
  category?: CaseStudyCategory;
  categories: CaseStudyCategory[];
  locale: Locale;
};

export function CaseStudiesView({ category, categories, locale }: Props) {
  const common = useTranslations("common");
  const caseStudies = useTranslations("caseStudies");
  const link = (href: string) => localizeHref(href, locale);

  if (category?.slug === "skoleni-chemicke-legislativy" && !category.cases.length) {
    const copy = trainingCopy[locale];
    return <section className={styles.training}>
      <div>
        <ServiceIcon href={category.serviceHref} size={38} />
        <h2>{copy.title}</h2>
        <p>{copy.intro}</p>
        <LocaleLink href={category.serviceHref}>{copy.service}</LocaleLink>
      </div>
      <div>
        <ol>{copy.questions.map(question => <li key={question}>{question}</li>)}</ol>
        <LocaleLink className="button" href={contactUrl("Školení chemického zákona / chemické legislativy")}>{copy.inquiry}</LocaleLink>
      </div>
    </section>;
  }

  if (category) {
    return (
      <>
        <p className="muted">{caseStudies.intro}</p>
        <div className={styles.cases}>
          {category.cases.map((item) => (
            <CaseCard key={item.id} item={item} locale={locale} serviceHref={category.serviceHref} outputLabel={common.output} />
          ))}
        </div>
        <p className={styles.actions}>
          <LocaleLink href={category.serviceHref} className="button secondary">
            {locale === "cs" ? category.title : common.relatedService}
          </LocaleLink>{" "}
          <LocaleLink href={locale === "cs" && category.slug !== "dalsi" ? contactUrl(caseServices[category.slug] ?? category.title) : contactFormHref} className="button">
            {common.requestService}
          </LocaleLink>
        </p>
      </>
    );
  }

  return (
    <div className="grid grid-2">
      {categories.map((cat) => (
        <SemanticCard
          key={cat.slug}
          href={link(`/typicke-zakazky/${cat.slug}`)}
          className="case-category-card"
          cta={common.viewExamples}
          serviceCategory={getServiceCategoryFromHref(cat.serviceHref)}
          aria-label={caseStudies.exampleCountAria
            .replace("{title}", cat.title)
            .replace("{count}", String(cat.cases.length))}
        >
          <ServiceIcon href={cat.serviceHref} />
          <h2>{cat.title}</h2>
          <p className="muted">{cat.short}</p>
          <p className="muted card-meta">
            {caseStudies.exampleCount.replace("{count}", String(cat.cases.length))}
          </p>
        </SemanticCard>
      ))}
    </div>
  );
}

function CaseCard({
  item,
  locale,
  serviceHref,
  outputLabel
}: {
  item: LegacyCaseStudy;
  locale: Locale;
  serviceHref?: string;
  outputLabel: string;
}) {
  const measurement = caseMeasurement(item.id, locale);
  return (
    <article className="card case-study-card" id={item.id}>
      {serviceHref ? <ServiceIcon href={measurement?.service ?? serviceHref} /> : null}
      <h2>{item.title}</h2>
      <p>{item.narrative}</p>
      <p className="muted">
        <strong>{outputLabel}:</strong> {item.output}
      </p>
      {measurement && (
        <div className={styles.choices}>
          <LocaleLink href={measurement.service}>{measurement.label}</LocaleLink>
          <LocaleLink href={measurement.href}>{measurement.action}</LocaleLink>
        </div>
      )}
    </article>
  );
}
