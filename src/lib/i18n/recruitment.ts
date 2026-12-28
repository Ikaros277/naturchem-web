import type { Locale } from "@/lib/i18n/locales";

export const recruitment = {
  cs: {
    terms: "Plný nebo částečný úvazek. Odměna podle výkonu.",
    physical: "Měření emisí je fyzicky náročná práce. U hygienických měření, například při měření hluku a osvětlení, bývá fyzická zátěž menší.",
    heading: "Hledáme měřicího technika v Českých Budějovicích",
    intro: "Na první měření vyrazíte se zkušeným kolegou. Postupně se naučíte obsluhovat přístroje a zpracovat protokol. Přijímáme i absolventy. Pro výjezdy potřebujete řidičský průkaz skupiny B.",
    day: "Jak vypadá práce u nás", more: "Detail pozice", question: "Zeptat se na pozici", subject: "Dotaz k pozici",
    note: "Na podrobnosti se můžete zeptat i bez životopisu. Stačí napsat, o kterou pozici máte zájem.",
    example: [
      "Při výjezdu do výroby se s kolegou domluvíte s obsluhou, kdy bude linka v provozu. Připravíte přístroje a během měření si zaznamenáte, které stroje běžely. Z těchto poznámek pak při psaní protokolu poznáte, za jakých podmínek jste jednotlivé hodnoty naměřili.",
      "Při přípravě studie k nové hale projdete situační výkres, popis výroby a údaje o technologiích. S projektantem upřesníte chybějící údaje. Ve výpočtu pak můžete porovnat, jak se změna polohy zařízení projeví u okolních domů."
    ],
    gallery: ["Výjezdy do průmyslových provozů", "Měření hluku na pracovištích", "Práce s měřicí technikou"]
  },
  en: {
    terms: "Full-time or part-time. Performance-based pay.",
    physical: "Emission measurements are physically demanding. Measuring workplace noise or lighting usually involves less physical strain.",
    heading: "Field measurement technician in České Budějovice",
    intro: "On your first visits an experienced colleague will show you how to use the equipment and prepare reports. Graduates are welcome. A category B driving licence is required.",
    day: "A look at the work", more: "Job details", question: "Ask about the job", subject: "Question about the role",
    note: "You can ask us about the position before sending a CV. Tell us which role interests you.",
    example: [
      "On a factory visit, you and your colleague check when the line will be running. You set up the instruments and note which machines were in use. When you write your report, those notes tell you what was happening at the time of each reading.",
      "For a new production hall, you review the site plan, processes and equipment data with the designer. You might then calculate how moving a piece of equipment would affect nearby homes."
    ],
    gallery: ["Visits to industrial sites", "Workplace noise measurement", "Using measurement equipment"]
  },
  de: {
    terms: "Voll- oder Teilzeit. Leistungsabhängige Vergütung.",
    physical: "Emissionsmessungen sind körperlich anspruchsvoll. Messungen von Lärm oder Beleuchtung am Arbeitsplatz sind in der Regel weniger anstrengend.",
    heading: "Messtechniker (m/w/d) in České Budějovice gesucht",
    intro: "Bei den ersten Einsätzen begleitet Sie ein erfahrener Kollege. Sie lernen, die Geräte zu bedienen und Messberichte zu erstellen. Berufseinsteiger sind willkommen. Ein Führerschein der Klasse B ist erforderlich.",
    day: "Einblick in die Arbeit", more: "Stellendetails", question: "Frage zur Stelle", subject: "Frage zur Stelle",
    note: "Fragen zur Stelle beantworten wir auch ohne Lebenslauf. Schreiben Sie uns, welche Tätigkeit Sie interessiert.",
    example: [
      "Bei einem Werksbesuch klären Sie gemeinsam mit einem Kollegen, wann die Anlage läuft. Sie richten die Geräte ein und notieren, welche Maschinen während der Messung in Betrieb waren. Diese Angaben brauchen Sie später für den Messbericht.",
      "Für eine neue Werkhalle prüfen Sie den Lageplan, die Betriebsbeschreibung und die Anlagendaten. Fehlende Angaben klären Sie mit dem Planer. Dann berechnen Sie beispielsweise, wie sich ein anderer Standort der Anlage auf die benachbarten Wohnhäuser auswirkt."
    ],
    gallery: ["Einsätze in Industriebetrieben", "Lärmmessung am Arbeitsplatz", "Umgang mit Messgeräten"]
  }
} satisfies Record<Locale, object>;
