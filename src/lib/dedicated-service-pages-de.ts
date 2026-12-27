import type { DedicatedServicePage } from "./dedicated-service-pages";

export const dedicatedServicePagesEn: Record<string, DedicatedServicePage> = {
  "hlukove-studie": {
    slug: "sluzby/hlukove-studie",
    title: "Schallgutachten für Bauvorhaben in Tschechien",
    description:
      "Wir berechnen die Lärmbelastung durch Anlagen, Lüftung und Verkehr für Bauvorhaben in Tschechien und prüfen, wann eine Messung erforderlich ist.",
    intro:
      "Wir berechnen, wie sich der Lärm von Anlagen, Verkehr oder dem gesamten Betriebsgelände auf die Umgebung auswirkt. Liegt Ihnen eine Anforderung der regionalen Hygienebehörde (**KHS**) oder der Baubehörde vor, klären wir mit Ihnen, ob eine **Lärmstudie** oder eine Messung gefragt ist.",
    contactService: "Hlukové studie",
    faqCategoryId: "hluk",
    scope: [
      "Wir erstellen Lärmberechnungen für Technologien, Standorte, Lüftungsanlagen, Wärmepumpen und Verkehr",
      "Wir bewerten Tages- und Nachtbetriebsarten sowie Quellstandortvarianten",
      "Wir bewerten die Ergebnisse anhand von Grenzwerten und geschützten Außenbereichen",
      "Wir schlagen Lärmminderung oder betriebliche Anpassungen vor, wenn eine Grenzwertüberschreitung wahrscheinlich ist"
    ],
    whenNeeded: [
      "Eine neue Lärmquelle wird eingeführt oder die Technologie ändert sich",
      "**KHS**, das Bauamt oder die **UVP** verlangen eine Lärmstudie",
      "Eine **Nutzungsgenehmigung**, eine Nutzungsänderung oder eine Nachbarschaftsbeschwerde ist in Bearbeitung",
      "Sie überprüfen die Wirksamkeit von Lärmschutzmaßnahmen vor der Umsetzung"
    ],
    practicalSituations: [
      "Geräuschstudie für Außenwärmepumpeneinheiten und Lüftungsanlagen",
      "Lärmstudie für einen Industriestandort mit Nachtbetrieb",
      "Bewertung des Verkehrslärms innerhalb eines Standorts oder einer Nebenstraße",
      "Lärmstudie als UVP oder als Anhang zur Projektdokumentation"
    ],
    docs: [
      "Projektlayout und Standorte von Lärmquellen",
      "Projektdokumentation oder technische Datenblätter der Ausrüstung",
      "Betriebsplan für Tages- und Nachtzeiten",
      "Anforderung durch **KHS**, das Bauamt oder die zuständige Behörde"
    ],
    outputs: [
      "**Lärmstudie** mit Berechnung und Bewertung",
      "Vorschlag für Lärmschutz- oder Betriebsmaßnahmen",
      "unterstützende Unterlagen für **KHS**, **Baugenehmigung**, Nutzungsgenehmigung oder UVP"
    ],
    commonMistakes: [
      "Verwechslung einer Lärmstudie mit einer Lärmmessung für ein noch nicht umgesetztes Projekt",
      "Unvollständige Daten zum Nachtbetriebsmodus",
      "Blick auf den gleichzeitigen Betrieb mehrerer Lärmquellen vor Ort"
    ],
    relatedLinks: [
      {
        title: "Lärmmessung und Akustik",
        href: "/sluzby/mereni-hluku",
        description: "Feldmessung und Überprüfung des tatsächlichen Betriebslärms."
      },
      {
        title: "Lärmmessung zur Abnahme",
        href: "/mereni-hluku-ke-kolaudaci",
        description: "Wann eine Lärmstudie genügt und wann die Behörde eine Messung verlangt."
      },
      {
        title: "Lärmstudie oder Lärmmessung?",
        href: "/poradna/kdy-je-potreba-hlukova-studie-a-kdy-mereni-hluku",
        description: "Die praktische Unterscheidung von Studie und Messung nach Zweck und Projektphase."
      },
      {
        title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Eine Lärmstudie ist ein üblicher Anhang für Projekte mit Auswirkungen auf die Nachbarschaft."
      }
    ]
  },
  "odborne-posudky": {
    slug: "sluzby/odborne-posudky",
    title: "Fachgutachten zur Luftreinhaltung",
    description:
      "Fachgutachten für neue Emissionsquellen und Änderungen bestehender Anlagen in Tschechien. Wir werten Messberichte und Genehmigungsauflagen aus.",
    intro:
      "Wir erstellen **Fachgutachten zur Luftreinhaltung** für neue stationäre Emissionsquellen und Änderungen an bestehenden Anlagen. Dabei berücksichtigen wir vorliegende Emissionsmessungen und Auflagen der Betriebsgenehmigung.",
    contactService: "Odborné posudky",
    faqCategoryId: "eia",
    scope: [
      "Wir erstellen Beurteilungen für eine Quelle, einen Technologiewechsel oder eine Kapazitätsänderung",
      "Wir verknüpfen **Emissionsmessungen**, Ausbreitungsstudien und Betriebsvorschriften",
      "Wir bereiten Antworten auf Anfragen der Regionalbehörde oder **ČIŽP** vor",
      "Zusammenfassung für den Investor vor Einreichung eines Betriebsgenehmigungsantrags"
    ],
    whenNeeded: [
      "Sie planen eine neue Quelle oder einen Technologiewechsel",
      "Sie ändern Kapazität, Kraftstoff, Filterung oder Betriebsart",
      "Eine Behörde verlangt im Betriebsgenehmigungsverfahren eine Begutachtung",
      "Sie benötigen eine fachlich fundierte Stellungnahme"
    ],
    practicalSituations: [
      "Gutachten für neue Beschichtungstechnologie",
      "Beurteilung für den Wechsel einer Verbrennungsquelle oder eines Blockheizkraftwerks",
      "Gutachten zur Ergänzung eines Betriebsgenehmigungsantrags",
      "Bewertung des Zusammenhangs zwischen Emissionsmessungen und Ausbreitungsstudien"
    ],
    docs: [
      "technische Beschreibung der Quelle oder Technologie",
      "Projektdokumentation und Site-Layout",
      "Betriebserlaubnis, Bescheid oder behördlicher Antrag",
      "verfügbare Messberichte, Emissionsdaten und Betriebsplan"
    ],
    outputs: [
      "Gutachten oder Gutachten",
      "Zusammenfassung der Dokumentation und Schlussfolgerungen für Verwaltungsverfahren",
      "Empfehlungen für Folgeschritte, Messungen oder Dokumentation"
    ],
    commonMistakes: [
      "Beurteilung der Technik ohne aktuelle Betriebsdaten",
      "Fehlender Link zur Betriebsgenehmigung und Grenzwerten",
      "Unvollständige Dokumentation zu Kaminen, Filterung oder Quellenbetriebsmodus"
    ],
    relatedLinks: [
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        description: "Berechnung der zusätzlichen Schadstoffbelastung in der Umgebung."
      },
      {
        title: "Betriebsvorschriften",
        href: "/sluzby/provozni-rady",
        description: "Betriebsdokumentation für eine Quelle nach Genehmigung oder Betriebsänderung."
      }
    ]
  },
  "provozni-rady": {
    slug: "sluzby/provozni-rady",
    title: "Betriebsvorschriften für Emissionsquellen in Tschechien",
    description:
      "Wir erstellen und aktualisieren Betriebsvorschriften für stationäre Emissionsquellen in Tschechien, etwa nach einem Filterumbau oder Brennstoffwechsel.",
    intro:
      "Wir erstellen die **Betriebsvorschrift** (provozní řád) für Ihre Emissionsquelle oder überarbeiten die vorhandene Fassung, etwa bei einem Filterumbau oder Brennstoffwechsel. Maßgeblich sind der tatsächliche Betrieb, die Genehmigung und die Vorgaben für die Emissionsmessung.",
    contactService: "Provozní řády",
    faqCategoryId: "eia",
    scope: [
      "Wir erstellen eine neue **Betriebsvorschrift** für eine Luftverschmutzungsquelle",
      "Wir aktualisieren nach Technologie-, Stack- oder Notfallverfahrensänderungen",
      "Wir richten uns nach der Betriebserlaubnis und den neuesten **Emissionsmessungen**",
      "Wir überarbeiten auf Anfrage bei der Regionalbehörde oder **ČIŽP**"
    ],
    whenNeeded: [
      "Sie planen eine neue Quelle oder eine Betriebsgenehmigungsänderung",
      "Sie ändern Technologie, Brennstoff, Schornstein oder Abgasreinigungsausrüstung",
      "Die **Betriebsvorschrift** spiegelt nicht mehr den tatsächlichen Betrieb wider",
      "Die regionale Behörde oder **ČIŽP** verlangt eine Überarbeitung der Dokumentation"
    ],
    practicalSituations: [
      "Aktualisierung der Betriebsvorschrift nach Filteraustausch",
      "Betriebsvorschrift für eine Lackieranlage oder Prozessanlage",
      "Ergänzung der Betriebspläne nach Kapazitätsänderung",
      "Abgleich der Dokumentation mit den Ergebnissen der Emissionsmessung"
    ],
    docs: [
      "vorhandene **Betriebsvorschrift** und Betriebserlaubnis",
      "Beschreibung von Technologie, Filterung, Schornsteinen und Notfallzuständen",
      "Emissionsmessberichte und Betriebsaufzeichnungen",
      "Anfrage oder Anforderung einer Behörde"
    ],
    outputs: [
      "**Betriebsvorschrift** bzw. Betriebsvorschriftsupdate",
      "Übersicht über die eingebauten Betriebsbedingungen",
      "Empfehlungen für Folgeaufzeichnungen und Messungen"
    ],
    commonMistakes: [
      "Die Betriebsvorschrift passt nicht mehr zur eingesetzten Technik",
      "Fehlender Link zu gemessenen Schadstoffen und Grenzwerten",
      "Die Dokumentation befasst sich nicht mit Nicht-Standard- oder Notfallzuständen"
    ],
    relatedLinks: [
      {
        title: "Emissionsmessung",
        href: "/sluzby/mereni-emisi",
        description: "Messergebnisse bilden häufig die Grundlage für die Betriebsvorschrift."
      },
      {
        title: "ISPOP: Jahresmeldungen und Betriebsdaten",
        href: "/sluzby/ispop",
        description: "An die Betriebsaufzeichnungen und Berichterstattung schließt sich die Betriebsvorschrift an."
      }
    ]
  },
  "ippc-integrovana-povoleni": {
    slug: "sluzby/ippc-integrovana-povoleni",
    title: "IPPC und integrierte Genehmigungen",
    description:
      "Unterstützende Dokumentation für integrierte Genehmigungen, IPPC-Änderungen und fachmännische Koordination von Messungen, Studien und Betriebsdokumentationen.",
    intro:
      "Wir erstellen den Antrag auf eine **integrierte Genehmigung (IPPC)** oder auf deren Änderung und können ihn für Sie einreichen. Dazu stimmen wir die Fachunterlagen, Messungen und Betriebsdaten aufeinander ab.",
    contactService: "IPPC a integrovaná povolení",
    faqCategoryId: "eia",
    scope: [
      "Wir bereiten die Dokumentation für eine neue **integrierte Genehmigung** oder **IPPC**-Änderung vor",
      "Wir bündeln Messungen, Studien und Betriebsdaten in einem Paket",
      "Wir beschreiben die Änderung im Vergleich zur bestehenden Genehmigung und BVT",
      "Wir ergänzen die Dokumentation nach Anmerkungen der regionalen Behörde"
    ],
    whenNeeded: [
      "Sie planen eine neue **integrierte Genehmigung**",
      "Sie befassen sich mit einer wesentlichen oder nicht wesentlichen **IPPC**-Änderung",
      "Sie ändern Kapazität, Technologie oder Emissionsparameter",
      "Eine Behörde verlangt ergänzende Unterlagen"
    ],
    practicalSituations: [
      "Technologiewechsel in einer Anlage mit integrierter Genehmigung",
      "Ergänzende Messungen und Studien für einen IPPC-Änderungsantrag",
      "Konsolidierung von Betriebsdaten, Emissionsdokumentationen und Aufzeichnungen",
      "Beantwortung von Behördenkommentaren während des Verfahrens"
    ],
    docs: [
      "aktuelle **integrierte Genehmigung** und Beschreibung der Änderung",
      "Projektdokumentation und Prozessdiagramm",
      "Betriebsdaten, Messungen, Bilanzen und Aufzeichnungen",
      "behördliche Anfrage oder Liste der erforderlichen Ergänzungen"
    ],
    outputs: [
      "Expertendokumentation für **IPPC** oder integrierte Genehmigungsänderung",
      "Koordinationsübersicht über Messungen, Studien und Betriebsdaten",
      "Dokumentationsergänzungen für Verwaltungsverfahren"
    ],
    commonMistakes: [
      "Messungen getrennt behandeln und Dokumentation zulassen, ohne gemeinsame Schlussfolgerung",
      "Veraltete Daten zu Kapazität, Betriebsart oder Stacks",
      "Dokumentation ohne klare Unterscheidung zwischen Ist- und Soll-Zustand"
    ],
    relatedLinks: [
      {
        title: "Fachgutachten zur Luftreinhaltung",
        href: "/sluzby/odborne-posudky",
        description: "Technische Bewertung von Quellen- und Anlagenänderungen."
      },
      {
        title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Bei größeren Änderungen kann IPPC dem EIA-Prozess folgen."
      }
    ]
  },
  "eia-oznameni-zameru": {
    slug: "sluzby/eia-oznameni-zameru",
    title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
    description:
      "UVP-Projektanmeldung, Gutachteranhänge und Koordination der Dokumentation für Prüfverfahren und Folgegenehmigungen.",
    intro:
      "Wir erstellen die Vorhabensanzeige für die **Umweltverträglichkeitsprüfung (UVP; in Tschechien EIA)**. Die Unterlagen zu Luftqualität, Lärm und Verkehr beziehen sich auf dieselbe Vorhabensvariante.",
    contactService: "EIA a oznámení záměru",
    faqCategoryId: "eia",
    scope: [
      "Wir bereiten die Projektanmeldung nach dem **UVP**-Gesetz vor",
      "Wir konsolidieren Ausbreitungs-, Lärm- und Verkehrsanhänge",
      "Wir erstellen **technische Anhänge** für den Investor und **UVP**-Praktiker",
      "Wir überarbeiten nach Kommentaren von Behörden oder der Öffentlichkeit"
    ],
    whenNeeded: [
      "Sie planen ein neues Projekt mit Auswirkungen auf die Umwelt",
      "Sie ändern Kapazität, Technologie oder Standortlayout",
      "Eine Behörde verlangt ein Prüfverfahren",
      "Für die Genehmigung müssen Sie Sachverständigenbeiträge ergänzen"
    ],
    practicalSituations: [
      "UVP-Anmeldung zur Erweiterung einer Produktionsstätte",
      "UVP-Dokumentation für Abfall- oder Energieanlagen",
      "Koordination von Lärm- und Ausbreitungsstudien für ein Projekt",
      "Dokumentationsergänzung nach behördlicher Stellungnahme"
    ],
    docs: [
      "Projektbeschreibung, Kapazität und Standort",
      "Projektdokumentation, Standortlayout und Transportlösung",
      "Technikdaten, Emissionen, Lärm und Betriebsplan",
      "behördliche Anforderungen oder frühere Meinungen"
    ],
    outputs: [
      "**UVP**-Projektbenachrichtigung",
      "Koordinationsübersicht der Fachanhänge",
      "Dokumentation für Prüfverfahren und Folgegenehmigungen"
    ],
    commonMistakes: [
      "Unkoordinierte technische Anhänge mit inkonsistenten Eingabedaten",
      "Unterschätzung von Nachtbetrieb, Transport oder kumulativen Auswirkungen",
      "Unvollständige Beschreibung der Varianten und Funktionsweise"
    ],
    relatedLinks: [
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        description: "Immissionsbeiträge eines Projektes als gemeinsame UVP-Anlage."
      },
      {
        title: "Lärmstudien",
        href: "/sluzby/hlukove-studie",
        description: "Lärmbewertung für Technik, Verkehr und Standort."
      }
    ]
  },
  "ispop": {
    slug: "sluzby/ispop",
    title: "ISPOP: Jahresmeldungen und Betriebsdaten",
    description:
      "ISPOP, konsolidierte Betriebsaufzeichnungen und jährliche Berichterstattung für Quellenbetreiber im Zusammenhang mit Emissionsmessungen und Betriebsgenehmigungen.",
    intro:
      "Wir erstellen den **jährlichen Betriebsbericht** zur Luftreinhaltung und können ihn für Sie im tschechischen Meldeportal **ISPOP** einreichen. Die Angaben gleichen wir mit Emissionsmessungen, Genehmigungen und Betriebsdaten ab.",
    contactService: "ISPOP",
    faqCategoryId: "ispop",
    scope: [
      "Wir erstellen konsolidierte Betriebsunterlagen für eine Quelle",
      "Wir überprüfen und ergänzen die jährliche **ISPOP**-Berichterstattung",
      "Wir richten uns nach **Emissionsmessungen**, Genehmigungen und Betriebsvorschriften",
      "Wir berücksichtigen Kraftstoff-, Kapazitäts- oder Betriebsstundenänderungen"
    ],
    whenNeeded: [
      "Sie planen die jährliche Berichterstattung und konsolidierte Betriebsaufzeichnungen",
      "Sie ändern die Quell- oder Betriebsdaten",
      "Sie möchten die Meldedaten mit den **Emissionsmessungen** abgleichen",
      "Eine Behörde verlangt Nachträge oder Sie führen eine interne Prüfung durch"
    ],
    practicalSituations: [
      "Erstellung der jährlichen Berichterstattung nach routinemäßigen Emissionsmessungen",
      "Datenüberprüfung nach Kraftstoff- oder Betriebsstundenänderung",
      "Abgleich von Betriebserlaubnis, Messungen und Aufzeichnungen",
      "Ergänzung von Daten nach einer Anfrage oder Inspektion"
    ],
    docs: [
      "Betriebserlaubnis und **Betriebsvorschrift**",
      "Emissionsmessberichte",
      "Betriebsstunden, Kraftstoff- oder Rohstoffverbrauch",
      "frühere Berichte und verfügbare Aufzeichnungen"
    ],
    outputs: [
      "Dokumentation für **ISPOP** und konsolidierte Betriebsaufzeichnungen",
      "Überprüfung der Übereinstimmung mit Betriebserlaubnis und Messungen",
      "Überblick über fehlende oder gefährdete Daten"
    ],
    commonMistakes: [
      "Kopieren alter Daten ohne Überprüfung betrieblicher Änderungen",
      "Inkonsistenz zwischen Emissionsmessungen, Genehmigung und Aufzeichnungen",
      "Übersehen von Kraftstoff-, Leistungs- oder Betriebsstundenänderungen"
    ],
    relatedLinks: [
      {
        title: "Emissionsmessung",
        href: "/sluzby/mereni-emisi",
        description: "Messergebnisse sind eine häufige Eingabe für Aufzeichnungen und Berichte."
      },
      {
        title: "Betriebsvorschriften",
        href: "/sluzby/provozni-rady",
        description: "Die Betriebsdokumentation muss mit der tatsächlichen Betriebsweise der Quelle übereinstimmen."
      },
      {
        title: "ISPOP: Messanmeldung und Jahresmeldung",
        href: "/ispop-rocni-hlaseni-emise",
        description: "Fristen, Anmeldung von Emissionsmessungen und Jahresmeldung Schritt für Schritt."
      }
    ]
  },
  "ghg-overovani": {
    slug: "sluzby/ghg-overovani",
    title: "Treibhausgasemissionen und CO₂-Fußabdruck",
    description:
      "Berechnung von Treibhausgasemissionen und CO₂-Fußabdruck, Prüfung von Emissionsdaten und Betriebsbilanzen im vereinbarten Umfang.",
    intro:
      "Wir berechnen **Treibhausgasemissionen** und den **CO₂-Fußabdruck** im vereinbarten Umfang. Wir prüfen Eingabedaten, Berechnungen und Betriebsbilanzen. Eine unabhängige akkreditierte EU-ETS-Verifizierung bieten wir nicht an.",
    contactService: "GHG",
    faqCategoryId: "ispop",
    scope: [
      "Wir prüfen Berechnungen der **Treibhausgasemissionen** und Berechnungsblätter",
      "Wir berechnen Treibhausgasemissionen und den CO₂-Fußabdruck im vereinbarten Umfang",
      "Wir überprüfen Emissionsfaktoren, Verbrauchs- und Betriebsdaten",
      "Wir gleichen die Angaben mit **Emissionsmessungen** und Betriebsaufzeichnungen ab",
      "Wir erstellen vor der Meldungsabgabe eine Unstimmigkeitsübersicht"
    ],
    whenNeeded: [
      "Sie planen eine Berichterstattung über **Treibhausgasemissionen**",
      "Sie müssen Berechnungen oder Emissionsdaten überprüfen",
      "Sie verändern Technik, Kraftstoff oder Betriebsdaten",
      "Ein Investor, Wirtschaftsprüfer oder eine Behörde verlangt eine Prüfung"
    ],
    practicalSituations: [
      "Überprüfung der Berechnung der Treibhausgasemissionen",
      "Überprüfung der Eingabedaten vor der Berichterstattung",
      "Verknüpfung von Treibhausgasdaten mit Emissionsmessungen und Betriebsbilanzen",
      "Vorbereitung der Dokumentation für die Prüfung oder den Investor"
    ],
    docs: [
      "Berechnungsmethodik und Eingabedaten",
      "Kraftstoff- und Rohstoffverbrauch sowie Betriebsbilanzen",
      "Emissionsmessberichte und Betriebsaufzeichnungen",
      "Berichterstattungs- oder Prüfungspflicht"
    ],
    outputs: [
      "Prüfung von Emissionsdaten und Berechnungen im vereinbarten Umfang",
      "Berechnung von Treibhausgasemissionen oder CO₂-Fußabdruck gemäß Auftrag",
      "Überblick über Eingaben, Methodik und festgestellte Abweichungen",
      "Dokumentation für die Treibhausgasberichterstattung"
    ],
    commonMistakes: [
      "Veraltete Emissionsfaktoren oder Berechnungsmethoden",
      "Inkonsistenz zwischen Verbrauchs- und Betriebsaufzeichnungen",
      "Fehlende Begründung der Quelldaten"
    ],
    relatedLinks: [
      {
        title: "ISPOP: Jahresmeldungen und Betriebsdaten",
        href: "/sluzby/ispop",
        description: "In den Berichtsagenden werden häufig Betriebsdaten und Bilanzen ausgetauscht."
      },
      {
        title: "Emissionsmessung",
        href: "/sluzby/mereni-emisi",
        description: "Messergebnisse unterstützen die Überprüfung der Emissionsdaten."
      }
    ]
  },
  "bezpecnostni-listy": {
    slug: "sluzby/bezpecnostni-listy",
    title: "Sicherheitsdatenblätter und Stoffkennzeichnung",
    description:
      "Überprüfung von Sicherheitsdatenblättern, Kennzeichnung von chemischen Stoffen und Gemischen, Etiketten, internen Behältern und Links zu Gesundheit und Sicherheit am Arbeitsplatz.",
    intro:
      "Wir erstellen neue **Sicherheitsdatenblätter** und überarbeiten vorhandene Unterlagen. Wir prüfen auch die Kennzeichnung und berücksichtigen, wie Sie die Stoffe im Betrieb verwenden.",
    contactService: "Bezpečnostní listy",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Überarbeitung von Sicherheitsdatenblättern und deren Verfügbarkeit am Arbeitsplatz",
      "Etiketten auf internen Behältern, Lagern und Arbeitsplätzen",
      "Konsistenz von Lagerung und PSA mit Blattinformationen",
      "Dokumentation für Schulungen und interne **Betriebsanweisungen**"
    ],
    whenNeeded: [
      "neue **chemische Stoffe** oder Gemische im Einsatz",
      "unklare **Sicherheitsdatenblätter**, Etiketten oder Lagerungsvorschriften",
      "Vorbereitung auf Inspektion oder internes Audit",
      "Bedarf an praktischer Dokumentation für die Mitarbeiterschulung"
    ],
    practicalSituations: [
      "Überprüfung der Etiketten auf internen Behältern",
      "Überarbeitung des Sicherheitsdatenblattes für ein Chemielager",
      "Vorbereitung der Dokumentation für die Mitarbeiterschulung",
      "Angleichung der Betriebsvorschriften für chemische Stoffe"
    ],
    docs: [
      "Liste chemischer Stoffe und Gemische",
      "**Sicherheitsdatenblätter** und Etiketten",
      "Beschreibung der Lagerung und Verwendung im Betrieb",
      "interne Verfahren, Betriebsvorschriften oder Inspektionsanforderungen"
    ],
    outputs: [
      "Befundübersicht für **Sicherheitsdatenblätter** und Kennzeichnung",
      "Empfehlungen für Etiketten-, Lagerungs- und interne Verfahrensüberarbeitungen",
      "Dokumentation für Schulungen oder interne Aufzeichnungen"
    ],
    commonMistakes: [
      "Sicherheitsdatenblätter stehen den Mitarbeitern nicht in praxistauglicher Form zur Verfügung",
      "Innenbehälter nicht korrekt beschriftet",
      "Die Lagerung entspricht nicht den in den Sicherheitsdatenblättern angegebenen Risiken"
    ],
    relatedLinks: [
      {
        title: "Schulung zum Chemikalienrecht",
        href: "/sluzby/skoleni-chemicke-legislativy",
        description: "An Sicherheitsdatenblätter und Kennzeichnung schließt sich die praktische Schulung an."
      },
      {
        title: "Chemikalien im Betrieb",
        href: "/sluzby/chemicke-latky",
        description: "Festlegung von Regeln für Nutzung, Lagerung und Betriebsverantwortung."
      }
    ]
  },
  "chemicke-latky": {
    slug: "sluzby/chemicke-latky",
    title: "Chemikalien im Betrieb",
    description:
      "Praktische Hilfestellungen zum Umgang mit chemischen Stoffen im Betrieb, Lagerung, Kennzeichnung, Regeln für Mitarbeiter und Links zum Arbeitsschutz.",
    intro:
      "Wir prüfen, wo Ihre Beschäftigten **chemische Stoffe** lagern, umfüllen und verwenden. Aus den tatsächlichen Abläufen leiten wir Regeln ab, die Ihre Schichtleitung anwenden kann.",
    contactService: "Chemické látky v provozu",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Kartierung von Stoffen und Gemischen von der Anlieferung bis zum Arbeitsplatz",
      "Regeln für Handhabung, Umfüllen und Lagerung",
      "Link zu Sicherheitsdatenblättern und **Arbeitsschutz**",
      "Verantwortungsgestaltung und Dokumentation für die Bedienerschulung"
    ],
    whenNeeded: [
      "Ausweitung der Verwendung chemischer Substanzen oder Gemische",
      "Vorbereiten eines Ladens, Betriebs oder von Arbeitsplätzen",
      "Unsicherheiten bei der Kennzeichnung, Handhabung oder Verantwortlichkeiten",
      "Vorbereitung von Schulungen oder Reaktion auf Inspektionsergebnisse"
    ],
    practicalSituations: [
      "Festlegung von Regeln für ein Lager für chemische Stoffe",
      "Überprüfung der Mischungsverwendung in der Produktion oder Wartung",
      "Vorbereitung der Mitarbeiter auf den sicheren Umgang mit chemischen Stoffen",
      "Angleichung von Sicherheitsdatenblättern, Etiketten und Arbeitsabläufen"
    ],
    docs: [
      "Liste der im Betrieb verwendeten Stoffe und Gemische",
      "**Sicherheitsdatenblätter**, Etiketten und Lagerinventar",
      "Beschreibung der Arbeitstätigkeiten und Lagerorte",
      "B. interne Regeln, Auditfeststellungen oder Inspektionsanforderungen"
    ],
    outputs: [
      "Empfehlungen zur sicheren Verwendung und Lagerung chemischer Substanzen",
      "Überblick über Schwachstellen in der Kennzeichnung und den Betriebsvorschriften",
      "Dokumentation für Schulungen, interne Verfahren oder Inspektionen"
    ],
    commonMistakes: [
      "Chemische Substanzen werden nur auf dem Papier angesprochen, ohne Bezug zum tatsächlichen Betrieb",
      "Den Mitarbeitern fehlen klare Regeln zum Umfüllen und Etikettieren",
      "Lagerung passt nicht zu Risiken und Betriebsmodus"
    ],
    relatedLinks: [
      {
        title: "Sicherheitsdatenblätter",
        href: "/sluzby/bezpecnostni-listy",
        description: "Sicherheitsdatenblätter sind der Ausgangspunkt für Betriebsvorschriften."
      },
      {
        title: "Schulung zum Chemikalienrecht",
        href: "/sluzby/skoleni-chemicke-legislativy",
        description: "Durch Schulungen werden Regeln für die Mitarbeiter in die Praxis umgesetzt."
      }
    ]
  },
  "mereni-vibraci": {
    slug: "sluzby/mereni-vibraci",
    title: "Vibrationsmessung",
    description:
      "Unser akkreditiertes Labor in České Budějovice misst Hand-Arm- und Ganzkörpervibrationen an Arbeitsplätzen in ganz Tschechien. Sie erhalten einen Messbericht.",
    intro:
      "Wir messen **Hand-Arm- und Ganzkörpervibrationen** während der Arbeit. Der Messbericht dient der Einstufung der Tätigkeiten, dem Arbeitsschutz oder als Unterlage für die regionale Hygienebehörde (**KHS**).",
    contactService: "Měření vibrací",
    faqCategoryId: "pracovni-prostredi",
    faqItems: [
      {
        q: "Was kostet eine Vibrationsmessung am Arbeitsplatz?",
        paragraphs: ["Zwei Beschäftigte können denselben Winkelschleifer unterschiedlich lange benutzen. Schreiben Sie uns, wo Ihr Betrieb in Tschechien liegt, wer welche Werkzeuge oder Fahrzeuge nutzt und wie lange. Wir schlagen vor, bei welchen Personen und Tätigkeiten wir messen, und erstellen Ihnen ein Angebot."]
      },
      {
        q: "Wie beurteilen Sie den Wechsel zwischen Handwerkzeugen und Gabelstapler?",
        paragraphs: ["Beschreiben Sie uns eine typische Schicht. Wir fragen nach der Einsatzdauer der einzelnen Werkzeuge. Beim Stapler interessieren uns Fahrstrecke, Bodenbelag und Fahrzeit. Wir bewerten Hand-Arm- und Ganzkörpervibrationen getrennt."],
        links: [{ label: "Vibrationen bei Staplerfahrern", href: "/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny" }]
      },
      {
        q: "Reicht der Vibrationswert in der Anleitung des Schleifers für die ganze Schicht?",
        paragraphs: ["Der Wert hilft bei einer ersten Schätzung, wenn die Prüfbedingungen zur Arbeit in Ihrem Betrieb passen. Beim Schleifen von Schweißnähten kommt es auch darauf an, wie lange tatsächlich geschliffen wird und welche weiteren Werkzeuge zum Einsatz kommen.",
          "Schicken Sie uns eine kurze Beschreibung der Arbeit. Falls die Anleitung vorliegt, können Sie die Seite mit den Vibrationswerten beilegen. Wir schlagen den Messumfang vor und erstellen den Messbericht für die Einstufung der Tätigkeiten in Tschechien."],
        links: [{ label: "Messungen zur Einstufung von Tätigkeiten", href: "/mereni-pracovniho-prostredi-kategorizace-praci" }]
      }
    ],
    scope: [
      "Wir messen Hand-Arm-Vibrationen bei der Arbeit mit Schleifern, Bohrmaschinen und anderen handgeführten Geräten",
      "Wir beurteilen Ganzkörperschwingungen von Maschinen, Fördergeräten und Fahrzeugen",
      "Wir bewerten die Gefährdung auf der Grundlage tatsächlicher Abläufe und Schichtmuster",
      "Bei Grenzwertüberschreitungen schlagen wir Jobrotation oder technische Maßnahmen vor"
    ],
    whenNeeded: [
      "Sie müssen Tätigkeiten erstmals nach Gesundheitsrisiken einstufen oder die Einstufung aktualisieren",
      "**KHS** oder ein internes Arbeitsschutzaudit erfordern eine Schwingungsmessung",
      "Sie führen neue Technologien ein oder ändern Arbeitsabläufe",
      "Sie gehen Beschwerden von Beschäftigten nach oder prüfen die Wirkung von Schutzmaßnahmen"
    ],
    practicalSituations: [
      "Vibrationsmessung an Schleifmaschinen und Druckluftwerkzeugen in der Produktion",
      "Messung von Ganzkörpervibrationen bei Staplerfahrern und Maschinenführern",
      "Schwingungsbeurteilung bei Wartungs- oder Bauarbeiten",
      "Unterlagen zur Neueinstufung der Tätigkeiten nach Gesundheitsrisiken"
    ],
    docs: [
      "Standort in Tschechien und betroffene Tätigkeiten",
      "Werkzeuge und Einsatzdauer je Tätigkeit",
      "bei Fahrern: Fahrzeug, Fahrstrecke und Fahrzeit",
      "falls vorhanden: Schreiben der **KHS** oder Unterlagen aus dem internen Audit"
    ],
    outputs: [
      "Schwingungsmessbericht mit Auswertung",
      "Dokumentation zur **Einstufung von Tätigkeiten** und zum **Arbeitsschutz**",
      "Empfehlungen für technische und organisatorische Maßnahmen"
    ],
    commonMistakes: [
      "Unterscheiden Sie die reine Schleifzeit von der Zeit zum Einrichten und Einspannen der Teile.",
      "Geben Sie beim Stapler an, wie lange der Fahrer in der Halle und wie lange er auf dem Hof unterwegs ist."
    ],
    relatedLinks: [
      {
        title: "Messungen am Arbeitsplatz",
        href: "/sluzby/pracovni-prostredi",
        description: "Umfassende Hygienemessungen inklusive Lärm, Staub und Chemikalien."
      },
      {
        title: "Schweißereien und Metallverarbeitung",
        href: "/provozy-a-technologie/svarovny",
        description: "Vibrationen, Lärm, Staub und Chemikalien in Schweißereien."
      }
    ]
  },
  "mereni-osvetleni": {
    slug: "sluzby/mereni-osvetleni",
    title: "Beleuchtungsmessung",
    description:
      "Messung von Kunst- und Tageslicht am Arbeitsplatz und im Außenbereich. Unterlagen für KHS, Einstufung von Tätigkeiten, Arbeitssicherheit und Prüfung der künstlichen Außenbeleuchtung.",
    intro:
      "Wir messen Tageslicht und künstliche Beleuchtung in Innenräumen sowie künstliche Beleuchtung im Freien. Der Bericht hält die Messbedingungen und Ergebnisse fest, etwa für die Beurteilung von Arbeitsplätzen oder eine Bauabnahme in Tschechien.",
    contactService: "Měření osvětlení",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Wir messen Kunst- und Tageslichtbeleuchtung am Arbeitsplatz",
      "Wir messen auch **künstliche Außenbeleuchtung** (Areale, Verkehrsflächen, Parkplätze, Sportanlagen)",
      "Wir bewerten die Bedingungen nach Art der Aktivität und visuellen Anforderungen",
      "Wir begutachten Hallen, Labore, Lager, Verwaltung und Außenflächen",
      "Wir schlagen Leuchten- oder Layoutanpassungen vor, wenn die Pegel nicht ausreichen"
    ],
    whenNeeded: [
      "Sie richten einen Arbeitsplatz ein oder lassen eine Tätigkeit nach Gesundheitsrisiken einstufen",
      "**KHS** oder **Nutzungsgenehmigung** erfordern eine Beleuchtungsmessung",
      "Sie prüfen **künstliche Außenbeleuchtung** von Areal, Straße oder Sportanlage",
      "Sie ändern das Layout, die Technologie oder die Beleuchtungsart",
      "Sie gehen auf Beschwerden über unzureichende Beleuchtung ein"
    ],
    practicalSituations: [
      "Beleuchtungsmessung in einer Produktionshalle nach Technologiewechsel",
      "Beleuchtungsbewertung für Büros und Besprechungsräume",
      "Beleuchtungsmessung in einem Labor oder Reinraum",
      "Messung der künstlichen Außenbeleuchtung von Areal, Straße oder Parkplatz",
      "Dokumentation für die Nutzungsgenehmigung oder den Umbau des Arbeitsplatzes"
    ],
    docs: [
      "Plan des Arbeitsplatzes / der Außenflächen und Tätigkeitsbeschreibung",
      "Beleuchtungsart und Layout der Arbeitsplätze oder Außenleuchten",
      "Schichtmuster und Anzahl der Beschäftigten an den Stationen",
      "**KHS**-Anforderung oder Projektdokumentation"
    ],
    outputs: [
      "**Protokoll** der Beleuchtungsmessung mit Auswertung",
      "Unterlage für **Einstufung von Tätigkeiten** und **Arbeitsschutz**",
      "Empfehlungen für Beleuchtungs- oder Layoutanpassungen"
    ],
    commonMistakes: [
      "Messung ohne Berücksichtigung tatsächlicher visueller Anforderungen und Vorgänge",
      "Bewertung nur nach Planung ohne Messung im Betrieb",
      "Unvollständige Beschreibung der Tätigkeitsart am Arbeitsplatz",
      "Auslassen der künstlichen Außenbeleuchtung, obwohl sie Teil der Anforderung ist"
    ],
    relatedLinks: [
      {
        title: "Messungen am Arbeitsplatz",
        href: "/sluzby/pracovni-prostredi",
        description: "Zusätzliche Faktoren der Arbeitsplatzumgebung in einer Aufgabe."
      },
      {
        title: "Mikroklimamessung",
        href: "/sluzby/mereni-mikroklimatu",
        description: "Temperatur, Luftfeuchtigkeit und Luftbewegung am Arbeitsplatz."
      }
    ]
  },
  "mereni-mikroklimatu": {
    slug: "sluzby/mereni-mikroklimatu",
    title: "Mikroklimamessung",
    description:
      "Messung mikroklimatischer Bedingungen an Arbeitsplätzen: Temperatur, Luftfeuchtigkeit, Luftbewegung. Dokumentation für KHS und Stellenkategorisierung.",
    intro:
      "Wir messen Temperatur, Luftfeuchtigkeit und Luftströmung während des Betriebs. Je nach Auftrag dient der Bericht der Einstufung von Tätigkeiten, dem Arbeitsschutz oder als Unterlage für die regionale Hygienebehörde (**KHS**).",
    contactService: "Měření mikroklimatu",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Wir messen Temperatur, Luftfeuchtigkeit und Luftgeschwindigkeit am Arbeitsplatz",
      "Wir beurteilen die Bedingungen nach körperlicher Arbeitsbelastung (leicht / mittel / schwer)",
      "Wir messen in Hallen, Trocknern und Lagern mit thermischer Belastung",
      "Wir schlagen Anpassungen in den Bereichen Lüftung, Klimatisierung oder Schichtorganisation vor"
    ],
    whenNeeded: [
      "Sie müssen Tätigkeiten erstmals nach Gesundheitsrisiken einstufen oder die Einstufung aktualisieren",
      "**KHS** reagiert auf Beschwerden über thermische Belastung",
      "Sie führen eine neue Technologie ein oder ändern die Beatmung",
      "**Nutzungsgenehmigung** oder Betriebsmodusänderung wird durchgeführt"
    ],
    practicalSituations: [
      "Mikroklimamessung in einem Lager oder einer Produktionshalle",
      "Zustandsbeurteilung an Öfen, Trocknern und Heißbetrieben",
      "Messung bei der Einführung einer neuen Lüftung oder Klimaanlage",
      "Unterlagen zur Neueinstufung der Tätigkeiten nach Gesundheitsrisiken"
    ],
    docs: [
      "Beschreibung der Arbeitsabläufe und der körperlichen Belastung",
      "Arbeitsplatzaufteilung und Belüftungsart",
      "Schichtmuster und Anzahl der Arbeitnehmer",
      "**KHS**-Anforderungs- oder Reklamationsbeschreibung"
    ],
    outputs: [
      "Mikroklima-Messbericht mit Auswertung",
      "Dokumentation zur **Einstufung von Tätigkeiten** und zum **Arbeitsschutz**",
      "Empfehlungen für technische und organisatorische Maßnahmen"
    ],
    commonMistakes: [
      "Messung ohne Berücksichtigung der tatsächlichen körperlichen Arbeitsbelastung",
      "Beurteilung zu nur einem Zeitpunkt ohne repräsentative Betriebsart",
      "Unvollständige Beschreibung der Belüftung und Technik"
    ],
    relatedLinks: [
      {
        title: "Messungen am Arbeitsplatz",
        href: "/sluzby/pracovni-prostredi",
        description: "Umfassende Messung von Risikofaktoren am Arbeitsplatz."
      },
      {
        title: "Messung von Wärme- und Kältebelastung",
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        description: "Spezialisierte Messung für heiße und kalte Betriebe, Arbeitsklasse und zulässige Arbeitszeiten."
      },
      {
        title: "Landwirtschaftliche Betriebe und Trockner",
        href: "/provozy-a-technologie/zemedelske-provozy",
        description: "Mikroklima, Staub und Chemikalien in der Landwirtschaft."
      }
    ]
  },
  "mereni-tepelna-chladova-zatez": {
    slug: "sluzby/mereni-tepelna-chladova-zatez",
    title: "Messung von Wärme- und Kältebelastung",
    description:
      "Autorisierte Messung von Wärme- und Kältebelastung am Arbeitsplatz: mikroklimatische Parameter, Arbeitsklasse und zulässige Arbeitszeiten. Unterlagen für Hygienestation und Einstufung von Tätigkeiten.",
    intro:
      "Bei der Beurteilung der **Wärme- oder Kältebelastung** berücksichtigen wir das Raumklima, die körperliche Belastung und die Aufenthaltsdauer. Der Bericht dient der Bestimmung der Arbeitsklasse und der zulässigen Expositionsdauer.",
    contactService: "Měření tepelné a chladové zátěže",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Wir messen mikroklimatische Parameter nach der Methodik des tschechischen Gesundheitsministeriums",
      "Wir beurteilen die Bedingungen nach körperlicher Arbeitsbelastung (leicht / mittel / schwer)",
      "Wir messen in Hallen, Trocknern, Kühlhäusern und bei Außenarbeiten",
      "Wir empfehlen **Arbeitsklasse**, zulässige Arbeitszeiten und Flüssigkeitsersatz"
    ],
    whenNeeded: [
      "**Hygienestation** oder **Einstufung von Tätigkeiten** erfordert Messung der Wärme- oder Kältebelastung",
      "Mitarbeiter sind Hitze an Öfen, Trocknern oder bei Außenarbeiten im Sommer ausgesetzt",
      "Betrieb in Kühlhäusern, Gefrieranlagen oder unbeheizten Hallen im Winter",
      "Sie benötigen Unterlagen für Schichtorganisation und technische Maßnahmen"
    ],
    practicalSituations: [
      "Messung der Wärmebelastung an Öfen, Trocknern und heißen Prozessen",
      "Beurteilung der Kältebelastung in Kühlhäusern und Gefrieranlagen",
      "Messung bei Außenbau- und landwirtschaftlichen Arbeiten",
      "Unterlage zur Aktualisierung der Einstufung von Tätigkeiten und des Arbeitsschutzes"
    ],
    docs: [
      "Beschreibung der Arbeitsvorgänge und körperlichen Belastung",
      "Arbeitsplatzplan, Belüftungsart und Kleidung",
      "Schichtmodell und Anzahl der Mitarbeiter",
      "Anforderung der **Hygienestation** oder Beschreibung der Beschwerde"
    ],
    outputs: [
      "Messbericht zur **Wärme- oder Kältebelastung** mit Bewertung",
      "Empfehlungen zur **Arbeitsklasse** und zulässigen Arbeitszeiten",
      "Unterlage für **Einstufung von Tätigkeiten**, **Arbeitsschutz** und betriebliche Maßnahmen"
    ],
    commonMistakes: [
      "Beurteilung nur nach Lufttemperatur ohne Berücksichtigung der körperlichen Arbeitsbelastung",
      "Messung ohne Berücksichtigung des tatsächlichen Betriebsmodus und der Kleidung",
      "Unvollständige Beschreibung der Belüftung, Technik und des Schichtmodells"
    ],
    relatedLinks: [
      {
        title: "Mikroklimamessung",
        href: "/sluzby/mereni-mikroklimatu",
        description: "Allgemeine Messung von Temperatur, Luftfeuchtigkeit und Luftströmung am Arbeitsplatz."
      },
      {
        title: "Messungen am Arbeitsplatz",
        href: "/sluzby/pracovni-prostredi",
        description: "Umfassende hygienische Messungen einschließlich Staub, Chemikalien und Lärm."
      },
      {
        title: "Landwirtschaftliche Betriebe und Trockner",
        href: "/provozy-a-technologie/zemedelske-provozy",
        description: "Wärmebelastung, Staub und Mikroklima in der Landwirtschaft."
      }
    ]
  },
  "mereni-diisokyanatu": {
    slug: "sluzby/mereni-diisokyanatu",
    title: "Diisocyanat-Messung (MDI, TDI, HDI)",
    description:
      "Autorisierte Messung der Diisocyanat-Exposition am Arbeitsplatz: MDI, TDI, HDI und weitere. Persönliche und stationäre Probenahme für Hygienestation, Einstufung von Tätigkeiten und Maßnahmen zur Expositionsreduzierung.",
    intro:
      "Wir messen die Exposition gegenüber **MDI, TDI, HDI** und weiteren Diisocyanaten bei der Verarbeitung von PUR-Schäumen, Lacken und Klebstoffen. Den Messbericht erstellen wir für die **Einstufung der Tätigkeiten** oder nach Vorgabe der **regionalen Hygienebehörde (KHS)**.",
    contactService: "Měření pracovního prostředí",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Wir messen die Diisocyanat-Exposition (**MDI, TDI, HDI** und weitere) mit persönlicher und stationärer Probenahme",
      "Wir konzentrieren uns auf Konzentrationsspitzen beim Sprühen, Gießen und bei heißen Prozessen",
      "Wir bewerten die Exposition gegenüber Hygienegrenzwerten und Anforderungen der **Hygienestation**",
      "Wir schlagen technische und organisatorische Maßnahmen zur Expositionsreduzierung vor"
    ],
    whenNeeded: [
      "**Einstufung von Tätigkeiten** oder Anforderung der **Hygienestation** wegen Isocyanaten",
      "**PUR**-Sprühen, Lackierung oder Verklebung mit **Diisocyanaten** im Betrieb",
      "Technologie-, Material- oder Belüftungsänderung bei reaktiven Systemen",
      "Überprüfung der Absaugung und PSA nach Beschwerde oder Kontrolle"
    ],
    practicalSituations: [
      "MDI-Messung bei PUR-Schaumproduktion und -verarbeitung",
      "TDI-Exposition in Lackierereien und bei Polyurethan-Systemen",
      "Messung bei Verklebung und Kaschierung mit isocyanathaltigen Klebstoffen",
      "Sekundäremissionen beim Erhitzen oder Schneiden ausgehärteter PUR-Materialien"
    ],
    docs: [
      "**Sicherheitsdatenblätter** der verwendeten Materialien und Gemische",
      "Beschreibung der Arbeitsvorgänge, Absaugung und PSA",
      "Arbeitsplatzplan und Schichtmodell",
      "Anforderung der **Hygienestation** oder interne Auditunterlagen"
    ],
    outputs: [
      "Diisocyanat-Messbericht mit Expositionsbewertung",
      "Unterlage für **Einstufung von Tätigkeiten** und Maßnahmen nach dem Gesundheitsschutzgesetz",
      "Empfehlungen zu technischen und organisatorischen Maßnahmen"
    ],
    commonMistakes: [
      "Exposition nur aus dem Sicherheitsdatenblatt abgeschätzt ohne Betriebsmessung",
      "Messung außerhalb der Spitzen beim Sprühen oder Gießen",
      "Keine Berücksichtigung sekundärer Emissionen bei weiterer PUR-Verarbeitung"
    ],
    relatedLinks: [
      {
        title: "Messungen am Arbeitsplatz",
        href: "/sluzby/pracovni-prostredi",
        description: "Umfassende Messung von Chemikalien, Staub und weiteren Faktoren."
      },
      {
        title: "Automotive und Produktionshallen",
        href: "/provozy-a-technologie/automotive",
        description: "Isocyanate bei Lackierung, Verklebung und PUR in der Innenraumproduktion."
      },
      {
        title: "Chemische Substanzen im Betrieb",
        href: "/sluzby/chemicke-latky",
        description: "Regeln für Lagerung, Handhabung und Verantwortlichkeiten bei Chemikalien."
      }
    ]
  },
  "akusticke-posudky": {
    slug: "sluzby/akusticke-posudky",
    title: "Akustische Gutachten",
    description:
      "Akustische Gutachten und Gutachten zu Geräuschen aus Technologien, Technikräumen und Gebäudeumbauten mit Prozessbetrieb. Dokumentation für Baugenehmigung und KHS.",
    intro:
      "Wir begutachten Geräusche von Technikräumen und Anlagen innerhalb von Gebäuden, zum Beispiel für eine Baugenehmigung oder die regionale Hygienebehörde (**KHS**). Geht es um die Auswirkungen auf die Umgebung, erstellen wir eine Lärmstudie nach dem jeweiligen Auftrag.",
    contactService: "Měření hluku a akustika",
    faqCategoryId: "hluk",
    scope: [
      "Wir erstellen Gutachten für Bauumbauten oder Gebäudenutzungsänderungen",
      "Wir schlagen Schallschutz für Technikräume, Lüftungsanlagen und Technologien innerhalb eines Gebäudes vor",
      "Wir erstellen Stellungnahmen zur **Baugenehmigung** und **Nutzungsgenehmigung**",
      "Wir verknüpfen mit Betriebsmessungen oder Akustikberechnungen"
    ],
    whenNeeded: [
      "Sie planen bauliche Veränderungen mit Auswirkungen auf den Lärm im Gebäude",
      "Die **Nutzungsgenehmigung** bzw. Nutzungsänderung des Gebäudes ist in Bearbeitung",
      "Das Bauamt oder die **KHS** verlangt eine akustische Stellungnahme",
      "Vor der Umsetzung benötigen Sie einen Schallschutzentwurf"
    ],
    practicalSituations: [
      "Akustische Beurteilung für einen HLK-Anlagenraum oder Heizraum in einem Gebäude",
      "Schallschutzgutachten für eine Produktionshalle oder Technik",
      "Akustische Stellungnahme zur Gebäudenutzungsänderung",
      "Link zur Nachbarschaftslärmstudie für ein Projekt"
    ],
    docs: [
      "Projektdokumentation oder Projektbeschreibung",
      "Lagepläne und Standorte von Lärmquellen",
      "Betriebsplan und behördliche Anforderungen",
      "vorhandene Messungen oder technische Datenblätter der Geräte"
    ],
    outputs: [
      "Akustische Beurteilung mit Bewertung und Empfehlungen",
      "Gestaltung von Lärmschutzmaßnahmen",
      "Dokumentation für **Baugenehmigung** oder **KHS**"
    ],
    commonMistakes: [
      "Verwechslung einer akustischen Beurteilung mit einer Nachbarschaftslärmstudie für ein Projekt",
      "Bewertung ohne Bezug zum tatsächlichen Betriebsplan",
      "Unvollständige Projektdokumentation von Lärmquellen"
    ],
    relatedLinks: [
      {
        title: "Lärmstudien",
        href: "/sluzby/hlukove-studie",
        description: "Rechnerische Bewertung des Projekt- und Standortlärms in der Nachbarschaft."
      },
      {
        title: "Lärmmessung und Akustik",
        href: "/sluzby/mereni-hluku",
        description: "Feldmessung zur Überprüfung der tatsächlichen Bedingungen."
      }
    ]
  },
  "vypocty-osvetleni": {
    slug: "sluzby/vypocty-osvetleni",
    title: "Lichtberechnungen und Tageslichtstudien",
    description: "Wir vergleichen Kunst- und Tageslicht am Arbeitsplatz für Planer und Bauherren in Tschechien.",
    intro: "Wir berechnen vor der Bestellung der Leuchten, wie Maschinen und Regale das Licht am Arbeitsplatz beeinflussen. Wir vergleichen auch den Tageslichteinfall bei verschiedenen Fenster- und Oberlichtanordnungen.",
    contactService: "Výpočty osvětlení",
    scope: [
      "Innen- und Außenbeleuchtung, Gleichmäßigkeit, Blendung und Licht an Nachbarfenstern",
      "Tageslicht und ergänzende Beleuchtung am Arbeitsplatz"
    ],
    whenNeeded: [
      "Sie vergleichen Leuchtenanordnungen oder prüfen verschiedene Positionen für Oberlichter."
    ],
    docs: [
      "Standort, Nutzung und konkrete Fragestellung.",
      "Bemaßte Grundrisse und Schnitte mit Fenstern, Maschinen und Arbeitsplätzen.",
      "Je nach Aufgabe einen Lageplan oder vorhandene Leuchtendaten."
    ],
    outputs: [
      "Pläne mit Ergebnissen für die untersuchten Bereiche",
      "Variantenvergleich und Empfehlungen",
      "Berechnungsbericht mit Annahmen und Grenzen für die weitere Planung."
    ],
    practicalSituations: [
      "Eine Maschine wirft Schatten auf den Prüftisch. Wir vergleichen die Verschiebung der Leuchtenreihe mit einer zusätzlichen Arbeitsplatzleuchte.",
      "An der Laderampe prüfen wir, wie sich die Lichtausrichtung auf benachbarte Fenster auswirkt."
    ],
    commonMistakes: [
      "Im Modell einer leeren Halle fehlen die Schatten hoher Regale.",
      "Der Mittelwert eines Raumes kann dunkle Arbeitsflächen verdecken."
    ],
    faqItems: [
      {
        q: "Was erhält mein Planer?",
        paragraphs: [
          "Wir stimmen Umfang und Format vorab mit dem Planer ab. Die Berechnung ist eine eigenständige Fachgrundlage und ersetzt weder eine akkreditierte Messung noch die Gebäude- oder Elektroplanung."
        ]
      },
      {
        q: "Berechnung oder Messung?",
        paragraphs: [
          "Mit einer Berechnung vergleichen Sie Entwürfe. Für den Nachweis der tatsächlichen Beleuchtung nach der Montage bieten wir eine Messung vor Ort an."
        ]
      },
      {
        q: "Was unterscheidet Tageslicht und Besonnung?",
        paragraphs: [
          "Wir untersuchen den Tageslichteinfall auch bei bedecktem Himmel. Bei der Besonnung ermitteln wir, wann und wie lange direkte Sonne einen bestimmten Punkt erreicht. Für Verschattung und Besonnung klären wir vorab anhand eines Lageplans mit Nordpfeil und Gebäudehöhen, ob wir die Untersuchung übernehmen können."
        ]
      }
    ],
    relatedLinks: [
      {
        title: "Beleuchtungsmessung",
        href: "/sluzby/mereni-osvetleni",
        description: "Mit einer Berechnung vergleichen Sie Entwürfe. Für den Nachweis der tatsächlichen Beleuchtung nach der Montage bieten wir eine Messung vor Ort an."
      },
      {
        title: "Technische Anlagen für Investoren",
        href: "/sluzby/technicke-prilohy",
        description: "Berechnungsbericht mit Annahmen und Grenzen für die weitere Planung."
      }
    ]
  },
  "modelove-vypocty": {
    slug: "sluzby/modelove-vypocty",
    title: "Modellberechnungen",
    description:
      "Immissions- und Lärmmodellierungsberechnungen für Projekte, Betriebsänderungen und Technologievarianten. Dokumentation für Ausbreitungs- und Lärmstudien.",
    intro:
      "Wir berechnen **Luftschadstoffimmissionen** und **Lärm**, um etwa Abluftführungen, Aufstellorte oder Verkehrsvarianten zu vergleichen. Die Ergebnisse bereiten wir für das Projekt, eine Studie oder die Abstimmung mit der Behörde auf.",
    contactService: "Modelové výpočty",
    faqCategoryId: "studie",
    scope: [
      "Wir modellieren Immissionsbeiträge aus Luftquellen und Transport vor Ort",
      "Wir erstellen Lärmberechnungen für Technologien, Standort und Straßen",
      "Wir vergleichen Betriebs- oder Quellstandortvarianten",
      "Wir bereiten Ergebnisse für eine Studie, **UVP** oder eine Behördenkonsultation vor"
    ],
    whenNeeded: [
      "Sie planen ein neues Projekt oder eine Quellkapazitätsänderung",
      "Sie benötigen eine Variantenbewertung des Betriebs",
      "Eine Behörde verlangt eine Immissions- oder Lärmbewertung",
      "Sie bereiten eine Ausbreitungs- oder **Lärmstudie** vor"
    ],
    practicalSituations: [
      "Immissionsmodellberechnung für neue Technologie vor Ort",
      "Lärmberechnung für Technikraum- oder Lüftungsanlagen-Standortvarianten",
      "Immissionsbeiträge für eine Deponie- oder Kesselausbreitungsstudie",
      "Dokumentation für UVP und Genehmigung"
    ],
    docs: [
      "Quelle technischer Parameter und Emissionsdaten",
      "Projektlayout und Umgebungsentwicklung",
      "Betriebsplan und Varianten",
      "Autoritätsanforderung oder Studienauftrag"
    ],
    outputs: [
      "Modellierung von Berechnungsergebnissen mit Auswertung",
      "Dokumentation für Ausbreitungs- oder Lärmuntersuchungen",
      "Variantenvergleich und Empfehlungen für die nächsten Schritte"
    ],
    commonMistakes: [
      "Berechnung ohne verifizierte Eingangsemissionsdaten",
      "Nichtberücksichtigung aller relevanten Quellen vor Ort",
      "Verwirrende Berechnung mit Feldmessung für bestehenden Betrieb"
    ],
    relatedLinks: [
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        description: "Komplette Ausbreitungsstudie inklusive Modellrechnungen."
      },
      {
        title: "Lärmstudien",
        href: "/sluzby/hlukove-studie",
        description: "Lärmmodellierung für Projekte und Standorte."
      }
    ]
  },
  "imisni-dopady": {
    slug: "sluzby/imisni-dopady",
    title: "Immissions- und Lärmauswirkungen von Projekten",
    description:
      "Integrierte Immissions- und Lärmbewertung für Investitionsvorhaben, Betriebsänderungen und UVP. Streuung, Rauschen und Varianten in einem Prozess.",
    intro:
      "Für die Bewertung von **Luftqualität** und **Lärm** verwenden wir dieselben Angaben zu Betrieb, Kapazität und Verkehr. Wir bereiten die Ergebnisse für das Vorhaben, die **UVP** oder die zuständigen Behörden auf.",
    contactService: "Imisní a hlukové dopady záměrů",
    faqCategoryId: "studie",
    scope: [
      "Wir bündeln Immissions- und Lärmschutzunterlagen für ein Projekt",
      "Wir modellieren Technologiestandortvarianten",
      "Wir erstellen Dokumentationen für **EIA**, die Regionalbehörde und **KHS**",
      "Wir liefern ein konsolidiertes Ergebnis für den Investor und Designer"
    ],
    whenNeeded: [
      "Ein Projekt hat gleichzeitig Auswirkungen auf die Luftqualität und den Lärm",
      "Eine Behörde verlangt eine Immissions- und Lärmbewertung",
      "Sie bereiten eine **UVP** oder eine Projektanmeldung vor",
      "Sie benötigen einen Variantenvergleich des Technologiestandortes"
    ],
    practicalSituations: [
      "Immissions- und Lärmbelastungen eines Industriestandortes",
      "Bewertung einer Deponie, Biogasanlage oder eines Produktionsprojekts",
      "Technologie-Standortvarianten aus Sicht der Luftqualität und des Lärms",
      "Dokumentation für UVP- und Genehmigungsverfahren"
    ],
    docs: [
      "Projektdokumentation und Site-Layout",
      "Quelle technische Parameter und Betriebsplan",
      "Projektvarianten",
      "Behördenanforderung oder Investorenbrief"
    ],
    outputs: [
      "Integrierte Immissions- und Lärmverträglichkeitsprüfung",
      "Variantenvergleich und Maßnahmenempfehlungen",
      "Dokumentation für **UVP**, Behörden und Investor"
    ],
    commonMistakes: [
      "Separate Behandlung von Lärm und Immissionen ohne Bezug zum gleichen Projekt",
      "Unvollständige Eingabedaten für die Modellierung",
      "Mit Blick auf Transport- oder Hilfsquellen vor Ort"
    ],
    relatedLinks: [
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        description: "Immissionsmodellierung und Ausbreitungsstudien."
      },
      {
        title: "Lärmstudien",
        href: "/sluzby/hlukove-studie",
        description: "Lärmbewertung für Projekte und Standorte."
      }
    ]
  },
  "povoleni-provozu": {
    slug: "sluzby/povoleni-provozu",
    title: "Betriebsgenehmigung für Emissionsquellen in Tschechien",
    description:
      "Dokumentation zur Erteilung oder Änderung einer Betriebserlaubnis für eine stationäre Quelle. Messungen, Gutachten, Betriebsvorschriften und Behördenkontakte.",
    intro:
      "Wir erstellen den Antrag auf **Betriebsgenehmigung** für eine stationäre Emissionsquelle oder auf Änderung einer bestehenden Genehmigung. Wir klären, welche Messungen und Fachunterlagen erforderlich sind, und können den Antrag für Sie einreichen.",
    contactService: "Povolení provozu zdroje",
    faqCategoryId: "eia",
    scope: [
      "Wir schlagen den Dokumentationsumfang vor der Einreichung bei der regionalen Behörde vor",
      "Wir koordinieren **Emissionsmessungen**, Beurteilung und **Betriebsvorschrift**",
      "Für größere Quellen ziehen wir Links zu **IPPC** und **ISPOP** in Betracht",
      "Wir leisten technische Unterstützung bei der Ergänzung des Antrags"
    ],
    whenNeeded: [
      "Sie planen eine neue Quelle oder eine Kapazitätsänderung",
      "Nach einem Technologiewechsel benötigen Sie eine Betriebserlaubnis",
      "Eine Behörde verlangt ergänzende Unterlagen",
      "Sie ändern Kraftstoff, Filterung oder Betriebsart"
    ],
    practicalSituations: [
      "Betriebserlaubnis für eine neue Beschichtungsanlage",
      "Genehmigung des Wechsels eines Heizkessels oder Blockheizkraftwerks",
      "Dokumentationsergänzung auf Anfrage der regionalen Behörde",
      "Verbindung zwischen Emissionsmessungen und Gutachten"
    ],
    docs: [
      "Quelle der technischen Dokumentation",
      "bestehende Genehmigung oder behördlicher Antrag",
      "Betriebsplan und Emissionsdaten",
      "Projektdokumentation der Änderung"
    ],
    outputs: [
      "vorgeschlagener Dokumentationsrahmen für das Verfahren",
      "Gutachten, Messberichte oder Betriebsvorschriften",
      "Technische Unterstützung während der Behördenberatung"
    ],
    commonMistakes: [
      "Einreichen eines Antrags ohne Messungen oder Begutachtung im geforderten Umfang",
      "Versäumnis, Technologieänderungen im Vergleich zur ursprünglichen Genehmigung zu berücksichtigen",
      "Unkoordinierte Dokumentation mehrerer Lieferanten"
    ],
    relatedLinks: [
      {
        title: "Fachgutachten zur Luftreinhaltung",
        href: "/sluzby/odborne-posudky",
        description: "Sachverständigengutachten nach dem Luftschutzgesetz."
      },
      {
        title: "Betriebsvorschriften",
        href: "/sluzby/provozni-rady",
        description: "Betriebsvorschriften im Rahmen der Genehmigungsdokumentation."
      }
    ]
  },
  "zjistovaci-rizeni-eia": {
    slug: "sluzby/zjistovaci-rizeni-eia",
    title: "UVP-Prüfungsverfahren",
    description:
      "Sachverständigendokumentation für UVP-Prüfverfahren. Technische Inputs, Koordination von Messungen und Studien für den Investor und UVP-Praktiker.",
    intro:
      "Für die **Vorprüfung zur Umweltverträglichkeitsprüfung (UVP)** liefern wir Mess- und Studienergebnisse an die Fachleute, die die Vorhabensanzeige erstellen. Den Umfang stimmen wir auf das Projekt und die zu untersuchenden Auswirkungen ab.",
    contactService: "EIA a oznámení záměru",
    faqCategoryId: "eia",
    scope: [
      "Wir erstellen **technische Anhänge** für Screening-Verfahren",
      "Wir veranlassen Emissions-, Ausbreitungs- und **Lärmmessungen** gemäß **UVP**-Auftrag",
      "Wir gleichen Daten aus Betrieb und Projekt ab",
      "Wir ergänzen nach Autoritätskommentaren während des Screenings"
    ],
    whenNeeded: [
      "Ein Projekt fällt in ein Screening-Verfahren",
      "Dabei benötigen Sie rechtzeitig **technische Anhänge**",
      "Sie möchten Messungen, Studien und Projekt in Einklang bringen",
      "Sie erstellen Dokumentationen für die Öffentlichkeit und Behörden"
    ],
    practicalSituations: [
      "Dokumentation für das Screening eines Industrieprojekts",
      "Technischer Input für eine Deponie, Biogasanlage oder Produktionsanlage",
      "Koordination der Immissions- und Lärmdokumentation in einem Auftrag",
      "Dokumentationsergänzung nach behördlicher Stellungnahme"
    ],
    docs: [
      "Projektbeschreibung und Projektdokumentation",
      "Dokumentation zum Ist-Zustand und Betrieb",
      "Kurzfassung des Screening-Verfahrens",
      "Zeitplan und Anforderungen des **EIA**-Praktikers"
    ],
    outputs: [
      "technische Dokumentation für Screening-Verfahren",
      "koordinierte Inputs aus Messungen und Studien",
      "Empfehlungen für die nächsten Schritte im **UVP**-Prozess"
    ],
    commonMistakes: [
      "Verspätete Lieferung der technischen Dokumentation an EIA",
      "Inkonsistenz zwischen Projekt und tatsächlichem Betrieb",
      "Getrennte Studien ohne gemeinsame Aufgabenstellung"
    ],
    relatedLinks: [
      {
        title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Projektbenachrichtigung und Vorbereitung der UVP-Dokumentation."
      },
      {
        title: "Fachunterlagen für Planer und Projektwerber",
        href: "/sluzby/technicke-prilohy",
        description: "Dokumentation zur Investitions- und Projektvorbereitung."
      }
    ]
  },
  "technicke-prilohy": {
    slug: "sluzby/technicke-prilohy",
    title: "Fachunterlagen für Planer und Projektwerber",
    description:
      "Technische Anhänge für Investoren und Planer: Ausbreitung, Lärm, Emissionen, Transport und Links zu Genehmigungen und UVP.",
    intro:
      "Wir erstellen für Investoren und Planer Fachunterlagen zu **Luftqualität, Lärm und Verkehr**. Studien, Messungen und Betriebsangaben stimmen wir auf dieselbe Projektgrundlage ab.",
    contactService: "Technické přílohy pro investory",
    faqCategoryId: "eia",
    scope: [
      "Wir erstellen Anhänge für Machbarkeitsstudien und Projektvorbereitungen",
      "Wir bewerten Ausbreitung, Lärm, Emissionen und Transport für Projektvarianten",
      "Wir koordinieren Messungen und Studien für den Designer",
      "Wir verweisen auf **UVP**, **Baugenehmigungen** und Betriebsgenehmigungen"
    ],
    whenNeeded: [
      "Sie bereiten eine Investition vor, bevor Sie sie bei den Behörden einreichen",
      "Sie müssen das Projekt an den Umweltanforderungen ausrichten",
      "Sie vergleichen Technologiestandortvarianten",
      "Sie möchten rechtzeitig eine **UVP** oder eine Genehmigungsdokumentation erstellen"
    ],
    practicalSituations: [
      "Technische Anhänge für einen neuen Produktionsstandort",
      "Dokumentation für Investorentechnologie und Standortwahl",
      "Vorbereitung der Dokumentation vor der UVP-Einreichung",
      "Abstimmung des Projekts mit Messungen und Studien"
    ],
    docs: [
      "Projektdokumentation oder Machbarkeitsstudie",
      "Projektbeschreibung, Varianten und Zeitplan",
      "Dokumentation zum Ist-Zustand",
      "Anforderungen von Investoren oder Designern"
    ],
    outputs: [
      "Technische Anhänge für Investitionsentscheidungen",
      "Zusammenfassung von Messungen und Studien in nutzbarer Form",
      "Empfehlungen für die nächsten Schritte bei der Genehmigung"
    ],
    commonMistakes: [
      "Späte Einbindung der Fachdokumentation nach Projektentwurf",
      "Inkonsistenz zwischen technischen Anhängen und tatsächlichem Betrieb",
      "Mit Blick auf Transport- oder Hilfsquellen"
    ],
    relatedLinks: [
      {
        title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
        href: "/sluzby/eia-oznameni-zameru",
        description: "UVP-Prozess und Projektbenachrichtigung."
      },
      {
        title: "Immissions- und Lärmauswirkungen von Projekten",
        href: "/sluzby/imisni-dopady",
        description: "Integrierte Projektfolgenabschätzung."
      }
    ]
  },
  "skoleni-chemicke-legislativy": {
    slug: "sluzby/skoleni-chemicke-legislativy",
    title: "Schulung zum Chemikalienrecht",
    description:
      "Praktische Schulung zu Chemikalienrecht, Sicherheitsdatenblättern, Kennzeichnung, Lagerung und Umgang mit chemischen Stoffen für Betriebe, Lager, Produktion und Labore.",
    intro:
      "In der Schulung erläutern wir Pflichten bei der Lagerung und Verwendung **chemischer Stoffe und Gemische**. Wir zeigen, wo Beschäftigte die für ihre Arbeit wichtigen Angaben in Sicherheitsdatenblättern finden.",
    contactService: "Školení chemického zákona / chemické legislativy",
    heroPanelTitle: "Typische Gründe für eine Anfrage",
    scope: [
      "Grundpflichten beim Umgang mit chemischen Stoffen und Gemischen",
      "Orientierung in Sicherheitsdatenblättern und deren praktische Anwendung",
      "Kennzeichnung, Lagerung und sichere Verwendung chemischer Substanzen",
      "Bezüge zu Arbeitssicherheit, Gesundheitsschutz und Umwelt",
      "Betriebsaufzeichnungen, interne Regeln und häufige Fehler im Betrieb"
    ],
    whenNeeded: [
      "neue **chemische Stoffe** oder Gemische im Einsatz",
      "Vorbereitung auf eine Inspektion oder ein internes Arbeitsschutzaudit",
      "Bedarf an praktischer Dokumentation für Mitarbeiter",
      "Ausweitung von Betriebs-, Lager- oder Arbeitstätigkeiten im Zusammenhang mit Chemikalien"
    ],
    practicalSituations: [
      "Ausbildung für eine Produktionsanlage, ein Lager oder ein Labor",
      "Ausbildung für eine Lackiererei, Galvanik oder einen Automobilbetrieb",
      "Schulungen für Umweltbeauftragte, Arbeitssicherheitspersonal und Schichtleiter",
      "Schulung der Verantwortlichen für chemische Stoffe und Gemische vor Ort"
    ],
    docs: [
      "Liste der verwendeten chemischen Stoffe und Gemische",
      "**Sicherheitsdatenblätter** und interne Verfahren",
      "Beschreibung der Betriebs-, Lager- oder Arbeitsaktivitäten",
      "Zielgruppe und Schulungsumfang"
    ],
    outputs: [
      "Anwesenheitsliste",
      "Trainingsübersicht",
      "Abschlusszeugnis der Ausbildung",
      "Empfehlungen für interne Dokumentationsergänzungen bei Bedarf"
    ],
    commonMistakes: [
      "Schulungen werden nur formal durchgeführt, ohne Bezug zu tatsächlichen Stoffen vor Ort",
      "Sicherheitsdatenblätter sind am Arbeitsplatz nicht verfügbar",
      "Den Mitarbeitern fehlen klare Regeln für das Umfüllen und die Behälterkennzeichnung"
    ],
    relatedLinks: [
      {
        title: "Sicherheitsdatenblätter und Kennzeichnung",
        href: "/sluzby/bezpecnostni-listy",
        description: "Blatt- und Etikettenüberprüfung als Dokumentation für die Schulung."
      },
      {
        title: "Chemikalien im Betrieb",
        href: "/sluzby/chemicke-latky",
        description: "Regeln zur Lagerung, Handhabung und Verantwortlichkeiten."
      },
      {
        title: "Fachartikel",
        href: "/poradna",
        description: "Praktische Artikel zur Chemikaliengesetzgebung und zum Betrieb."
      }
    ]
  }
};
