import type { Locale } from "@/lib/i18n/locales";
import { localizedCanonical } from "@/lib/i18n/metadata-helpers";
import { getOrganizationSchemaCopy } from "@/lib/organization-jsonld-i18n";
import { company, getCompanyOffices, siteUrl, type CompanyOffice } from "@/lib/site";
import type { ServiceGroup } from "@/lib/service-groups";

const labId = `${siteUrl}/#localbusiness`;

function isLab(office: CompanyOffice) {
  return office.street === company.labAddress.street && office.city === company.labAddress.city;
}

function coordinates(office: CompanyOffice) {
  return { "@type": "GeoCoordinates", latitude: office.lat, longitude: office.lng };
}

function catalogRef(locale: Locale) {
  const url = localizedCanonical("/sluzby", locale);
  return { "@id": url + "#catalog", "@type": "OfferCatalog", url };
}

// Publish the full offer list only alongside the actual localized service cards.
// The shared organization points to it instead of repeating an abridged copy.
export function buildServiceCatalogJsonLd(locale: Locale, groups: readonly ServiceGroup[]) {
  return {
    "@context": "https://schema.org",
    ...catalogRef(locale),
    name: getOrganizationSchemaCopy(locale).offerCatalogName,
    itemListElement: groups.flatMap(group => group.items.map(service => {
      const url = localizedCanonical(service.href, locale);
      return {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": url + "#service",
          name: service.title,
          url,
          description: service.text,
          provider: { "@id": `${siteUrl}/#organization` },
          areaServed: "CZ"
        }
      };
    }))
  };
}

export function buildOrganizationJsonLd(locale: Locale = "cs") {
  const copy = getOrganizationSchemaCopy(locale);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    alternateName: "NATURCHEM",
    vatID: company.dic,
    url: localizedCanonical("/", locale),
    logo: `${siteUrl}/graphics/naturchem-mark.svg`,
    image: `${siteUrl}/opengraph-image`,
    description: copy.description,
    identifier: [
      { "@type": "PropertyValue", name: copy.identifierNames.ico, value: company.ico },
      { "@type": "PropertyValue", name: copy.identifierNames.dic, value: company.dic }
    ],
    knowsAbout: [...copy.knowsAbout],
    audience: copy.audienceTypes.map((name) => ({ "@type": "Audience", audienceType: name })),
    areaServed: { "@type": "Country", name: "Czech Republic" },
    ...(company.socialProfiles.length > 0 ? { sameAs: company.socialProfiles } : {}),
    hasCredential: copy.credentials.map((credential) => ({
      "@type": "EducationalOccupationalCredential",
      name: credential.name,
      credentialCategory: credential.category
    })),
    location: getCompanyOffices().map(office => isLab(office) ? { "@id": labId } : {
      "@type": "Place",
      name: `NATURCHEM — ${office.label}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: office.street,
        postalCode: office.postalCode,
        addressLocality: office.city,
        addressCountry: "CZ"
      },
      geo: coordinates(office)
    }),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: company.address.country
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: company.phones[0],
        areaServed: "CZ",
        availableLanguage: ["cs", "en"]
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: company.email,
        areaServed: "CZ",
        availableLanguage: ["cs", "en", "de"]
      }
    ],
    hasOfferCatalog: catalogRef(locale)
  };
}

export function buildLocalBusinessJsonLd(locale: Locale = "cs") {
  const copy = getOrganizationSchemaCopy(locale);
  const lab = company.branchAddresses.find(isLab);

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": labId,
    sameAs: ["https://www.firmy.cz/detail/1316006-naturchem-s-r-o-ceske-budejovice-4.html"],
    ...(lab && { geo: coordinates(lab) }),
    name: company.name,
    alternateName: "NATURCHEM",
    url: localizedCanonical("/", locale),
    description: copy.description,
    telephone: company.phones[0],
    email: company.email,
    image: `${siteUrl}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.labAddress.street,
      postalCode: company.labAddress.postalCode,
      addressLocality: company.labAddress.city,
      addressCountry: company.labAddress.country
    },
    areaServed: "CZ",
    parentOrganization: { "@id": `${siteUrl}/#organization` }
  };
}

export function buildWebSiteJsonLd(locale: Locale) {
  const copy = getOrganizationSchemaCopy(locale);

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "NATURCHEM",
    alternateName: "NATURCHEM, s.r.o.",
    url: localizedCanonical("/", locale),
    inLanguage: locale,
    description: copy.description,
    publisher: { "@id": `${siteUrl}/#organization` }
  };
}

export function buildContactPageJsonLd(locale: Locale) {
  const copy = getOrganizationSchemaCopy(locale);
  const pageUrl = localizedCanonical("/kontakt", locale);

  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#contactpage`,
    name: copy.contactPageName,
    url: pageUrl,
    inLanguage: locale,
    description: copy.description,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    mainEntity: { "@id": `${siteUrl}/#organization` }
  };
}
