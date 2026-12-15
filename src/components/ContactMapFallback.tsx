"use client";

import { useTranslations } from "@/lib/i18n/locale-context";
import { getCompanyOfficeMapPoints, officeAddressLine, officeMapsSearchUrl } from "@/lib/company-offices-map";

// Schematic of the three Czech offices, projected locally without map tiles.
// The address list below provides the accessible labels and exact directions.
function OfficeOverview() {
  const scale = 78;
  return (
    <svg className="office-overview" aria-hidden="true" focusable="false" viewBox="0 0 310 126">
      <g stroke="currentColor" opacity=".1" fill="none">
        <path d="M0 21H310M0 63H310M0 105H310M63 0V126M105 0V126M147 0V126M189 0V126M231 0V126" />
      </g>
      {getCompanyOfficeMapPoints().map(office => {
        const x = 132 + (office.lng - 14.4) * scale * Math.cos(49.5 * Math.PI / 180);
        const y = 63 - (office.lat - 49.5) * scale;
        const east = office.lng > 15;
        return (
          <g key={office.city} transform={`translate(${x} ${y})`}>
            <circle r="10" fill="#28755f" opacity=".14" />
            <circle r="5.5" fill="#166452" stroke="white" strokeWidth="2" />
            <text x={east ? 14 : -14} y="4" fill="currentColor" fontWeight="600" fontSize="13"
              textAnchor={east ? "start" : "end"}>{office.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Addresses remain usable without optional cookies, map scripts or map tiles. */
export function ContactMapFallback({ variant, loading = false }: { variant: "hero" | "panel"; loading?: boolean }) {
  const contact = useTranslations("contact");
  return (
    <div className={`contact-offices-map-placeholder contact-offices-map--${variant}`}>
      {variant === "hero" && <OfficeOverview />}
      <p className="contact-offices-map-placeholder-lead">{loading ? contact.mapLabel : contact.mapConsentLead}</p>
      <ul className="contact-offices-map-placeholder-list" aria-label={contact.mapConsentOfficesAria}>
        {getCompanyOfficeMapPoints().map(office => (
          <li key={office.label}>
            <strong>{office.label}</strong>
            <span>{officeAddressLine(office)}</span>
            <a href={officeMapsSearchUrl(office)} target="_blank" rel="noopener noreferrer" aria-label={`${contact.openInGoogleMaps} – ${office.label}`}>
              {contact.openInGoogleMaps}
            </a>
          </li>
        ))}
      </ul>
      {!loading ? <button
        type="button"
        className="button ghost contact-offices-map-placeholder-manage"
        onClick={() => window.dispatchEvent(new Event("naturchem:open-cookie-settings"))}
      >{contact.mapConsentManage}</button> : null}
    </div>
  );
}
