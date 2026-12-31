/** Reference page content — areas, segments and anonymised project examples. */

export type ReferenceArea = {
  title: string;
  description: string;
  contactService: string;
  imageSrc: string;
};

export type ReferenceExample = {
  id: string;
  title: string;
  operationType: string;
  scope: string;
  output: string;
  text: string;
  tags: readonly string[];
  href: string;
  contactService: string;
  cta: "Fordern Sie ein ähnliches Projekt an" | "Senden Sie Dokumente zur Überprüfung" | "Messung/Studie anfordern";
  documented?: boolean;
};

export const referenceEyebrow = "Ausgewählte Projekte";

export const referenceIntro =
  "An diesen Beispielen sehen Sie, was wir in Industriebetrieben gemessen und welche Studien und Unterlagen wir für Genehmigungen und Betriebsänderungen erstellt haben.";

export const referenceCustomersIntro =
  "Eine Auswahl unserer Kunden aus Industrie, Energiewirtschaft und öffentlichem Sektor.";

export const referenceExamplesHeading = "Projektbeispiele aus der Praxis";

export const referenceAreasHeading = "Referenzen nach Branche und Betriebstyp";

export function getReferenceExamplesById(): Map<string, ReferenceExample> {
  return new Map(referenceExamples.map((example) => [example.id, example]));
}

export const referenceAreas: readonly ReferenceArea[] = [
  {
    title: "Industrie und Automobil",
    description:
      "Wir messen Emissionen, die Belastung am Arbeitsplatz sowie Anlagengeräusche. Bei Produktionsänderungen erstellen wir die erforderlichen Fachunterlagen.",
    contactService: "Měření emisí",
    imageSrc: "/hero/provozy/automotive.webp"
  },
  {
    title: "Energie, Kesselanlagen und Kraft-Wärme-Kopplung",
    description:
      "Emissionsmessungen an Kesselanlagen und Blockheizkraftwerken, Ausbreitungsstudien, Betriebsgenehmigungen, ISPOP und Betriebsregeln.",
    contactService: "Měření emisí",
    imageSrc: "/hero/provozy/kotelny.webp"
  },
  {
    title: "Lackierereien und Oberflächenbehandlung",
    description:
      "VOC/TOC- und Partikelmessungen, neue Abgaskamine, UVP, Ausbreitungsstudien und unterstützende Dokumentation für die Zulassung von Lacktechnologien.",
    contactService: "Měření emisí",
    imageSrc: "/hero/provozy/lakovny.webp"
  },
  {
    title: "Landwirtschaft und Biogas",
    description:
      "Emissionsmessungen von Biogasanlagen, UVP und Scoping, Ausbreitungsstudien, Betriebsregeln und unterstützende Dokumentation für landwirtschaftliche Standorte.",
    contactService: "Rozptylové studie",
    imageSrc: "/hero/provozy/bioplyn-biometan.webp"
  },
  {
    title: "Abfall, Recycling und Deponien",
    description:
      "Ausbreitungs- und Lärmstudien, Gutachten, UVP, Betriebsvorschriften und Kapazitätsänderungen bei Abfallentsorgungsanlagen.",
    contactService: "Rozptylové studie",
    imageSrc: "/hero/provozy/odpady-recyklace.webp"
  },
  {
    title: "Bau und Infrastruktur",
    description:
      "Wir beurteilen Geräusche von Lüftungsanlagen und anderen technischen Einrichtungen. Je nach Vorhaben erstellen wir eine Lärmstudie oder messen den Lärm für die Bauabnahme.",
    contactService: "Měření hluku a akustika",
    imageSrc: "/hero/provozy/stavebni-zamery.webp"
  },
  {
    title: "Öffentlicher Sektor und Gesundheitswesen",
    description:
      "Lärm- und Ausbreitungsbewertung, Arbeitsplatzmessungen, unterstützende Dokumentation für öffentliche Gebäude und Betriebe.",
    contactService: "Měření hluku a akustika",
    imageSrc: "/hero/provozy/verejne-budovy.webp"
  },
  {
    title: "Planer, Investoren und UVP",
    description:
      "Koordination von Messungen, Studien und technischen Anhängen für UVP, Betriebsgenehmigungen und Kommunikation mit Behörden.",
    contactService: "EIA a oznámení záměru",
    imageSrc: "/hero/provozy/odborne-posudky-povoleni.webp"
  }
] as const;

/** Selection of 16 anonymised examples for the website (from internal records). */
export const referenceExamples: readonly ReferenceExample[] = [
  {
    id: "kovovyroba-vibrace",
    title: "Hand-Arm-Vibrationen in der Metallverarbeitung",
    operationType: "Metallbetrieb mit handgeführten Maschinen",
    scope: "Hand-Arm-Vibrationen bei fünf Tätigkeiten mit motorbetriebenen Werkzeugen",
    output: "Messbericht mit Bewertung der Vibrationen zur Einstufung der Tätigkeiten.",
    text: "Wir erfassten bei fünf Tätigkeiten die Hand-Arm-Vibrationen beim Einsatz von motorbetriebenen Werkzeugen. Im Bericht ordneten wir die Messwerte den Tätigkeiten zu.",
    tags: ["Vibrationen","Tätigkeitseinstufung"],
    href: "/sluzby/mereni-vibraci",
    contactService: "Měření vibrací",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "osvetleni-hala-kolaudace",
    title: "Produktionshalle vor dem Maschineneinbau",
    operationType: "Südböhmen, 2015",
    scope: "Beleuchtung vor der Montage",
    output: "Messbericht zur künstlichen Beleuchtung für die Nutzungsfreigabe.",
    text: "Die Schweißmaschinen waren noch nicht installiert. Anhand der Pläne und in Absprache mit der Betriebsleitung ermittelten wir die künftigen Bedienplätze und maßen dort die künstliche Beleuchtung.",
    tags: ["Beleuchtung","Nutzungsfreigabe"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "osvetleni-prodejna-tisku",
    title: "Zeitschriftenladen mit Verkaufstheke",
    operationType: "Südböhmen, 2024",
    scope: "Arbeitsplätze und Durchgänge",
    output: "Bericht mit getrennter Beurteilung von Arbeitsplätzen und Durchgängen.",
    text: "Vor der Nutzungsfreigabe maßen wir die Beleuchtung an der Theke auf Höhe der Arbeitsfläche und in den Durchgängen knapp über dem Boden.",
    tags: ["Beleuchtung","Einzelhandel"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "osvetleni-samoobsluha",
    title: "Lebensmittelmarkt beim Regalaufbau",
    operationType: "Region Vysočina, 2026",
    scope: "Verkaufsfläche während der Einrichtung",
    output: "Beurteilung der Verkaufsfläche zum Zeitpunkt der Messung.",
    text: "Die Leuchten waren bereits in Betrieb, die endgültige Anordnung der Regale stand noch aus. Für die Nutzungsfreigabe maßen wir nach Einbruch der Dunkelheit die Beleuchtungsstärke an 101 Punkten.",
    tags: ["Beleuchtung","Nutzungsfreigabe"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "osvetleni-vyroba-sklady",
    title: "Beleuchtung in Produktion und Lager",
    operationType: "Produktion und Lagerung, 2025",
    scope: "Beleuchtungsstärke und Gleichmäßigkeit",
    output: "Bericht mit Bewertung der einzelnen Bereiche.",
    text: "In vier Produktions- und Lagerhallen prüften wir nach Sonnenuntergang Beleuchtungsstärke und Gleichmäßigkeit. Der Betrieb wurde eingeschränkt, damit Personen und Transportgeräte die Messpunkte nicht verschatteten.",
    tags: ["Beleuchtung","Lager"],
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "lesni-provoz-hluk-vibrace",
    title: "Lärm und Vibrationen in der Forstwirtschaft",
    operationType: "Südböhmen, 2026",
    scope: "Holzeinschlag und Holzumschlag",
    output: "Getrennte Berichte zu Arbeitsplatzlärm und Vibrationen.",
    text: "Beim Waldarbeiter maßen wir Hand-Arm-Vibrationen an der Motorsäge, beim Radladerfahrer Ganzkörperschwingungen am Sitz. Bei beiden erfassten wir außerdem den Lärm während der üblichen Arbeit.",
    tags: ["Tätigkeitseinstufung","Vibrationen","Lärm"],
    href: "/sluzby/mereni-vibraci",
    contactService: "Měření vibrací",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "hluk-cerpaci-stanice",
    title: "Tankstelle an einer stark befahrenen Straße",
    operationType: "Tankstelle, 2025",
    scope: "Lüftungsgeräusche und Straßenverkehr",
    output: "Ergebnisse je Messpunkt und Betriebszustand der Lüftung.",
    text: "Um Straßenverkehr und Lüftungsgeräusche zu unterscheiden, maßen wir an acht Punkten entlang der Grundstücksgrenze. Die Messungen erfolgten tags und nachts bei ein- und ausgeschalteter Lüftung.",
    tags: ["Umgebungslärm","Lüftung"],
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "terenni-upravy-studie",
    title: "Lärm und Staub bei Materialanlieferungen",
    operationType: "Erdarbeiten",
    scope: "Anlieferung, Verteilung und Verdichtung",
    output: "Schalluntersuchung und Ausbreitungsrechnung für dasselbe Vorhaben.",
    text: "Wir verglichen zwei Arbeitsbereiche im Schallmodell für den Transport, die Verteilung und die Verdichtung von Material. Die Ausbreitungsrechnung erfasste Staub bei üblichen und maximal erwarteten Anlieferungen.",
    tags: ["Schalluntersuchung","Ausbreitungsrechnung"],
    href: "/sluzby/hlukove-studie",
    contactService: "Hlukové studie",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "rozptyl-recyklace",
    title: "Recyclingzentrum in Südböhmen, 2025",
    operationType: "Recyclinganlage in einem Steinbruch",
    scope: "Brechen, Sieben und Transport",
    output: "Ausbreitungsrechnung und Fachgutachten zur Genehmigung.",
    text: "Für die geplante Anlage im Steinbruch berücksichtigten wir das Brechen und Sieben des Materials, den Umschlag und den zugehörigen Verkehr.",
    tags: ["Ausbreitungsrechnung","Fachgutachten","Recycling"],
    href: "/sluzby/rozptylove-studie",
    contactService: "Rozptylové studie",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "ippc-bioodpad",
    title: "Integrierte Genehmigung für Bioabfälle",
    operationType: "Bioabfallbehandlungsanlage",
    scope: "IPPC-Antrag",
    output: "Antrag mit Übersicht der fachlichen Anlagen.",
    text: "Wir erstellten den Antrag auf integrierte Genehmigung mit Verfahrensbeschreibung und ergänzenden Fachunterlagen.",
    tags: ["IPPC","Abfälle"],
    href: "/sluzby/ippc-integrovana-povoleni",
    contactService: "IPPC",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "ippc-skladka",
    title: "Änderung der Deponiegenehmigung",
    operationType: "Deponie",
    scope: "Änderung der integrierten Genehmigung",
    output: "Änderungsantrag mit ergänzenden Unterlagen.",
    text: "Im Antrag auf Änderung der integrierten Genehmigung beschrieben wir die Anlage, die Betriebsbedingungen und die Auswirkungen auf die Umwelt.",
    tags: ["IPPC","Abfälle"],
    href: "/sluzby/ippc-integrovana-povoleni",
    contactService: "IPPC",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "bezpecnostni-listy-smesi",
    title: "Sicherheitsdatenblätter für Baustoffe",
    operationType: "Baustoffgemische",
    scope: "Fugenmasse und Schamottemörtel",
    output: "Ein Sicherheitsdatenblatt je Gemisch.",
    text: "Wir erstellten Sicherheitsdatenblätter für Fugenmasse und Schamottemörtel mit Angaben zu Verwendung, Handhabung und Lagerung.",
    tags: ["Sicherheitsdatenblätter","Chemikalien"],
    href: "/sluzby/bezpecnostni-listy",
    contactService: "Bezpečnostní listy",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "chemie-lepidla",
    title: "Klebstoffe in der Holzverarbeitung",
    operationType: "Holzverarbeitender Betrieb",
    scope: "Prüfung der Sicherheitsdatenblätter",
    output: "Schriftliche Bewertung mit Empfehlungen für den Betrieb.",
    text: "Wir prüften die Sicherheitsdatenblätter der Klebstoffe im Hinblick auf Handhabung und Arbeitsbedingungen und gaben Empfehlungen zur Auswahl der Gemische.",
    tags: ["Chemikalien","Sicherheitsdatenblätter"],
    href: "/sluzby/chemicke-latky",
    contactService: "Chemické látky",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "ispop-kotelna-obce",
    title: "ISPOP für ein kommunales Biomasseheizwerk",
    operationType: "Kommunales Heizwerk",
    scope: "Jährliche Betriebsdaten",
    output: "Jahresmeldung und Eingangsbestätigung aus ISPOP.",
    text: "Wir stellten die zusammenfassenden Betriebsdaten des Heizwerks zusammen, reichten die Meldung über ISPOP ein und übergaben die Eingangsbestätigung.",
    tags: ["ISPOP","Heizwerke"],
    href: "/sluzby/ispop",
    contactService: "ISPOP",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "eia-recyklace-kovu",
    title: "Projektanzeige für Metallrecycling",
    operationType: "Anlage zur Metallverwertung",
    scope: "Thermische Behandlung von Metallrezyklat",
    output: "Aktualisierte UVP-Projektanzeige.",
    text: "Wir aktualisierten die Projektanzeige für die thermische Behandlung von Metallrezyklat. Sie beschreibt das Verfahren, die Auswirkungen auf die Umgebung und den Umgang mit den Stellungnahmen zur ursprünglichen Fassung.",
    tags: ["UVP","Recycling"],
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "lakovna-diisokyanaty",
    title: "Arbeitsplatzluft in der Lackiererei",
    operationType: "Industrielackiererei",
    scope: "Probenahme bei der Verarbeitung von Zweikomponentenlacken",
    output: "Messbericht zur Arbeitsplatzluft.",
    text: "Im laufenden Betrieb nahmen wir bei Arbeiten mit Zweikomponentenlacken Luftproben zur Bestimmung von Diisocyanaten und organischen Stoffen.",
    tags: ["Diisocyanate","Arbeitsumgebung"],
    href: "/sluzby/mereni-diisokyanatu",
    contactService: "Měření pracovního prostředí",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "povoleni-motorgenerator",
    title: "Betriebsgenehmigung für ein Dieselaggregat",
    operationType: "Stromaggregat im Werk",
    scope: "Änderung der Betriebsgenehmigung",
    output: "Fachgutachten und Änderungsantrag.",
    text: "Für ein neues Dieselaggregat in einem Industriewerk erstellten wir das Fachgutachten und den Antrag auf Änderung der Betriebsgenehmigung.",
    tags: ["Betriebsgenehmigung","Fachgutachten"],
    href: "/sluzby/povoleni-provozu",
    contactService: "Odborné posudky",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "lak-automotive-emise",
    title: "Lackierkabinen – TOC-Emissionsmessungen",
    operationType: "Nasslackiererei für industrielle Bauteile",
    scope: "TOC und lufttechnische Parameter an fünf Abluftöffnungen der Lackierkabinen",
    output: "Emissionsmessbericht für fünf Lackierkabinen.",
    text: "Wir haben die Emissionen an fünf Abluftöffnungen einer Nasslackiererei gemessen. Der Bericht dokumentiert TOC-Ergebnisse und lufttechnische Parameter jeder Abluftöffnung.",
    tags: ["Emissionen", "TOC", "Lackiererei"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "bps-emise",
    title: "Biogasanlage – Emissionen aus der Kraft-Wärme-Kopplung",
    operationType: "Biogasanlage / Blockheizkraftwerk",
    scope: "Emissionsmessung an einem Blockheizkraftwerk im stationären Betrieb",
    output: "Emissionsmessbericht für das Blockheizkraftwerk.",
    text: "Wir haben die Emissionen eines Blockheizkraftwerks einer Biogasanlage im stationären Betrieb gemessen. Die Ergebnisse wurden in einem Emissionsmessbericht dokumentiert.",
    tags: ["Emissionen", "Kraft-Wärme-Kopplung"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Messung/Studie anfordern",
    documented: true
  },
  {
    id: "bps-serie-emise",
    title: "Biogasanlage – zwei Blockheizkraftwerke",
    operationType: "Biogasanlage mit zwei Blockheizkraftwerken",
    scope: "Emissionsmessungen an zwei Blockheizkraftwerken einer Biogasanlage",
    output: "Emissionsmessbericht für beide Blockheizkraftwerke.",
    text: "Wir haben die Emissionen von zwei Blockheizkraftwerken einer Biogasanlage gemessen. Die Ergebnisse beider Quellen wurden in einem Bericht dokumentiert.",
    tags: ["Emissionen", "Biogas"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "plyn-kotelna-emise",
    title: "Zentrale Kesselanlage – Biomasseemissionen",
    operationType: "zentrale Kesselanlage mit zwei Biomassekesseln",
    scope: "Emissionsmessungen an zwei Kesseln für Holzbiomasse",
    output: "Emissionsmessbericht für beide Biomassekessel.",
    text: "Wir haben die Emissionen von zwei Holzbiomassekesseln einer zentralen Kesselanlage gemessen. Der Bericht dokumentiert die Ergebnisse beider Kessel.",
    tags: ["Emissionen", "Biomasse"],
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Messung/Studie anfordern",
    documented: true
  },
  {
    id: "hala-pp",
    title: "Automobilproduktion – Arbeitsplatzumgebung",
    operationType: "Produktionsanlage mit Montagelinien, Gießerei und Formenwartung",
    scope: "Lärm, Mikroklima und organische Stoffe an ausgewählten Arbeitsplätzen",
    output: "Separate Berichte zu Lärm-, Mikroklima- und Arbeitsplatzluftmessungen.",
    text: "In der Automobilproduktion haben wir Arbeitsplatzlärm, mikroklimatische Bedingungen und organische Stoffe gemessen. Die Ergebnisse wurden in separaten Berichten dokumentiert.",
    tags: ["Arbeitsplatzumgebung", "Mikroklima", "Lärm"],
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "svarovna-pp",
    title: "Schweißerei – Lärm am Arbeitsplatz",
    operationType: "Schweißerei / Metallverarbeitungsbetrieb",
    scope: "Lärmmessung für die Tätigkeit als Schweißer",
    output: "Mess- und Bewertungsbericht zum Lärm für die Arbeitskategorisierung.",
    text: "Wir haben den Lärm für die Tätigkeit eines Schweißers in einem Metallverarbeitungsbetrieb gemessen. Die Ergebnisse wurden für die Arbeitskategorisierung dokumentiert.",
    tags: ["Lärm", "Arbeitskategorisierung"],
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Fordern Sie ein ähnliches Projekt an",
    documented: true
  },
  {
    id: "tcp-hluk",
    title: "Wärmepumpe — Lärm in der Umgebung",
    operationType: "Bau technischer Anlagen",
    scope: "Außenlärm in einem geschützten Bereich",
    output: "Bericht zur Messung und Bewertung des Lärms der Außeneinheit.",
    text: "Wir haben den Lärm während des Betriebs der Außeneinheit einer Wärmepumpe im geschützten Außenbereich gemessen. Die Ergebnisse und Bewertung wurden in einem Bericht dokumentiert.",
    tags: ["Lärm", "Hygienebehörde"],
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Messung/Studie anfordern",
    documented: true
  },
  {
    id: "vzt-hluk-studie",
    title: "HVAC – Lärmstudie",
    operationType: "HLK-/Prozessausrüstung",
    scope: "Berechnung oder Messung von Technologielärm",
    output: "Belege für die Belegungsgenehmigung, regionale Hygienestation oder Baubehörde",
    text: "Wir haben eine Lärmbewertung der Technologie im Verhältnis zu den nächstgelegenen Gebäuden erstellt. Die Dokumentation unterstützte die Belegungsgenehmigung und Gespräche mit den Behörden.",
    tags: ["Lärm", "Hygienebehörde", "HLK"],
    href: "/sluzby/hlukove-studie",
    contactService: "Hlukové studie",
    cta: "Messung/Studie anfordern"
  },
  {
    id: "rozptyl-kotelna",
    title: "Neue Gaskesselanlage – Ausbreitungsstudie",
    operationType: "Lebensmittel-/Industriebetrieb",
    scope: "mehrere Gaskessel, Abgaskamine, Immissionsbeiträge",
    output: "Ausbreitungsstudie für das Genehmigungsverfahren",
    text: "Für eine neue Kesselanlage haben wir eine Ausbreitungsstudie mit Immissionsbeiträgen in die Umgebung erstellt. Eingaben: Abgaskamine, Betriebsmodus und Quellenparameter.",
    tags: ["Ausbreitung", "Landesamt", "UVP"],
    href: "/sluzby/rozptylove-studie",
    contactService: "Rozptylové studie",
    cta: "Messung/Studie anfordern"
  },
  {
    id: "kompost-studie",
    title: "Kompostierungsanlage – Gutachten, Ausbreitung und Lärm",
    operationType: "Kompostierungsanlage / Abfallbehandlungsanlage",
    scope: "Gutachten, Ausbreitungsstudie, Lärmstudie",
    output: "Satz unterstützender Unterlagen für das Genehmigungsverfahren",
    text: "Für eine Abfallentsorgungsanlage haben wir ein Gutachten, eine Ausbreitungsstudie und eine Lärmstudie kombiniert. Die Ergebnisse gingen in ein einziges Genehmigungsverfahren ein.",
    tags: ["Ausbreitung", "Lärm", "UVP", "Landesamt"],
    href: "/sluzby/odborne-posudky",
    contactService: "Odborné posudky",
    cta: "Messung/Studie anfordern"
  },
  {
    id: "eia-lak",
    title: "Blechlackiererei – EIA",
    operationType: "Lackiererei / Oberflächenbehandlung",
    scope: "UVP, Technologie, Emissionen, Betriebsmodus",
    output: "Projektanmeldung und Anhänge für das Genehmigungsverfahren",
    text: "Wir erstellten eine Umweltverträglichkeitsprüfung (UVP) und technische Anhänge für eine Blechlackiererei, einschließlich Emissionsangaben und Betriebsbedingungen.",
    tags: ["UVP", "Emissionen", "Landesamt"],
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Messung/Studie anfordern"
  },
  {
    id: "slevarna-eia",
    title: "Gießerei – Modernisierung und UVP",
    operationType: "Gießerei / Metallproduktion",
    scope: "UVP, Gutachten, Ausbreitungsstudie, Lärmstudie",
    output: "umfassende Sammlung von Genehmigungsunterlagen",
    text: "Für die Modernisierung der Gießerei haben wir UVP, Gutachten, Streuung und Lärm in einer einzigen Dokumentation für den Technologiewechsel zusammengefasst.",
    tags: ["UVP", "Ausbreitung", "Lärm", "Landesamt"],
    href: "/sluzby/eia-posudky-poradenstvi",
    contactService: "EIA a oznámení záměru",
    cta: "Messung/Studie anfordern"
  },
  {
    id: "provozni-rad-odpady",
    title: "Aktualisierte Betriebsordnung für Prüföfen",
    operationType: "Brandprüfstelle",
    scope: "Aktualisierung der Betriebsordnung zum Schutz der Luft",
    output: "Aktualisierte Betriebsordnung der Luftverschmutzungsquelle.",
    text: "Wir aktualisierten die Betriebsordnung einer Brandprüfstelle mit Prüföfen. Das Dokument beschreibt die Technologie, die Betriebsaufzeichnungen und das Vorgehen bei außergewöhnlichen Betriebszuständen.",
    tags: ["Betriebsordnung", "Luft"],
    documented: true,
    href: "/sluzby/provozni-rady",
    contactService: "Provozní řády",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "ispop-vice",
    title: "ISPOP-Meldung für einen Industriestandort",
    operationType: "Industriestandort mit Kesselanlagen und Oberflächenbehandlung",
    scope: "jährliche Betriebsaufzeichnungen und Einreichung bei ISPOP",
    output: "Jahresmeldung und Bestätigung der Einreichung.",
    text: "Wir erstellten die jährlichen Betriebsaufzeichnungen der Kesselanlagen und Oberflächenbehandlung und reichten die Meldung bei ISPOP ein. Eine Systembestätigung dokumentiert die Einreichung.",
    tags: ["ISPOP", "Luft"],
    documented: true,
    href: "/sluzby/ispop",
    contactService: "ISPOP",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "ghg-overovani",
    title: "Prüfung von Energiedaten und Treibhausgasberechnungen",
    operationType: "Produktionsunternehmen",
    scope: "Prüfung von Energiedaten und zugehörigen Emissionsberechnungen",
    output: "Berechnungsdatei und schriftliche Erläuterung der Datenkorrekturen.",
    text: "Wir prüften Energiedaten und zugehörige Emissionsberechnungen für eingekauften Strom. Die Arbeit umfasste eine Berechnungsdatei und eine Erläuterung der Korrekturen. Dies ist keine akkreditierte EU-ETS-Verifizierung.",
    tags: ["Treibhausgas", "Emissionsdaten"],
    documented: true,
    href: "/sluzby/ghg-overovani",
    contactService: "Treibhausgas",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "hluk-jednotka-zatizeni",
    title: "Geräusche einer Wärmepumpe unter Last",
    operationType: "Wärmepumpe",
    scope: "Geräusche einer Wärmepumpe unter Last",
    output: "Messbericht zum Außengerät.",
    text: "Für die Schallmessung starteten wir das Außengerät mit dem Ziel, die maximale Auslastung zu erreichen. Im Bericht beschrieben wir auch die zeitweise auftretenden Hintergrundgeräusche.",
    tags: ["Schall"],
    documented: true,
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "svarovani-vrtani-brouseni",
    title: "Lärm und Vibrationen bei der Schweißvorbereitung",
    operationType: "Schweißerei",
    scope: "Lärm und Vibrationen bei der Schweißvorbereitung",
    output: "Getrennte Messberichte zu Lärm und Vibrationen.",
    text: "Wir erfassten die Dauer von Bohr- und Schleifarbeiten getrennt vom Schweißen und der Materialvorbereitung. Beim Bohren maßen wir die Vibrationen an jeder Hand einzeln.",
    tags: ["Vibrationen"],
    documented: true,
    href: "/sluzby/mereni-vibraci",
    contactService: "Měření vibrací",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "emise-praskova-lakovna-vyduchy",
    title: "Zwei Abluftauslässe einer Pulverbeschichtungsanlage",
    operationType: "Pulverbeschichtung",
    scope: "Zwei Abluftauslässe einer Pulverbeschichtungsanlage",
    output: "Messbericht mit Ergebnissen für jeden Auslass.",
    text: "An beiden Auslässen bestimmten wir die Summe der Kohlenwasserstoffe. Für jeden Auslass erfassten wir auch Temperatur, Strömungsgeschwindigkeit und relative Feuchte der Abluft.",
    tags: ["Emissionen"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "emise-spaliny-drevni-biomasa",
    title: "Abgaszusammensetzung eines Holzheizkessels",
    operationType: "Heizwerk",
    scope: "Abgaszusammensetzung eines Holzheizkessels",
    output: "Emissionsmessbericht für den Biomassekessel.",
    text: "Wir maßen Kohlenmonoxid, Schwefeldioxid, Stickoxide und Staub. Zusätzlich bestimmten wir den Sauerstoffgehalt und die Strömungsparameter des Abgases.",
    tags: ["Emissionen"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "eia-uprava-bioplynu",
    title: "Umrüstung einer Biogasanlage",
    operationType: "Biomethanproduktion",
    scope: "Umrüstung einer Biogasanlage",
    output: "Vorhabenanzeige zur Anlagenänderung im Rahmen der UVP.",
    text: "In der Vorhabenanzeige beschrieben wir den bisherigen Anlagenbetrieb und die geplante Umrüstung. Wir berücksichtigten die Erzeugung von Biomethan und die Einspeisung in das Gasverteilnetz.",
    tags: ["UVP"],
    documented: true,
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "eia-upravy-staje",
    title: "Modernisierung eines landwirtschaftlichen Betriebs",
    operationType: "Landwirtschaft",
    scope: "Modernisierung eines landwirtschaftlichen Betriebs",
    output: "Vorhabenanzeige im Rahmen der UVP.",
    text: "Für die geplante Modernisierung eines Betriebs erstellten wir eine Vorhabenanzeige. Die Beschreibung umfasste auch den Umbau eines bestehenden Stalls.",
    tags: ["UVP"],
    documented: true,
    href: "/sluzby/eia-oznameni-zameru",
    contactService: "EIA a oznámení záměru",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "mikroklima-kontrola-odlitku",
    title: "Raumklima an Prüfplätzen in einer Gießerei",
    operationType: "Gießerei",
    scope: "Raumklima an Prüfplätzen in einer Gießerei",
    output: "Messbericht zum Raumklima an den Arbeitsplätzen.",
    text: "Wir untersuchten die Bedingungen an Arbeitsplätzen, an denen Beschäftigte Produkte mit Lehren prüfen. Wir ordneten die Plätze den jeweiligen Pressen zu und beschrieben die Bedingungen im Pausenraum.",
    tags: ["Raumklima"],
    documented: true,
    href: "/sluzby/mereni-mikroklimatu",
    contactService: "Měření mikroklimatu",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "osvetleni-uceben",
    title: "Beleuchtung der Klassenräume in einem Schulanbau",
    operationType: "Schulgebäude",
    scope: "Beleuchtung der Klassenräume in einem Schulanbau",
    output: "Messbericht zur Beleuchtung der Klassenräume.",
    text: "Wir maßen die Beleuchtung bei gleichzeitigem Tageslicht und elektrischer Beleuchtung. Wir unterschieden zwischen Arbeitsflächen und Tafeln, für die eigene Leuchten vorgesehen waren.",
    tags: ["Beleuchtung"],
    documented: true,
    href: "/sluzby/mereni-osvetleni",
    contactService: "Měření osvětlení",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "emise-tryskaci-zarizeni",
    title: "Staub in der Abluft einer Strahlanlage",
    operationType: "Strahlanlage",
    scope: "Staub in der Abluft einer Strahlanlage",
    output: "Emissionsmessbericht für die Strahlanlage.",
    text: "Wir bestimmten den Staubgehalt in der Abluft einer Strahlanlage. Am selben Auslass erfassten wir Temperatur, Strömungsgeschwindigkeit und relative Luftfeuchte.",
    tags: ["Emissionen"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "skoleni-chemie-smesi",
    title: "Kennzeichnung und Lagerung von Gemischen",
    operationType: "Wiederholungsschulung",
    scope: "Kennzeichnung und Lagerung von Gemischen",
    output: "Schulungsplan und Wissenstest.",
    text: "Für eine betriebliche Schulung erarbeiteten wir Beispiele zum Umgang mit Stoffen und Gemischen. Der Lehrplan umfasste die Aktualisierung von Sicherheitsdatenblättern, die Kennzeichnung von Gebinden und die Lagerung.",
    tags: ["Schulung"],
    documented: true,
    href: "/sluzby/skoleni-chemicke-legislativy",
    contactService: "Školení chemického zákona / chemické legislativy",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "denni-svetlo-vystavba",
    title: "Tageslicht vor und nach einem Bauvorhaben",
    operationType: "Bauplanung",
    scope: "Tageslicht vor und nach einem Bauvorhaben",
    output: "Tageslichtstudie mit Vergleich beider Varianten.",
    text: "Wir berechneten die Tageslichtquotienten in zwei Räumen und verglichen den Bestand mit dem modellierten Zustand nach Fertigstellung des Bauvorhabens.",
    tags: ["Tageslicht"],
    documented: true,
    href: "/sluzby/vypocty-osvetleni",
    contactService: "Výpočty osvětlení",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "nepruzvucnost-strop-garaz",
    title: "Orientierende Messung der Luftschalldämmung einer Garagendecke",
    operationType: "Wohngebäude",
    scope: "Orientierende Messung der Luftschalldämmung einer Garagendecke",
    output: "Bericht zur orientierenden Messung außerhalb des Akkreditierungsumfangs.",
    text: "Wir untersuchten die Luftschalldämmung zwischen einer Garage und ausgewählten Wohnräumen darüber. Die orientierende Messung lag außerhalb des Akkreditierungsumfangs.",
    tags: ["Bauakustik"],
    documented: true,
    href: "/sluzby/akusticke-posudky",
    contactService: "Měření hluku a akustika",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "hluk-predavaci-stanice",
    title: "Geräusche der Wärmeübergabestation vor der Bauabnahme",
    operationType: "Gebäudeheizung",
    scope: "Geräusche der Wärmeübergabestation vor der Bauabnahme",
    output: "Messbericht zu den Betriebsgeräuschen der Wärmeübergabestation.",
    text: "Für die Bauabnahme maßen wir in einem schutzbedürftigen Innenraum die Geräusche der Wärmeübergabestation während des Betriebs.",
    tags: ["Lärm"],
    documented: true,
    href: "/sluzby/mereni-hluku",
    contactService: "Měření hluku a akustika",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "tepelna-zatez-obsluha",
    title: "Thermische Bedingungen an Trockentrommeln",
    operationType: "Produktion",
    scope: "Thermische Bedingungen an Trockentrommeln",
    output: "Messbericht zum Raumklima und zu den Tätigkeiten während der Schicht.",
    text: "Am Bedienplatz der Trockentrommeln maßen wir die Temperatur in verschiedenen Höhen über dem Boden. Für die Beurteilung der Wärmebelastung erfassten wir auch die Dauer der Tätigkeiten und die Arbeitskleidung.",
    tags: ["Wärmebelastung"],
    documented: true,
    href: "/sluzby/mereni-tepelna-chladova-zatez",
    contactService: "Měření tepelné a chladové zátěže",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "kovy-svarecske-dymy",
    title: "Metalle im Schweißrauch",
    operationType: "Schweißerei",
    scope: "Metalle im Schweißrauch",
    output: "Bericht zur Probenahme und Analyse der Luft an den einzelnen Arbeitsplätzen.",
    text: "Wir erfassten MAG- und WIG-Schweißer sowie die Bedienperson eines Schweißroboters, die selbst nicht schweißte. In den Luftproben untersuchten wir den Metallgehalt des Schweißrauchs.",
    tags: ["Metalle"],
    documented: true,
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "prasnost-vyrobni-ukony",
    title: "Personengetragene Staubmessung bei einzelnen Arbeitsschritten",
    operationType: "Fertigung",
    scope: "Personengetragene Staubmessung bei einzelnen Arbeitsschritten",
    output: "Messbericht zur Staubkonzentration nach Tätigkeit.",
    text: "Bei ausgewählten Tätigkeiten erfassten wir die einatembare Aerosolfraktion mit personengetragenen Probenehmern. Wir ordneten die Ergebnisse den einzelnen Arbeitsschritten zu.",
    tags: ["Staub"],
    documented: true,
    href: "/sluzby/pracovni-prostredi",
    contactService: "Měření pracovního prostředí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "natery-listy-odbery",
    title: "Von Sicherheitsdatenblättern zur Probenahme in der Lackiererei",
    operationType: "Oberflächenbehandlung",
    scope: "Von Sicherheitsdatenblättern zur Probenahme in der Lackiererei",
    output: "Stoffübersicht und Ergebnisse der personengetragenen Probenahme.",
    text: "Für die Auswahl der zu messenden Stoffe verglichen wir Sicherheitsdatenblätter mit den Etiketten der eingesetzten Produkte. Wir berücksichtigten auch organische Lösemittel aus den Beschichtungsstoffen.",
    tags: ["Gefahrstoffe"],
    documented: true,
    href: "/sluzby/chemicke-latky",
    contactService: "Chemické látky v provozu",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "provozni-rad-praskova-lakovna",
    title: "Vorgehen bei Störungen in der Pulverbeschichtung",
    operationType: "Pulverbeschichtung",
    scope: "Vorgehen bei Störungen in der Pulverbeschichtung",
    output: "Betriebsordnung mit Maßnahmen bei Betriebsstörungen.",
    text: "Für eine Pulverbeschichtungsanlage erstellten wir eine Betriebsordnung zur Luftreinhaltung. Wir beschrieben den Umgang mit Störungen und Unfällen, die Meldung und die Abschätzung der Emissionen bei Störungen.",
    tags: ["Betriebsordnung"],
    documented: true,
    href: "/sluzby/provozni-rady",
    contactService: "Provozní řády",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "emise-kogenerace-bioplyn",
    title: "Emissionen eines Biogas-Blockheizkraftwerks",
    operationType: "Biogasanlage",
    scope: "Emissionen eines Biogas-Blockheizkraftwerks",
    output: "Emissionsmessbericht für das Blockheizkraftwerk.",
    text: "Im Abgas des Blockheizkraftwerks maßen wir Kohlenmonoxid und Stickstoffoxide. Zusätzlich bestimmten wir den Sauerstoffgehalt und die Strömungsparameter des Abgases.",
    tags: ["Emissionen"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "emise-rozprachova-susarna",
    title: "Staub in der Abluft eines Sprühtrockners",
    operationType: "Keramikproduktion",
    scope: "Staub in der Abluft eines Sprühtrockners",
    output: "Emissionsmessbericht mit gravimetrischer Staubbestimmung.",
    text: "Beim Sprühtrocknen einer keramischen Suspension nahmen wir am Abluftauslass Staubproben. Wir sammelten die Partikel auf einem Filter und bestimmten ihre Masse durch Wägung.",
    tags: ["Emissionen"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "emise-odsavani-pilnice",
    title: "Staubemissionen der Absaugung im Sägewerk",
    operationType: "Sägewerk",
    scope: "Staubemissionen der Absaugung im Sägewerk",
    output: "Staubmessbericht mit Angaben zum Betrieb während der Probenahme.",
    text: "Am Auslass der Maschinenabsaugung im Sägewerk maßen wir Staubemissionen. Wir hielten fest, welche Maschinen während der Probenahme in Betrieb waren.",
    tags: ["Emissionen"],
    documented: true,
    href: "/sluzby/mereni-emisi",
    contactService: "Měření emisí",
    cta: "Fordern Sie ein ähnliches Projekt an"
  },
  {
    id: "zjistovaci-zemedelstvi",
    title: "Landwirtschaftlicher Standort – Scoping-Verfahren",
    operationType: "landwirtschaftlicher Standort",
    scope: "UVP / Scoping, betrieblicher und räumlicher Kontext",
    output: "Projektbenachrichtigung",
    text: "Wir haben unterstützende Unterlagen für die Rahmenplanung bei der Modernisierung der Rinderhaltung erstellt, einschließlich Kapazität und Auswirkungen auf die Umgebung.",
    tags: ["UVP", "Landesamt"],
    href: "/sluzby/zjistovaci-rizeni-eia",
    contactService: "EIA a oznámení záměru",
    cta: "Messung/Studie anfordern"
  }
] as const;
