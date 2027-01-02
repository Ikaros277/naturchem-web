import type { Locale } from "@/lib/i18n/locales";
import { localizeHref } from "@/lib/i18n/navigation";
import type { Guidance } from "./results";
import styles from "./guide.module.css";

// Short summaries from archived-practice, linked to the public reference groups.
export function GuideEvidence({ locale, path, service }: {
  locale: Locale; path: string[]; service?: Guidance["service"];
}) {
  const t = (cs: string, en: string, de: string) => locale === "cs" ? cs : locale === "en" ? en : de;
  const id = path.at(-1);
  const dust = path.includes("prach");
  const code = id === "neznamKod" || id === "kotel";
  const link = (url: string, label: string) => <a href={localizeHref(url,locale)}>{label} →</a>;
  function example() {
    if (path.includes("prach")) return ["pracovni-prostredi",t("Osobními odběry jsme přiřadili prašnost k jednotlivým výrobním úkonům.", "We used personal sampling to relate dust exposure to individual production tasks.", "Durch personenbezogene Probenahmen ordneten wir die Staubbelastung einzelnen Arbeitsschritten zu.")];
    if (path.includes("ruce")) return ["pracovni-prostredi",t("U svářeče jsme odlišili vrtání a broušení od přípravy. Při vrtání jsme měřili vibrace na každé ruce zvlášť.", "We separated a welder’s drilling and grinding time from preparation and measured vibration on each hand while drilling.", "Bei einem Schweißer trennten wir Bohren und Schleifen von der Vorbereitung und maßen beim Bohren die Vibrationen an jeder Hand.")];
    if (id === "kontrolaCizp" || id === "pristupIspop") return;
    // Examples describe a particular process. A boiler or a filing deadline
    // should not lead to an unrelated paint-shop or generator case.
    if (service === "emise" && id !== "lakovna") return;
    if ((service === "povoleni" || service === "posudek") && !path.includes("agregat")) return;
    if (service === "svetlo" && id === "svetloVenku") return;
    if (service === "ispop" && !["spe","spe26","nejasnaEvidence"].includes(id ?? "")) return;
    switch (service) {
      case "iso": return ["pracovni-prostredi",t("V lakovně s dvousložkovými nátěry jsme odebírali vzorky pro stanovení diisokyanátů i organických látek.", "In a paint shop using two-component coatings we sampled for diisocyanates and organic compounds.", "In einer Lackiererei mit Zweikomponentenlacken nahmen wir Proben auf Diisocyanate und organische Stoffe.")];
      case "svetlo": return ["osvetleni",t("V nové hale jsme před instalací strojů vymezili místa měření podle plánku budoucích pracovišť.", "Before machinery arrived in a new hall, we located measurement points using the planned workstation layout.", "In einer neuen Halle legten wir die Messpunkte vor der Maschinenmontage anhand des Arbeitsplatzplans fest.")];
      case "emise": return ["mereni-emisi",t("V práškové lakovně jsme měřili uhlovodíky zvlášť na každém ze dvou výduchů.", "We measured hydrocarbons separately at both outlets of a powder coating plant.", "In einer Pulverbeschichtungsanlage maßen wir Kohlenwasserstoffe an beiden Austritten getrennt.")];
      case "rozptyl": return ["studie-posudky",t("U recyklačního areálu jsme do výpočtu zahrnuli drcení, třídění i dopravu.", "For a recycling site we modelled crushing, sorting and traffic.", "Für eine Recyclinganlage berücksichtigten wir Zerkleinerung, Sortierung und Verkehr.")];
      case "eia": case "zjisteni": return ["eia-povolovani",t("Při aktualizaci oznámení pro tepelné zpracování kovového recyklátu jsme zapracovali připomínky z předchozího projednání.", "We incorporated earlier comments when updating the notification for thermal processing of recycled metal.", "Bei der Aktualisierung der Anzeige zur thermischen Behandlung von Metallrezyklat arbeiteten wir frühere Stellungnahmen ein.")];
      case "ippc": return ["eia-povolovani",t("Pro zařízení na zpracování organického odpadu jsme připravili žádost o integrované povolení.", "We prepared an integrated permit application for an organic waste processing plant.", "Für eine Anlage zur Verarbeitung organischer Abfälle erstellten wir den Antrag auf integrierte Genehmigung.")];
      case "povoleni": case "posudek": return ["eia-povolovani",t("U dieselagregátu jsme propojili odborný posudek se žádostí o změnu povolení provozu.", "For a diesel generator, we combined an expert report with an application to amend the operating permit.", "Für ein Dieselaggregat verbanden wir das Gutachten mit dem Antrag auf Änderung der Betriebsgenehmigung.")];
      case "ispop": return ["evidence-dokumentace",t("U jednoho provozu jsme pro hlášení spojili údaje z kotlů i povrchových úprav a doložili potvrzení o podání.", "We combined boiler and surface treatment data in one site’s reporting and documented submission.", "Für einen Betrieb führten wir Kessel- und Oberflächenbehandlungsdaten zusammen und dokumentierten die Abgabe.")];
    }
  }
  const item = example();
  if (!item && !dust && !code) return null;
  return <div className={styles.guideEvidence}>
    {dust && link("/mereni-prasnosti/",t("Jak měříme prašnost","Dust measurements","Staubmessung"))}
    {code && link("/nastroje/pruvodce-plynovou-kotelnou/", t("Jde o plynovou kotelnu? Začněte zde","Gas boiler room guide","Wegweiser für Gasheizräume"))}
    {code && link("/nastroje/pruvodce-stacionarnim-zdrojem/",t("Máte kód z povolení? Ověřte podmínky","Have the permit code? Check conditions","Code aus der Genehmigung bekannt? Bedingungen prüfen"))}
    {item && <><p><strong>{t("Z naší praxe","Our experience","Aus unserer Praxis")}</strong> · {item[1]}</p>
      {link("/reference/#"+item[0],t("Další příklady zakázek","More examples","Weitere Projekte"))}</>}
  </div>;
}
