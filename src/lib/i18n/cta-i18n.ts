import { contactCategoryUrl, contactFormHref, contactUrl } from "@/lib/contact-url";
import { pageCtaPresets } from "@/lib/cta";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import type { PageCtaStripProps } from "@/lib/cta";

const cta = {
  cs: {
    globalCta: "Nezávazně poptat",
    contactSubmitCta: "Odeslat poptávku"
  },
  en: {
    globalCta: "Request a quote",
    contactSubmitCta: "Send inquiry"
  },
  de: {
    globalCta: "Unverbindlich anfragen",
    contactSubmitCta: "Anfrage senden"
  }
} as const;

export function getCtaCopy(locale: Locale) {
  return cta[locale];
}

export function getPageCtaPresets(locale: Locale): Record<string, PageCtaStripProps> {
  const { globalCta } = getCtaCopy(locale);
  const link = (href: string) => localizeHref(href, locale);

  if (locale === "en" || locale === "de") {
    const isDe = locale === "de";
    return {
      contact: {
        text: isDe
          ? "Nennen Sie die Messung oder Unterlage, die Sie brauchen, und beschreiben Sie kurz das Vorhaben."
          : "Tell us which measurement or document you need and what the work is for.",
        primaryLabel: isDe ? "NATURCHEM kontaktieren" : "Contact NATURCHEM",
        primaryHref: link(contactFormHref)
      },
      uncertain: {
        text: isDe
          ? "Senden Sie uns einen Bescheid, eine Aufforderung oder eine Projektbeschreibung. Wir schlagen den passenden Umfang von Messungen, Studien oder Dokumentation vor."
          : "Send us a decision, notice or project description. We will propose the right scope of measurements, studies or documentation.",
        primaryLabel: isDe ? "Unterlagen zur Prüfung senden" : "Send documents for review",
        primaryHref: link(contactUrl("Nejsem si jistý"))
      },
      servicesIndex: {
        text: isDe
          ? "Senden Sie einen Behördenbescheid, Betriebsanweisungen oder eine Technologiebeschreibung. Wir empfehlen den passenden Umfang von Messungen oder Studien."
          : "Send an authority decision, operating rules or technology description. We will recommend the right scope of measurements or studies.",
        primaryLabel: globalCta,
        primaryHref: link(contactFormHref)
      },
      accreditation: {
        text: isDe
          ? "Nennen Sie die Emissionsquelle, den Arbeitsplatz und die zu messenden Stoffe oder Faktoren. Wir prüfen, welche Leistungen von unserer Akkreditierung oder Autorisierung abgedeckt sind."
          : "Describe the source or workplace and list the substances or factors to measure. We can confirm which work is covered by our accreditation or authorisations.",
        primaryLabel: isDe ? "NATURCHEM kontaktieren" : "Contact NATURCHEM",
        primaryHref: link(contactFormHref),
        secondaryLabel: isDe ? "Alle Leistungen" : "All services",
        secondaryHref: link("/sluzby")
      },
      cooperation: {
        text: isDe
          ? "Senden Sie uns eine kurze Projektbeschreibung. Wir besprechen, welche Messungen oder Studien Sie brauchen und welche Unterlagen schon vorliegen."
          : "Send us a short project brief. We will discuss which measurements or studies you need and which documents you already have.",
        primaryLabel: isDe ? "NATURCHEM kontaktieren" : "Contact NATURCHEM",
        primaryHref: link(contactFormHref),
        secondaryLabel: isDe ? "Alle Leistungen" : "All services",
        secondaryHref: link("/sluzby")
      },
      training: {
        text: isDe
          ? "Wir passen Schulungsinhalte an Betriebstyp, Chemikalienumfang und Mitarbeitergruppen an."
          : "We tailor training content to the type of operation, scope of chemicals and employee groups.",
        primaryLabel: isDe ? "Schulung anfragen" : "Request training",
        primaryHref: link(contactUrl("Školení chemického zákona / chemické legislativy"))
      },
      measurement: {
        text: isDe
          ? "Senden Sie eine Technologiebeschreibung, Behördenanforderung oder vorhandene Unterlagen. Wir bestimmen die erforderlichen Messungen, Probenahmen oder Folgestudien."
          : "Send a technology description, authority requirement or available documents. We will determine the measurements, sampling or follow-up study needed.",
        primaryLabel: isDe ? "Messungen anfragen" : "Request measurements",
        primaryHref: link(contactUrl("Měření emisí")),
        secondaryLabel: isDe ? "Akkreditierung und Autorisierungen" : "Accreditation & authorisations",
        secondaryHref: link("/akreditace-autorizace-dokumenty")
      },
      reference: {
        text: isDe
          ? "Wenn eines der Beispiele zu Ihrer Anfrage passt, verweisen Sie darauf und beschreiben Sie Ihren Standort und Betrieb."
          : "If one of these projects resembles your own, mention it and tell us about your site and operation.",
        primaryLabel: isDe ? "Unterlagen zur Prüfung senden" : "Send documents for review",
        primaryHref: link(contactUrl("Nejsem si jistý"))
      },
      sectorIndex: {
        text: isDe
          ? "Beschreiben Sie Ihren Betrieb und die Unterlage, die Sie benötigen. Bei einem neuen Vorhaben hilft auch ein Lageplan."
          : "Describe your operation and the report or document you need. For a new project, a site plan is useful too.",
        primaryLabel: isDe ? "Unterlagen zur Prüfung senden" : "Send documents for review",
        primaryHref: link(contactUrl("Nejsem si jistý"))
      },
      sectorDetail: {
        text: isDe
          ? "Beschreiben Sie die Anlage und den Anlass Ihrer Anfrage. Bei Änderungen eines bestehenden Betriebs fügen Sie die Genehmigung oder das Schreiben der Behörde bei."
          : "Describe the equipment and the reason for your inquiry. If you are changing an existing operation, attach the relevant permit or authority notice.",
        primaryLabel: isDe ? "Unterlagen zur Prüfung senden" : "Send documents for review",
        primaryHref: link(contactUrl("Nejsem si jistý")),
        secondaryLabel: isDe ? "Alle Betriebe" : "All industries",
        secondaryHref: link("/provozy-a-technologie")
      },
      typicalOrders: {
        text: isDe
          ? "Wenn sich Ihre Frage in einem Beispiel wiederfindet, nennen Sie den betroffenen Betrieb oder Arbeitsplatz und eine etwaige Frist der Behörde."
          : "If an example fits your situation, tell us which operation or work area it concerns and whether an authority has set a deadline.",
        primaryLabel: globalCta,
        primaryHref: link(contactFormHref)
      },
      poradna: {
        text: isDe
          ? "Bei einer Frage zum eigenen Betrieb können Sie das betreffende Protokoll, den Bescheid oder die Anforderung der Behörde mitsenden."
          : "For a question about your own site, share the relevant measurement report, permit or request from an authority.",
        primaryLabel: isDe ? "NATURCHEM kontaktieren" : "Contact NATURCHEM",
        primaryHref: link(contactFormHref)
      },
      equipment: {
        text: isDe
          ? "Nennen Sie den Stoff oder Faktor, den Sie in Ihrem Betrieb prüfen möchten, und den Ort der Messung."
          : "For measurements at your site, tell us which substance or factor you need to check and where.",
        primaryLabel: isDe ? "Messung anfragen" : "Request a measurement",
        primaryHref: link(contactUrl("Nejsem si jistý")),
        secondaryLabel: isDe ? "Akkreditierung und Laborumfang" : "Accreditation & lab scope",
        secondaryHref: link("/akreditace-autorizace-dokumenty")
      },
      sales: {
        text: isDe
          ? "Nennen Sie den Gerätetyp oder die Messaufgabe. Daraus erstellen wir ein Angebot für das Gerät und passendes Zubehör."
          : "Send the instrument model or describe the measurement. We can quote for the instrument and suitable accessories.",
        primaryLabel: isDe ? "Gerät anfragen" : "Request a quote",
        primaryHref: link(contactCategoryUrl("pristroj")),
        secondaryLabel: isDe
          ? "Labordienstleistungen — Emissionsmessung"
          : "Lab services — emission measurements",
        secondaryHref: link("/sluzby/mereni-emisi")
      }
    };
  }

  // Normalize both destinations, including anchors and query parameters.
  return Object.fromEntries(Object.entries<PageCtaStripProps>(pageCtaPresets).map(([key, preset]) => [
    key,
    {
      ...preset,
      primaryHref: link(preset.primaryHref),
      secondaryHref: preset.secondaryHref ? link(preset.secondaryHref) : undefined
    }
  ]));
}

export function getSalesProductCta(locale: Locale, productTitle: string): PageCtaStripProps {
  const salesCta = getPageCtaPresets(locale).sales;
  const messagePrefix =
    locale === "de"
      ? "Geräteanfrage"
      : locale === "en"
        ? "Instrument inquiry"
        : "Poptávka přístroje";

  return {
    ...salesCta,
    primaryHref: localizeHref(
      contactCategoryUrl("pristroj", `${messagePrefix}: ${productTitle}`),
      locale
    )
  };
}
