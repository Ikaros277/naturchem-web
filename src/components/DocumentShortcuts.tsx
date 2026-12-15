import type { Locale } from "@/lib/i18n/locales";
import { accreditationDocuments } from "@/lib/accreditation-documents";

const labels = {
  cs: ["Dokumenty ke stažení", "Osvědčení o akreditaci a příloha", "Autorizace: rozptylové studie", "Autorizace: odborné posudky"],
  en: ["Documents in Czech", "Accreditation certificate and annex", "Authorisation: dispersion studies", "Authorisation: expert opinions"],
  de: ["Dokumente auf Tschechisch", "Akkreditierungsurkunde mit Anlage", "Zulassung: Ausbreitungsstudien", "Zulassung: Fachgutachten"]
};
const ids = ["osvedceni-akreditace", "autorizace-rozptyl", "autorizace-posudek"];

export function DocumentShortcuts({ locale }: { locale: Locale }) {
  const [heading, ...names] = labels[locale];
  return (
    <nav className="document-shortcuts" aria-label={heading}>
      {ids.map((id, i) => {
        const document = accreditationDocuments.find(item => item.id === id);
        return document && (
          <a key={id} href={document.href} target="_blank" rel="noopener noreferrer">
            <span>{names[i]}</span><small>PDF</small>
          </a>
        );
      })}
    </nav>
  );
}
