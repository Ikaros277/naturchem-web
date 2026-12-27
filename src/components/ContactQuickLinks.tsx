import { ServiceIcon } from "@/components/ServiceIcon";
import { company } from "@/lib/site";

/** Direct contact stays available before the inquiry form, including on mobile. */
export function ContactQuickLinks({ phoneLabel, emailLabel, writtenFirst }: { phoneLabel: string; emailLabel: string; writtenFirst?: boolean }) {
  const phoneText = writtenFirst ? `${company.phones[0]} (Tschechisch)` : company.phones[0];
  const phone = (
    <a href={`tel:${company.phones[0].replaceAll(" ", "")}`} aria-label={`${phoneLabel}: ${phoneText}`}>
      <ServiceIcon icon="contact-phone" variant="inline" size={20} />
      <span>{phoneText}</span>
      <span className="contact-quick-arrow" aria-hidden="true">↗</span>
    </a>
  );
  const email = (
    <a href={`mailto:${company.email}`} aria-label={`${emailLabel}: ${company.email}`}>
      <ServiceIcon icon="contact-mail" variant="inline" size={20} />
      <span>{company.email}</span>
      <span className="contact-quick-arrow" aria-hidden="true">↗</span>
    </a>
  );
  return (
    <div className="contact-quick-links">
      {writtenFirst ? email : phone}
      {writtenFirst ? phone : email}
    </div>
  );
}
