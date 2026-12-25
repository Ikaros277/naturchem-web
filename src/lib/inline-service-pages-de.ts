type InlineServicePage = {
  slug: string;
  contactService?: string;
  title: string;
  intro: string;
  scope: string[];
  whenNeeded: string[];
  practicalSituations: string[];
  docs: string[];
  outputs: string[];
  commonMistakes: string[];
  relatedLinks: { title: string; href: string; description: string }[];
  faqCategoryId: string;
};

export const inlineServicePagesEn: Record<string, InlineServicePage> = {
  "mereni-emisi": {
    slug: "sluzby/mereni-emisi",
    faqCategoryId: "emise",
    title: "Emissionsmessungen in Tschechien",
    intro:
      "Wir messen **Emissionen aus stationären Quellen** wie Heizkesseln, Lackieranlagen und industriellen Abluftanlagen. Sie erhalten einen Messbericht mit den Ergebnissen und ihrer Bewertung anhand der Genehmigungsauflagen.",
    scope: [
      "Wir messen NOx, CO, SO₂, O₂, TOC/VOC, Partikel, HCl, Metalle und andere Bestandteile gemäß Betriebserlaubnis und Auftrag",
      "Wir prüfen die Messstelle am Abgaskanal und berücksichtigen die **Betriebsvorschrift**",
      "Wir stimmen die Vorbereitung und Durchführung der Messung mit dem Betrieb ab",
      "Wir bewerten die Ergebnisse anhand von Grenzwerten, der Genehmigung und etwaigen behördlichen Anfragen"
    ],
    whenNeeded: [
      "Sie benötigen eine einmalige oder wiederkehrende Messung nach der tschechischen Verordnung Nr. 415/2012 Slg. und den Auflagen der Betriebsgenehmigung",
      "Die regionale Behörde, **ČIŽP** oder Inspektionsstelle verlangt eine Messung",
      "Sie ändern Brennstoff, Rohstoff, Technologie oder Quellenkapazität",
      "Sie benötigen Unterlagen für eine **Ausbreitungsstudie**, **UVP**, Gutachten oder Betriebsdokumentation"
    ],
    practicalSituations: [
      "Emissionsmessung in einer Lackiererei nach Technologie- oder Filterwechsel",
      "Kesselemissionsmessung gemäß Betriebserlaubnis",
      "Messung von Blockheizkraftwerken",
      "Messung der Prozessentlüftung vor Genehmigungsänderung",
      "Messung als Dokumentation für ISPOP, Gutachten oder Ausbreitungsstudie",
      "Messung auf Anfrage der regionalen Behörde oder ČIŽP"
    ],
    docs: [
      "Betriebsgenehmigung, Auszug aus der **integrierten Genehmigung** oder Betriebsvorschrift",
      "technische Quellenbeschreibung, Entlüftungs- und Filterdiagramme und aktuelle Betriebsart",
      "Messhistorie oder frühere Berichte (falls verfügbar)",
      "Fotos des Schlots, der Messstelle und der Zugangsbedingungen"
    ],
    outputs: [
      "Emissionsmessbericht mit Methodik und Bewertung anhand von Grenzwerten",
      "Kurzzusammenfassung zur behördlichen Beratung oder Dokumentationsergänzung",
      "Empfehlungen für die nächsten Schritte (Wiederholungsmessung, Technologieanpassung, Folgestudien)"
    ],
    commonMistakes: [
      "Messung im nicht repräsentativen Betrieb (Teillast, atypischer Betrieb, Wartungszustand)",
      "Unklarer Messpunkt oder Inkonsistenz mit Zeichnungen",
      "Fehlende Betriebsdaten zu Kraftstoffen, Materialien oder aktueller Betriebsart",
      "Benachrichtigungsfristen oder Standortbedingungen wurden übersehen"
    ],
    relatedLinks: [
      {
        title: "ISPOP- und Betriebsaufzeichnungen",
        href: "/sluzby/ispop",
        description: "Konsolidierte Betriebsaufzeichnungen, Emissionsdaten und Link zur Jahresberichterstattung."
      },
      {
        title: "Gutachten und Betriebsvorschriften",
        href: "/sluzby/odborne-posudky",
        description: "Technische Bewertung der Quelle, Betriebsgenehmigung und Dokumentationsaktualisierungen."
      },
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        description: "Folgebewertung des Quellenimmissionsbeitrags im Projektumfeld."
      }
    ]
  },
  "mereni-hluku": {
    slug: "sluzby/mereni-hluku",
    faqCategoryId: "hluk",
    title: "Lärmmessungen und Akustik",
    intro:
      "Wir messen den Lärm bestehender Anlagen am Arbeitsplatz und in der Nachbarschaft. Für geplante Anlagen in Tschechien berechnen wir vorab, wie viel Lärm bei den Anwohnern ankommt.",
    scope: [
      "Wir messen LAeq und LAFmax während des normalen Betriebs im Feld",
      "Wir beurteilen Verkehrs- und Techniklärm vor Ort",
      "Wir überprüfen die Wirksamkeit von Lärmschutzmaßnahmen nach deren Umsetzung",
      "Wir messen Lärm von Klimaanlagen, Wärmepumpen und Technikräumen"
    ],
    whenNeeded: [
      "Die **Baugenehmigung** bzw. Nutzungsgenehmigung ist in Bearbeitung",
      "Anwohner haben sich über den Betriebslärm beschwert",
      "Sie benötigen eine **Lärmstudie** für eine **UVP** oder eine Projektänderung",
      "Sie bewerten den Lärm einer Wärmepumpe, Heizungs-, Lüftungs- und Klimatechnik, Kühlung oder eines Industriestandorts"
    ],
    practicalSituations: [
      "Lärmmessung zur Nutzungsgenehmigung oder Nutzungsänderung",
      "Schallgutachten für eine Wärmepumpe, Lüftungs- oder Kälteanlage",
      "Lärmstudie für einen Industriestandort mit Tag- und Nachtbetrieb",
      "Überprüfung einer Lärmbeschwerde durch Technik oder Transport vor Ort",
      "Schallgutachten als Anlage zur UVP oder zum Bauantrag"
    ],
    docs: [
      "Standorte der Lärmquellen und Betriebsplan",
      "bauaufsichtliche bzw. **KHS**-Anforderung",
      "Lage der nächsten Wohngebäude, Verkehrsaufkommen sowie Betriebszeiten am Tag und in der Nacht"
    ],
    outputs: [
      "Lärmmessbericht",
      "akustische Aussage zu Technologien innerhalb eines Gebäudes",
      "**Lärmstudie** mit Maßnahmenempfehlungen"
    ],
    commonMistakes: [
      "Messung zu einem ungeeigneten Zeitpunkt oder ohne Berücksichtigung der Betriebsart",
      "Verwechslung einer Messung im Bestand mit einer Schallprognose für das geplante Vorhaben",
      "Unvollständige Beschreibung der Lärmquellen und des Betriebsplans"
    ],
    relatedLinks: [
      {
        title: "Lärmmessung zur Abnahme",
        href: "/mereni-hluku-ke-kolaudaci",
        description: "Wann eine Lärmstudie genügt und wann die Behörde eine Messung verlangt."
      },
      {
        title: "HVAC, Kühlung und Wärmepumpen",
        href: "/provozy-a-technologie/tepelna-cerpadla-vzt",
        description: "Lärm durch Außengeräte, Technik, Nutzungsgenehmigung und Nachbarschaftsbeschwerden."
      },
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        description: "Nachfolgende Luftqualitätsbewertung für Industrie- und Verkehrsprojekte."
      },
      {
        title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Koordination der Lärmstudie mit anderen Genehmigungsunterlagen."
      }
    ]
  },
  "pracovni-prostredi": {
    slug: "sluzby/pracovni-prostredi",
    faqCategoryId: "pracovni-prostredi",
    title: "Arbeitsplatzmessungen in Tschechien",
    intro:
      "Wir messen die **Exposition am Arbeitsplatz**, etwa gegenüber Staub, Schweißrauch und Lärm. Auch Vibrationen, Beleuchtung und Raumklima prüfen wir im laufenden Betrieb. Der Bericht dient der Einstufung der Tätigkeiten nach Gesundheitsrisiken in Tschechien und als Unterlage für die regionale Hygienebehörde (KHS).",
    scope: [
      "Wir messen Lärm, Staub, Chemikalien, Vibrationen, Mikroklima und Beleuchtung je nach Betriebs- und Schichtplan",
      "Wir beurteilen die Belastung in Schweißereien, Lackierereien, Hallen und Reinräumen",
      "Wir vergleichen die Messwerte mit den Grenzwerten und berücksichtigen die tatsächlichen Arbeitsabläufe",
      "Wir erstellen Messberichte für die **Einstufung der Tätigkeiten**, den **Arbeitsschutz** und die tschechische Hygienebehörde"
    ],
    whenNeeded: [
      "Sie müssen Tätigkeiten erstmals nach Gesundheitsrisiken einstufen oder die Einstufung aktualisieren",
      "**KHS** verlangt eine Messungen am Arbeitsplatz",
      "Sie ändern die Technologie oder die Arbeitsplatzgestaltung",
      "Bauabnahme, internes Arbeitsschutzaudit bzw. Überprüfung der Absaugung und technischer Maßnahmen sind in Bearbeitung"
    ],
    practicalSituations: [
      "Messung der Belastung durch Schweißrauch vor der Neueinstufung der Tätigkeiten",
      "Staubmessung am Arbeitsplatz nach Technik- oder Absaugwechsel",
      "Messung von Gefahrstoffen in der Luft beim Beschichten oder Reinigen",
      "Mikroklima-, Beleuchtungs- oder Vibrationsnachweis für Arbeitssicherheit und KHS",
      "Dokumentation zur Bauabnahme oder Kontrolle durch die Hygienebehörde"
    ],
    docs: [
      "Beschreibung der Arbeitsabläufe und Schichtpläne",
      "**Sicherheitsdatenblätter** der verwendeten Stoffe",
      "Arbeitsplatzlayout und Quellstandorte",
      "Informationen zu Absaugung, Technologie, Schutzausrüstung und Anzahl der exponierten Arbeitnehmer"
    ],
    outputs: [
      "Messberichte mit Auswertung",
      "Dokumentation zur **Einstufung von Tätigkeiten** und zum **Arbeitsschutz**",
      "Empfehlungen für organisatorische und technische Maßnahmen"
    ],
    commonMistakes: [
      "Messung ohne Berücksichtigung von Schichtmustern und tatsächlichen Abläufen",
      "Veraltete Kategorisierung nach Technologiewechsel",
      "Unvollständige Sicherheitsdatenblätter oder Arbeitsplatzbeschreibung"
    ],
    relatedLinks: [
      {
        title: "Vibrationsmessung",
        href: "/sluzby/mereni-vibraci",
        description: "Hand-Arm- und Ganzkörpervibration."
      },
      {
        title: "Beleuchtungsmessung",
        href: "/sluzby/mereni-osvetleni",
        description: "Arbeitsplatz- und künstliche Außenbeleuchtung für KHS und Einstufung von Tätigkeiten."
      },
      {
        title: "Mikroklimamessung",
        href: "/sluzby/mereni-mikroklimatu",
        description: "Temperatur, Luftfeuchtigkeit und Luftbewegung."
      },
      {
        title: "Lärmmessung und Akustik",
        href: "/sluzby/mereni-hluku",
        description: "Lärm am Arbeitsplatz, Nutzungsgenehmigung, HLK- und Technologiequellen."
      },
      {
        title: "Schweißereien und Metallverarbeitung",
        href: "/provozy-a-technologie/svarovny",
        description: "Staub, Metalle, NOx, Ozon, Lärm und lokale Absaugung."
      },
      {
        title: "Lackierereien und Oberflächenbehandlung",
        href: "/provozy-a-technologie/lakovny",
        description: "Chemikalien, VOC, Sicherheitsdatenblätter und Absaugung in Lackieranlagen."
      }
    ]
  },
  "rozptylove-studie": {
    slug: "sluzby/rozptylove-studie",
    faqCategoryId: "studie",
    title: "Ausbreitungsrechnung für Luftschadstoffe",
    intro:
      "Für Bauvorhaben und Betriebsänderungen in Tschechien berechnen wir, wie stark Abgase und Staub die Luft in der Umgebung zusätzlich belasten. Das Gutachten berücksichtigt die Anlagen und den zugehörigen Verkehr.",
    scope: [
      "Wir modellieren den Immissionsbeitrag stationärer Quellen und des Transports vor Ort",
      "Wir bewerten betriebliche Varianten und technische Maßnahmen",
      "Wir beurteilen die Belastung im Bereich der benachbarten Bebauung",
      "Wir erstellen Studien für Kessel, Deponien, Recycling, Biogas, Glashütten und Lackierereien"
    ],
    whenNeeded: [
      "Sie planen ein neues Projekt oder eine Betriebserweiterung",
      "Sie benötigen eine **Ausbreitungsrechnung** für die Behörde oder die Umweltverträglichkeitsprüfung",
      "Sie müssen technische Lösungsvarianten vergleichen",
      "Sie ändern die Quellen-, Kapazitäts-, Kraftstoff-, Transport- oder Emissionsparameter"
    ],
    practicalSituations: [
      "Ausbreitungsstudie für eine neue oder veränderte Luftverschmutzungsquelle",
      "Ausbreitungsstudie für eine Deponie, Recyclinganlage oder Kompostieranlage",
      "Begutachtung eines Kessels, einer Lackiererei, einer Biogasanlage oder einer Glashütte",
      "Vergleich unterschiedlicher Kapazitäten, Brennstoffe, Schornsteinhöhen oder Verkehrsmengen",
      "Studie als Anlage zur UVP, zum Fachgutachten oder zum Genehmigungsantrag"
    ],
    docs: [
      "Quellparameter und Emissionsdaten",
      "Betriebspläne und Transport vor Ort",
      "Projektlayout und Kartendokumentation",
      "Schornsteinhöhe, Rauchgastemperatur und -geschwindigkeit, technische Datenblätter zur Filterung und frühere **Emissionsmessungen**"
    ],
    outputs: [
      "**Ausbreitungsstudie** mit Schlussfolgerungen und Empfehlungen",
      "Variantenvergleich, sofern beauftragt",
      "Unterlagen für Projektwerber, Planungsbüros und Behörden"
    ],
    commonMistakes: [
      "Veraltete Emissionsdaten oder Betriebspläne",
      "Studie ohne Variantenbewertung zur Kapazitätsänderung",
      "Unzureichende Karten- und Transportdokumentation"
    ],
    relatedLinks: [
      {
        title: "Emissionsmessung",
        href: "/sluzby/mereni-emisi",
        description: "Tatsächliche Emissionsdaten für die Quelle, Entlüftungsöffnung oder Technologie."
      },
      {
        title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Verbindung zwischen Ausbreitungsstudie und Screening-Verfahren und Genehmigung."
      },
      {
        title: "Abfall, Deponien und Recycling",
        href: "/provozy-a-technologie/odpady-recyklace",
        description: "Typische Projekte mit Transport, Staub, Immissionen und Kapazitätsänderungen."
      }
    ]
  },
  "eia-posudky-poradenstvi": {
    slug: "sluzby/eia-posudky-poradenstvi",
    contactService: "EIA a oznámení záměru",
    faqCategoryId: "eia",
    title: "Umweltgutachten und Genehmigungen in Tschechien",
    intro:
      "Wir koordinieren **Fachgutachten, Messungen und Betriebsvorschriften** für Ihr Vorhaben. Je nach Auftrag stellen wir die Unterlagen für die Umweltverträglichkeitsprüfung (EIA) oder den Antrag auf eine integrierte Genehmigung (IPPC) zusammen.",
    scope: [
      "Wir koordinieren die **UVP** – Meldung, Prüfungsverfahren, **technische Anhänge**",
      "Wir erstellen Fachgutachten und bereiten Anträge auf **Betriebsgenehmigungen** vor",
      "Wir erstellen Betriebsvorschriften und Anträge auf Änderung der **IPPC**-Genehmigung",
      "Wir überprüfen **ISPOP**, **konsolidierte Aufzeichnungen** und Treibhausgasemissionen"
    ],
    whenNeeded: [
      "Sie planen ein neues Projekt oder eine Kapazitätsänderung",
      "Das **UVP-Prüfungsverfahren** ist im Gange oder Sie ergänzen nach behördlichen Stellungnahmen",
      "Sie ändern die Technik, die Betriebserlaubnis, die **Betriebsvorschrift** oder die **integrierte Genehmigung**",
      "Sie bereiten Ihre Jahresmeldung über **ISPOP** oder einen Bericht zu Treibhausgasemissionen vor"
    ],
    practicalSituations: [
      "EIA-Projektbenachrichtigung wegen Kapazitätsänderung",
      "Fachgutachten zur Luftreinhaltung bei einer Änderung der Anlage oder ihrer Genehmigung",
      "Aktualisierung der Betriebsvorschrift nach Änderungen am Filter oder an der Betriebsweise",
      "Änderungsantrag zur integrierten Genehmigung mit abgestimmten Fachbeiträgen",
      "ISPOP, konsolidierte Betriebsaufzeichnungen oder Treibhausgasberichte verknüpft mit Betriebsdaten"
    ],
    docs: [
      "Projektbeschreibung und Prozessdiagramm",
      "Standortlayout und Transport",
      "bestehende Entscheidungen, Stellungnahmen, **integrierte Genehmigung** oder Betriebserlaubnis",
      "Emissions-, Lärm-, Transport- und Betriebsdaten einschließlich verfügbarer Berichte"
    ],
    outputs: [
      "Gutachten oder technische Stellungnahme",
      "Neue oder überarbeitete Betriebsvorschrift",
      "**UVP**-Projektbenachrichtigung, **IPPC**-, ISPOP- oder GHG-Dokumentation",
      "Strukturierte Reaktion auf Autoritätskommentare"
    ],
    commonMistakes: [
      "Unkoordinierte Lärm- und Ausbreitungsstudien in der UVP",
      "Veraltete Betriebsvorschrift nach Technologiewechsel",
      "Unvollständige Antwort auf Autoritätskommentare"
    ],
    relatedLinks: [
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        description: "Quellen- und Verkehrsimmissionsbeitrag als gemeinsame UVP und Genehmigungsanhang."
      },
      {
        title: "Lärmmessung und Lärmstudien",
        href: "/sluzby/hlukove-studie",
        description: "Lärm durch Technik, Verkehr, Heizungs-, Lüftungs- und Klimatechnik und Industriestandorte."
      },
      {
        title: "Fachgutachten zur Luftreinhaltung",
        href: "/sluzby/odborne-posudky",
        description: "Eigenständige Details zu Expertenbewertungen für Quellen und Genehmigungen."
      }
    ]
  }
};
