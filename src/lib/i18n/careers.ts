import type { Locale } from "@/lib/i18n/locales";
import { careerOpenings, type CareerOpening } from "@/lib/careers";

const english: CareerOpening[] = [
  {
    id: "merici-technik", title: "Field measurement technician", jumpLabel: "Field technician",
    area: "On-site measurements",
    description: "You’ll visit industrial sites to take measurements and prepare reports on the results.",
    work: [
      "Measure emissions, noise, vibration and lighting at clients’ sites.",
      "Operate instruments, evaluate data and prepare reports.",
      "Coordinate visits with clients and work alongside other technicians."
    ],
    requirements: [
      "An interest in measurement equipment and willingness to travel to industrial sites.",
      "Care in handling instruments and processing results.",
      "A category B driving licence is required. Graduates without experience are welcome."
    ],
    onboarding: {
      heading: "Training on site",
      description: "An experienced colleague will join you on your first assignments and train you as you work together.",
      note: "Part-time hours by agreement"
    }
  },
  {
    id: "zivotni-prostredi", title: "Environmental studies specialist", jumpLabel: "Environmental studies",
    area: "Studies and technical reports",
    description: "You’ll help industrial operators and investors plan their operations and provide the technical information they need for discussions with public authorities.",
    work: [
      "Prepare air quality studies, calculations and documentation.",
      "Process input data for air dispersion and noise studies.",
      "Discuss technical details with clients and public authorities."
    ],
    requirements: [
      "Knowledge of air quality management and an interest in technical calculations.",
      "Accuracy when working with technical documents, text and figures.",
      "A technical education and experience in preparing studies are an advantage."
    ]
  }
];
const german: CareerOpening[] = [
  {
    id: "merici-technik", title: "Messtechniker (m/w/d)", jumpLabel: "Messtechnik",
    area: "Messungen vor Ort",
    description: "Sie führen Messungen in Industriebetrieben durch und dokumentieren die Ergebnisse in Messberichten.",
    work: [
      "Emissionen, Lärm, Vibrationen und Beleuchtung bei unseren Kunden messen.",
      "Messgeräte bedienen, Daten auswerten und Berichte erstellen.",
      "Einsätze mit Kunden und Kollegen abstimmen und gemeinsam durchführen."
    ],
    requirements: [
      "Interesse an Messtechnik und Bereitschaft zu Außeneinsätzen.",
      "Sorgfalt im Umgang mit Messgeräten und bei der Auswertung.",
      "Führerschein der Klasse B erforderlich. Absolventen ohne Berufserfahrung sind willkommen."
    ],
    onboarding: {
      heading: "Einarbeitung vor Ort",
      description: "Ein erfahrener Kollege begleitet Sie bei den ersten Einsätzen und arbeitet Sie Schritt für Schritt ein.",
      note: "Teilzeit nach Absprache möglich"
    }
  },
  {
    id: "zivotni-prostredi", title: "Fachkraft für Umweltstudien (m/w/d)", jumpLabel: "Umweltstudien",
    area: "Studien und Fachunterlagen",
    description: "Sie erstellen Fachunterlagen, die Industrieunternehmen und Investoren für die Betriebsplanung und für Gespräche mit Behörden nutzen.",
    work: [
      "Studien, Berechnungen und Unterlagen zur Luftreinhaltung erstellen.",
      "Daten für Ausbreitungsrechnungen und Schalluntersuchungen aufbereiten.",
      "Fachliche Fragen mit Kunden und Behörden klären."
    ],
    requirements: [
      "Kenntnisse in der Luftreinhaltung und Interesse an technischen Berechnungen.",
      "Sorgfalt im Umgang mit technischen Unterlagen, Texten und Zahlen.",
      "Eine technische Ausbildung und Erfahrung mit Fachstudien sind von Vorteil."
    ]
  }
];

export const careerContent = {
  cs: {
    openings: careerOpenings,
    title: "Volné pozice v Českých Budějovicích | NATURCHEM",
    description: "Měřicí technik a odborná práce na studiích v Českých Budějovicích. Přehled práce, zaškolení technika a kontakt pro přihlášení.",
    work: "Náplň práce",
    requirements: "Předpoklady pro pozici",
    send: "Poslat životopis",
    home: "Úvod",
    label: "Kariéra",
    crumbs: "Drobečková navigace",
    heading: "Volné pracovní pozice",
    intro: "Hledáme posilu pro měření v průmyslových provozech a pro práci na odborných studiích v oblasti životního prostředí.",
    jump: "Přejít na pracovní pozici",
    photo: "Fotografie NATURCHEM",
    roles: "Koho hledáme",
    apply: "Přihláška e-mailem",
    instructions: "Pošlete nám krátké představení a životopis. Tlačítko u každé nabídky předvyplní název pozice do předmětu e-mailu.",
    about: "O společnosti NATURCHEM"
  },
  en: {
    openings: english,
    title: "Jobs in České Budějovice | NATURCHEM",
    description: "Join our team in České Budějovice as a field measurement technician or environmental studies specialist. Explore the roles, training and application process.",
    work: "Responsibilities",
    requirements: "What we look for",
    send: "Send your CV",
    home: "Home",
    label: "Careers",
    crumbs: "Breadcrumb",
    heading: "Current vacancies",
    intro: "We’re looking for colleagues to carry out measurements at industrial sites and prepare environmental studies.",
    jump: "Jump to a vacancy",
    photo: "Photo: NATURCHEM",
    roles: "Our open roles",
    apply: "Apply by email",
    instructions: "Send a brief introduction and your CV. The button for each position adds the job title to the subject line of your email.",
    about: "About NATURCHEM"
  },
  de: {
    openings: german,
    title: "Stellen in České Budějovice | NATURCHEM",
    description: "Unsere Stellen in České Budějovice: Messtechnik im Außendienst und Umweltstudien. Aufgaben, Einarbeitung und Bewerbung.",
    work: "Ihre Aufgaben",
    requirements: "Ihr Profil",
    send: "Lebenslauf senden",
    home: "Startseite",
    label: "Karriere",
    crumbs: "Brotkrumennavigation",
    heading: "Offene Stellen",
    intro: "Wir suchen Verstärkung für Messungen in Industriebetrieben und für die Erstellung von Umweltstudien.",
    jump: "Direkt zur Stelle",
    photo: "Foto: NATURCHEM",
    roles: "Wen wir suchen",
    apply: "Bewerbung per E-Mail",
    instructions: "Schicken Sie uns eine kurze Vorstellung und Ihren Lebenslauf. Die Schaltfläche bei der jeweiligen Stelle trägt den Stellentitel in den Betreff Ihrer E-Mail ein.",
    about: "Über NATURCHEM"
  }
};

export type CareerContent = (typeof careerContent)[Locale];
