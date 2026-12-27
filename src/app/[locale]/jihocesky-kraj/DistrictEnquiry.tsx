"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import { CONTACT_FORM_ID } from "@/lib/contact-url";
import { shareRegionalInquiry } from "@/lib/regional-inquiry-link";
import type { ContactServiceOption } from "@/lib/contact-services";
import { southBohemiaDistricts as districts } from "@/lib/south-bohemia-districts";
import s from "./region.module.css";

const options: [ContactServiceOption, string, string, string][] = [
  ["Měření pracovního prostředí", "Pracovní prostředí", "Workplace exposure", "Arbeitsplatz"],
  ["Kolaudační měření", "Kolaudace", "Occupancy approval", "Bauabnahme"],
  ["Měření hluku a akustika", "Měření hluku", "Noise measurement", "Lärmmessung"],
  ["Měření vibrací", "Vibrace", "Vibration", "Vibrationen"],
  ["Měření osvětlení", "Osvětlení", "Lighting", "Beleuchtung"],
  ["Měření mikroklimatu", "Mikroklima", "Thermal conditions", "Raumklima"],
  ["Hlukové studie", "Hluková studie", "Noise study", "Schallgutachten"],
  ["Rozptylové studie", "Rozptylová studie", "Air dispersion study", "Ausbreitungsrechnung"],
  ["Výpočty osvětlení", "Výpočty osvětlení", "Lighting calculations", "Lichtberechnung"],
  ["Technické přílohy pro investory", "Přílohy k EIA", "EIA studies", "UVP-Fachbeiträge"]
];
// Append new choices after the original indices (restored from browser history).
const airOptions: typeof options = [
  ["Měření emisí", "Měření emisí", "Emission measurement", "Emissionsmessung"],
  ["Provozní řády", "Provozní řád", "Operating rules", "Betriebsvorschrift"],
  ["EIA a oznámení záměru", "Oznámení záměru EIA", "EIA project notification", "Projektanzeige (EIA in Tschechien)"],
  ["Povolení provozu zdroje", "Povolení provozu", "Operating permit", "Betriebsgenehmigung"]
];
// Preserve the original storage order even when a service moves between panels.
const allOptions = [...options, ...airOptions];
const serviceIds = allOptions.map(([key]) => key);
const additional = new Set<ContactServiceOption>(["Technické přílohy pro investory", "Provozní řády", "EIA a oznámení záměru", "Povolení provozu zdroje"]);
const measurements = allOptions.filter(([id]) => !additional.has(id));
const documents = allOptions.filter(([id]) => additional.has(id));

const EnquiryLink = createContext<((service?: ContactServiceOption) => string) | null>(null);

export function ProjectEnquiry({ service, children }: { service: ContactServiceOption; children: ReactNode }) {
  const href = useContext(EnquiryLink);
  if (!href) throw new Error("ProjectEnquiry requires DistrictEnquiry");
  return <a className={s.projectLink} href={href(service)}>{children}</a>;
}

export function DistrictEnquiry({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [{ district, selected }, setChoice] = useState<{ district: string; selected: ContactServiceOption[] }>({ district: "", selected: [] });
  const t = (cs: string, en: string, de: string) => ({ cs, en, de })[locale];
  // Keep the checkboxes, summary and link in sync when returning from Contact.
  // Only selection indices go into this history entry, never contact data.
  function choose(area: string, services: ContactServiceOption[]) {
    const regionSelection = { area: districts.findIndex(([name]) => name === area), ids: services.map(key => serviceIds.indexOf(key)) };
    window.history.replaceState({ ...window.history.state, regionSelection }, "");
    setChoice({ district: area, selected: services });
  }
  useEffect(() => {
    const restore = () => {
      const saved = window.history.state?.regionSelection;
      if (!Array.isArray(saved?.ids)) return;
      setChoice({
        district: districts[saved.area]?.[0] ?? "",
        selected: saved.ids.filter((id: number) => Number.isInteger(id) && serviceIds[id]).map((id: number) => serviceIds[id])
      });
    };
    const frame = requestAnimationFrame(restore);
    window.addEventListener("pageshow", restore);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pageshow", restore); };
  }, []);
  const location = district ? t("Okres ", "District: ", "Bezirk: ") + district : t("Jihočeský kraj", "South Bohemia", "Südböhmen");
  const districtKey = districts.find(([name]) => name === district)?.[3];
  function choices(group: typeof options) {
    return <div className={s.options}>
      {group.map(([id, cs, en, de]) => (
        <label key={id}><input type="checkbox" autoComplete="off" checked={selected.includes(id)}
          onChange={() => choose(district, selected.includes(id) ? selected.filter(v => v !== id) : [...selected, id])} />
          {t(cs, en, de)}</label>
      ))}
    </div>;
  }
  function enquiryHref(service?: ContactServiceOption, companion?: ContactServiceOption) {
    const services = [...new Set([...(service ? [service] : []), ...(companion ? [companion] : []), ...selected])];
    const params = new URLSearchParams();
    if (services.length) params.set("service", services[0]);
    if (services.length > 1) params.set("services", services.slice(1).join(","));
    const vibration = services.includes("Měření vibrací");
    const emission = services.includes("Měření emisí");
    const detail = vibration && emission
      ? t("zdroj emisí a práce s nářadím nebo vozidly:", "emission source and work with tools or vehicles:", "Emissionsquelle und Tätigkeiten mit Werkzeugen oder Fahrzeugen:")
      : vibration
        ? t("používané nářadí nebo vozidla a popis směny:", "tools or vehicles used and typical shift:", "Werkzeuge oder Fahrzeuge und typischer Schichtablauf:")
        : emission
          ? t("zařízení a důvod měření emisí:", "equipment and reason for emission testing:", "Anlage und Anlass der Emissionsmessung:")
          : t("popis zakázky:", "project details in Czechia:", "Vorhaben:");
    if (districtKey) {
      params.set("district", districtKey);
      params.set("message", detail.charAt(0).toUpperCase() + detail.slice(1));
    } else {
      const place = vibration || emission
        ? t("Obec, ", "Town, ", "Ort, ")
        : t("Obec a ", "Town and ", "Projektort in Tschechien und ");
      params.set("message", location + "\n" + place + detail);
    }
    return localizeHref("/kontakt?" + params.toString() + "#" + CONTACT_FORM_ID, locale);
  }
  const formHref = enquiryHref();
  const selectionHref = district || selected.length > 0 ? formHref : undefined;
  useEffect(() => {
    if (selectionHref) return shareRegionalInquiry(selectionHref);
  }, [selectionHref]);

  return (
    <>
      <nav id="poptavka" className={s.combined} aria-label={t("Společné zadání", "Combined enquiries", "Gemeinsame Anfrage")}>
        <strong>{selected.length
          ? t("Přidat k Vašemu výběru a přejít k poptávce", "Include your selection and request a quote", "Mit Ihrer Auswahl zusammen anfragen")
          : t("Dvě služby v jedné poptávce", "Request two services together", "Zwei Leistungen gemeinsam anfragen")}</strong>
        <a href={enquiryHref("Měření vibrací", "Měření hluku a akustika")}>
          {t("Měření hluku a vibrací na pracovišti", "Workplace noise and vibration measurements", "Lärm- und Vibrationsmessung am Arbeitsplatz")}
        </a>
        <a href={enquiryHref("Hlukové studie", "Rozptylové studie")}>
          {t("Hluková a rozptylová studie", "Noise and air dispersion studies", "Schallgutachten und Ausbreitungsrechnung")}
        </a>
        <a href={enquiryHref("Měření emisí", "Provozní řády")}>
          {t("Měření emisí a provozní řád", "Emission measurements and operating rules", "Emissionsmessung und Betriebsvorschrift")}
        </a>
      </nav>
      <section className={s.planner} aria-labelledby="region-inquiry">
        <div className={s.area}>
          <h2 id="region-inquiry">{t("Kde je Váš provoz nebo stavba?", "Where is your site?", "Wo liegt Ihr Standort?")}</h2>
          <p>{t("Okres můžete vybrat na mapě nebo upřesnit později.", "Select the district on the map or add it later.", "Wählen Sie den Bezirk auf der Karte oder ergänzen Sie ihn später.")}</p>
          <div className={s.map} role="group" aria-label={t("Okres zakázky", "Project district", "Bezirk des Projekts")}>
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
              {districts.slice(1).map(([name, x, y]) =>
                <path key={name} d={`M50 58 Q ${(x + 50) / 2 + 5} ${(y + 58) / 2 - 7} ${x} ${y}`}
                  fill="none" stroke={district === name ? "#ffc569" : "#71adad"} strokeWidth=".42" strokeDasharray="1.4 1" />
              )}
            </svg>
            {districts.map(([name, x, y]) => (
              <button type="button" key={name} style={{left:x+"%",top:y+"%"}} aria-pressed={district === name}
                onClick={() => choose(district === name ? "" : name, selected)}>{name}</button>
            ))}
          </div>
        </div>
        <div className={s.request}>
          <h3>{t("Co do poptávky zahrneme?", "What would you like to request?", "Welche Leistungen benötigen Sie?")}</h3>
          <p>{t("Můžete vybrat více služeb, nebo nám rovnou popsat situaci.", "Select several services or describe your situation in the form.", "Wählen Sie mehrere Leistungen oder beschreiben Sie Ihr Anliegen direkt im Formular.")}</p>
          {choices(measurements)}
          <details className={s.more}>
            <summary>{t("Povolení, provozní řády a EIA", "Permits, operating rules and EIA", "Genehmigungen, Betriebsvorschriften und UVP")}</summary>
            {choices(documents)}
          </details>
          <p aria-live="polite">
            {district ? location : t("Celý kraj – okres nevybrán", "South Bohemia – no district selected", "Südböhmen – kein Bezirk ausgewählt")}
            {selected.length > 0 && <><br />{t("Vybrané služby", "Selected services", "Ausgewählte Leistungen")} ({selected.length}): {" "}
              {allOptions.filter(([id]) => selected.includes(id)).map(([, cs, en, de]) => t(cs, en, de)).join(", ")}</>}
          </p>
          <a className={s.cta} href={formHref}>
            {t("Pokračovat k formuláři", "Continue to enquiry", "Zum Anfrageformular")}
          </a>
        </div>
      </section>
      <EnquiryLink.Provider value={enquiryHref}>{children}</EnquiryLink.Provider>
    </>
  );
}
