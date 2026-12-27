import type { Locale } from "@/lib/i18n/locales";

export const regionalPath = "/jihocesky-kraj";
export function regionalCopy(locale: Locale) {
  const t = (cs: string, en: string, de: string) => ({ cs, en, de })[locale];
  return {
    title: t("Měření a studie v Jihočeském kraji", "Measurements and studies in South Bohemia", "Messungen und Gutachten in Südböhmen"),
    description: t("V Jihočeském kraji měříme hluk, vibrace a emise. Z laboratoře v Českých Budějovicích zajišťujeme také měření pro kolaudaci, hlukové a rozptylové studie.", "Our České Budějovice laboratory serves South Bohemia with workplace and noise measurements, occupancy approval reports, noise and air dispersion studies.", "Arbeitsplatzmessungen, Emissionsmessungen und Gutachten in Südböhmen. Für Unternehmen aus Oberösterreich mit Projekten in Tschechien: Anfragen auf Deutsch."),
    home: t("Úvod", "Home", "Startseite"),
    region: t("Jihočeský kraj", "South Bohemia", "Südböhmen"),
    intro: t("Z Českých Budějovic vyjíždíme do provozů a na stavby po celém kraji. Měříme pracovní prostředí i emise, připravujeme protokoly ke kolaudaci a zpracováváme hlukové a rozptylové studie.", "Based in České Budějovice, we visit factories and construction sites across the region. We measure workplace conditions, prepare reports for occupancy approval and provide noise and air dispersion studies for designers.", "Von České Budějovice aus fahren wir zu Betrieben und Baustellen in ganz Südböhmen. Wir messen am Arbeitsplatz, erstellen Prüfberichte für die Bauabnahme und erarbeiten Lärm- und Ausbreitungsgutachten für Planungsbüros."),
    quote: t("Připravit poptávku", "Plan an enquiry", "Anfrage vorbereiten"),
    offer: t("Měření v provozu a podklady pro projekt", "On-site measurements and project support", "Messungen vor Ort und Planungsunterlagen"),
    groups: [
      {
        title: t("Pracovní prostředí", "Workplace exposure", "Arbeitsplatzmessungen"),
        hint: t("Příklady podle profese", "Examples by occupation", "Beispiele nach Tätigkeit"),
        notes: [
          t("Brusič: uveďte typ nářadí a čistý čas broušení. Podle práce vybereme měření hluku, vibrací na ruce nebo prachu.", "Grinding: tell us which tools are used and for how long. We can assess the need for noise, hand-arm vibration or dust measurements.", "Schleifen: Nennen Sie Werkzeug und reine Schleifzeit. Je nach Tätigkeit prüfen wir den Bedarf an Lärm-, Hand-Arm-Vibrations- oder Staubmessungen."),
          t("Řidič vozíku: popište povrch tras a dobu jízdy. U vibrací nás zajímá přenos přes sedadlo.", "Forklift driving: describe the surfaces and driving time. We look at vibration transmitted through the seat.", "Staplerfahrer: Beschreiben Sie Fahrbahnbelag und Fahrzeit. Wir betrachten die über den Sitz übertragenen Vibrationen."),
          t("Obsluha linky: rozlište dobu u zdroje tepla a práci na ostatních stanovištích.", "Production lines: distinguish time near heat sources from time at other stations.", "Anlagenbedienung: Unterscheiden Sie die Zeit an Wärmequellen von der Zeit an anderen Arbeitsplätzen.")
        ],
        text: t("U brusičů měříme vibrace přenášené na ruce, u řidičů vozíků vibrace celého těla. Podle popisu směny navrhneme i další měření pro kategorizaci prací.", "For work categorisation, tell us what people do during a shift. We will suggest which jobs to assess for noise, vibration, dust or thermal conditions.", "Beschreiben Sie kurz die Tätigkeiten während einer Schicht. Wir schlagen vor, bei welchen Tätigkeiten wir für die Arbeitskategorisierung Lärm, Vibrationen, Staub oder Raumklima messen sollten."),
        links: [
          ["/sluzby/pracovni-prostredi", t("Hygienická měření", "Workplace measurements", "Arbeitshygiene")],
          ["/mereni-pracovniho-prostredi-kategorizace-praci", t("Kategorizace prací", "Work categorisation", "Tätigkeitskategorisierung")],
          ["/sluzby/mereni-vibraci", t("Měření vibrací", "Vibration measurement", "Vibrationsmessung")],
          ["/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny", t("Vibrace řidičů VZV", "Forklift drivers and vibration", "Vibrationen bei Staplerfahrern")],
          ["/sluzby/mereni-mikroklimatu", t("Mikroklima", "Thermal conditions", "Raumklima")]
        ]
      },
      {
        title: t("Kolaudace a nový provoz", "Occupancy approval", "Bauabnahme und Betriebsstart"),
        hint: t("Podklady před měřením", "Before the site visit", "Vor dem Messtermin"),
        notes: [
          t("Označte v půdorysu pracovní místa a průchody.", "Mark workstations and walkways on the floor plan.", "Markieren Sie Arbeitsplätze und Verkehrswege im Grundriss."),
          t("Napište, kdy půjde zapnout osvětlení, vzduchotechniku a výrobní linku.", "Indicate when the lighting, ventilation and production equipment can be switched on.", "Geben Sie an, wann Beleuchtung, Lüftung und Produktionslinie eingeschaltet werden können."),
          t("Pokud se termín spuštění liší od termínu kolaudace, uveďte oba. Probereme, která měření lze spojit.", "If start-up and approval dates differ, include both. We will discuss which measurements can share a visit.", "Bei abweichenden Terminen nennen Sie Inbetriebnahme und Bauabnahme. Wir klären, welche Messungen sich kombinieren lassen.")
        ],
        text: t("Pošlete nám vyjádření hygieny, pokud ho máte. Projdeme požadavky a domluvíme s Vámi, co můžeme změřit před montáží strojů a co až za provozu.", "If you have a statement from the public health authority, send it to us. We will review it and discuss what can be measured before installation and what requires running equipment.", "Schicken Sie uns die Stellungnahme der Hygienebehörde, falls sie vorliegt. Wir prüfen die Anforderungen und klären mit Ihnen, was sich vor der Montage und was sich erst im Betrieb messen lässt."),
        links: [
          ["/mereni-pro-kolaudaci", t("Měření pro kolaudaci", "Measurements for approval", "Abnahmemessungen")],
          ["/podklady-pro-khs", t("Podklady pro KHS", "Documents for KHS", "Unterlagen für die KHS")],
          ["/sluzby/mereni-osvetleni", t("Osvětlení", "Lighting", "Beleuchtung")],
          ["/mereni-hluku-ceske-budejovice", t("Měření hluku", "Noise measurements", "Lärmmessungen")]
        ]
      },
      {
        title: t("Studie pro projektanty", "Studies for design teams", "Gutachten für Planungsbüros"),
        hint: t("Zadání pro výpočet", "Inputs for modelling", "Angaben für die Berechnung"),
        notes: [
          t("Hluk: která zařízení poběží současně a která zůstanou v provozu přes noc?", "Noise: which units run together and which remain in operation overnight?", "Lärm: Welche Anlagen laufen gleichzeitig und welche auch nachts?"),
          t("Rozptyl: přiložte dostupné údaje o výduších a znečišťujících látkách.", "Air dispersion: include available data on exhaust outlets and pollutants.", "Ausbreitung: Legen Sie vorhandene Angaben zu Abluftaustritten und Schadstoffen bei."),
          t("Pro obě studie vyznačte příjezdy, zásobování a plánované změny dopravy.", "For both studies, mark vehicle access, deliveries and planned traffic changes.", "Markieren Sie für beide Gutachten Zufahrten, Anlieferung und geplante Verkehrsänderungen.")
        ],
        text: t("Stačí nám popis záměru a dostupné výkresy. Navrhneme, které provozní stavy má smysl porovnat a jaké údaje potřebujeme od dodavatele technologie.", "Send us the project outline and any drawings you have. We will suggest which operating scenarios to compare and identify the data needed from the equipment supplier.", "Schicken Sie uns die Projektbeschreibung und die vorhandenen Pläne. Wir schlagen vor, welche Betriebszustände wir vergleichen und welche Angaben wir beim Anlagenlieferanten anfragen sollten."),
        links: [
          ["/sluzby/hlukove-studie", t("Hluková studie", "Noise study", "Schallgutachten")],
          ["/sluzby/rozptylove-studie", t("Rozptylová studie", "Air dispersion study", "Ausbreitungsrechnung")],
          ["/sluzby/vypocty-osvetleni", t("Výpočty osvětlení", "Lighting calculations", "Lichtberechnung")],
          ["/sluzby/technicke-prilohy", t("Přílohy k EIA", "EIA studies", "UVP-Fachbeiträge")]
        ]
      },
      {
        anchor: "mereni-emisi",
        title: t("Měření emisí a změny provozu", "Emissions and plant modifications", "Emissionen und Anlagenänderungen"),
        text: t("Provádíme autorizované měření emisí z kotelen, lakoven a dalších stacionárních zdrojů. Při změně paliva nebo filtrace prověříme podmínky povolení a podle potřeby upravíme provozní řád.",
          "Changing a filter in a paint shop or switching boiler fuel? We review the Czech permit conditions with you, propose measurements and update the operating rules where needed.",
          "Sie tauschen den Filter einer Lackieranlage aus oder wechseln den Brennstoff? Wir prüfen mit Ihnen die Auflagen des tschechischen Bescheids, schlagen Messungen vor und passen bei Bedarf die Betriebsvorschrift an."),
        hint: t("Co už máte k dispozici?", "Documents you may already have", "Vorhandene Unterlagen"),
        notes: [
          t("U stávajícího zdroje můžete přiložit povolení nebo poslední protokol.", "For an existing source, attach the permit or last report if available.", "Bei bestehenden Anlagen hilft uns der Bescheid oder der letzte Messbericht."),
          t("U nového záměru stačí pro první domluvu místo a popis technologie.", "For a new project, start with the site and process description.", "Bei einem neuen Vorhaben genügen zunächst der Standort und eine Beschreibung der Anlage.")
        ],
        links: [
          ["/sluzby/mereni-emisi", t("Měření emisí", "Emission measurement", "Emissionsmessung")],
          ["/mereni-emisi-kotelen", t("Emise z kotelen", "Boiler emissions", "Kesselemissionen")],
          ["/mereni-emisi-lakoven", t("Emise z výduchů lakoven", "Emissions from paint shop exhausts", "Abluft aus Lackieranlagen")],
          ["/sluzby/provozni-rady", t("Provozní řády", "Operating rules", "Betriebsvorschriften")],
          ["/sluzby/povoleni-provozu", t("Povolení provozu", "Operating permit", "Betriebsgenehmigung")],
          ["/sluzby/eia-oznameni-zameru", t("Oznámení záměru EIA", "EIA project notification", "Projektanzeige (EIA)")]
        ]
      }
    ],
    projects: t("Naše práce v jižních Čechách", "Our work in South Bohemia", "Unsere Projekte in Südböhmen"),
    featured: t("Měření vibrací na ruce v kovovýrobě", "Vibration in metalworking", "Vibrationen in der Metallbearbeitung"),
    story: t("Na pěti pracovních pozicích jsme měřili vibrace přenášené z motorového nářadí na ruce. V protokolu pro kategorizaci prací jsme výsledky přiřadili ke konkrétním činnostem.", "We measured hand-arm vibration from power tools across five job roles. Our report for work categorisation matched the results to each task.", "Wir haben die Hand-Arm-Vibrationen beim Einsatz von motorbetriebenen Werkzeugen für fünf Tätigkeitsprofile gemessen. Im Bericht haben wir die Messwerte den einzelnen Tätigkeiten zugeordnet."),
    vibrationQuote: t("Poptat měření vibrací", "Request vibration measurements", "Vibrationsmessung anfragen"),
    examples: [
      ["hala-pp", "2026", t("Automobilová výroba", "Automotive plant", "Automobilwerk"), t("Ve výrobním závodě jsme měřili hluk, mikroklima a organické látky v pracovním ovzduší. Pro každý faktor jsme předali samostatný protokol.", "We measured noise, thermal conditions and airborne organic compounds at a factory and supplied a separate report for each factor.", "Im Werk haben wir Lärm, Raumklima und organische Stoffe in der Luft gemessen und dazu drei getrennte Prüfberichte erstellt."), "Měření pracovního prostředí", t("Poptat měření pracovního prostředí", "Request workplace measurements", "Arbeitsplatzmessungen anfragen")],
      ["rozptyl-recyklace", "2025", t("Recyklace v areálu lomu", "Recycling at a quarry", "Recycling im Steinbruch"), t("Do rozptylové studie pro plánované středisko jsme zahrnuli drcení, třídění, manipulaci i dopravu. Vedle studie jsme zpracovali odborný posudek.", "Our air dispersion study for a proposed recycling centre covered crushing, screening, handling and traffic. We also prepared a separate expert assessment.", "Die Ausbreitungsrechnung für die geplante Anlage erfasste Brechen, Sieben, Materialumschlag und Verkehr. Ergänzend erstellten wir eine fachliche Stellungnahme."), "Rozptylové studie", t("Poptat rozptylovou studii", "Request an air dispersion study", "Ausbreitungsrechnung anfragen")],
      ["osvetleni-hala-kolaudace", "2015", t("Hala před montáží strojů", "Before machinery installation", "Vor dem Einbau der Maschinen"), t("Svářečské stroje v hale ještě nestály. Podle projektu jsme s vedoucím provozu určili budoucí místa obsluhy a změřili tam umělé osvětlení pro kolaudaci.", "Before the welding machines arrived, we used the plans with the site manager to locate future workstations and measured artificial lighting there for occupancy approval.", "Vor dem Einbau der Schweißmaschinen ermittelten wir mit der Betriebsleitung die künftigen Arbeitsplätze anhand der Pläne und maßen dort die künstliche Beleuchtung für die Bauabnahme."), "Kolaudační měření", t("Poptat měření ke kolaudaci", "Request measurements for approval", "Abnahmemessungen anfragen")],
    ] as const,
    more: t("Další realizace", "More projects", "Weitere Projekte"),
    contact: t("Kontakt na laboratoř", "Contact the laboratory", "Kontakt zum Labor"),
    proof: t("Akreditace a oprávnění", "Accreditation and authorisations", "Akkreditierung und Befugnisse"),
    directions: t("Mapa a kontakty", "Directions and contacts", "Anfahrt und Kontakt"),
    photo: t("Měření mikroklimatu v dílně údržby forem", "Thermal measurements in a mould maintenance workshop", "Raumklimamessung in der Formenwartung"),
    bread: t("Drobečková navigace", "Breadcrumbs", "Brotkrumennavigation")
  };
}
