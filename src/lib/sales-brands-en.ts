import { pcfElettronicaProducts } from "@/lib/pcf-elettronica-catalog";
import { localizePcfProducts } from "@/lib/pcf-elettronica-product-localize";
import { salesHubContent } from "@/lib/sales-brands";
import type { SalesContent } from "@/lib/sales-types";

export const salesContentEn: SalesContent = {
  hub: {
    ...salesHubContent,
    pageTitle: "Instruments & accessories",
    metaTitle: "Laboratory instruments for sale | NATURCHEM",
    metaDescription:
      "PCF Elettronica analytical instruments for VOC, THC, emission monitoring and lab accessories. Consultation, quotes and support in the Czech Republic.",
    eyebrow: "Measuring equipment",
    lead: "Analytical instruments and laboratory accessories for VOC, THC and related parameters — backed by an accredited measurement laboratory.",
    introHeading: "",
    introParagraphs: [],
    highlights: [],
    categoriesHeading: "PCF Elettronica product categories",
    categoriesLead:
      "The full manufacturer portfolio grouped by application. Each model includes specifications, datasheets and a link to the manufacturer page.",
    cooperationHeading: "How to inquire",
    cooperationLead: "Three steps from your inquiry to instrument delivery.",
    cooperationSteps: [
      { title: "Selection and demonstration", text: "Describe your application. We will select the equipment, arrange a demonstration and quote for the complete setup." },
      { title: "Commissioning", text: "We commission the instrument and train your operators." },
      { title: "Service and calibration", text: "We service the instruments and arrange calibration through a partner laboratory." }
    ],
    brandsHeading: "Manufacturer in our range",
    distributorNote: "",
    schemaName: "NATURCHEM laboratory instrument sales"
  },
  brands: [
    {
      slug: "pcf-elettronica",
      name: "PCF Elettronica",
      legalName: "PCF Elettronica S.r.l.",
      website: "https://www.pcfelettronica.it/",
      logoSrc: "/graphics/brands/pcf-elettronica.png",
      heroTheme: "prodej-pcf-elettronica",
      tagline: "FID analysers and other instruments for VOC, THC and emissions monitoring",
      introParagraphs: [
        "Italian manufacturer PCF Elettronica S.r.l. has developed and built analyzers and monitors for organic compounds in air since 1985. Instruments use FID, PID and TCD detectors for laboratories, emission monitoring and industrial plants.",
        "The range includes stationary air quality analyzers, emission monitors, portable heated FID units, process GC analyzers and full accessories — probes, heated lines, zero-air generators and calibrators.",
        "In the Czech Republic we help with configuration, delivery and links to NATURCHEM accredited measurements."
      ],
      offerItems: [
        "Consultation on instrument choice by parameter, standard and site conditions",
        "Quotes including accessories and calibration gases",
        "Demonstrations, commissioning, training and service. Calibration through a partner laboratory.",
        "Connection to our accredited emission and air quality measurement services"
      ],
      products: localizePcfProducts(pcfElettronicaProducts, "en", {})
    }
  ]
};
