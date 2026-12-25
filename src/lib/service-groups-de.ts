export type ServiceGroupItem = {
  title: string;
  href: string;
  text: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  /** What the group covers and how customers use it. */
  intro: string;
  items: ServiceGroupItem[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "mericke-sluzby",
    title: "Akkreditierte und autorisierte Messungen",
    intro:
      "Messungen von Emissionen, Lärm und Arbeitsbedingungen mit Berichten für Betriebe und Behörden.",
    items: [
      {
        title: "Messungen am Arbeitsplatz",
        href: "/sluzby/pracovni-prostredi",
        text: "Wir messen Staub, chemische Stoffe, Lärm, Mikroklima, Beleuchtung und Schwingungen. Die Protokolle dienen etwa der Einstufung von Tätigkeiten oder als Unterlage für die KHS."
      },
      {
        title: "Messung von Wärme- und Kältebelastung",
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        text: "Wir bewerten die Wärme- oder Kältebelastung anhand der Tätigkeit und der Aufenthaltsdauer unter diesen Bedingungen."
      },
      {
        title: "Diisocyanat-Messung (MDI, TDI, HDI)",
        href: "/sluzby/mereni-diisokyanatu",
        text: "Bei Arbeiten mit PUR-Schäumen, Lacken und Klebstoffen messen wir die Exposition durch personenbezogene oder ortsfeste Probenahmen."
      },
      {
        title: "Lärmmessung und Akustik",
        href: "/sluzby/mereni-hluku",
        text: "Wir messen Lärm an Anlagen, an Arbeitsplätzen und in der Umgebung von Betrieben."
      },
      {
        title: "Emissionsmessungen aus stationären Quellen",
        href: "/sluzby/mereni-emisi",
        text: "Wir messen Emissionen aus Kesselanlagen, Lackierereien, Blockheizkraftwerken und Fertigungsanlagen. Welche Stoffe wir erfassen, hängt von der Quelle ab."
      },
      {
        title: "Vibrationsmessungen",
        href: "/sluzby/mereni-vibraci",
        text: "Wir messen Hand-Arm- und Ganzkörperschwingungen, etwa bei der Arbeit mit Werkzeugen oder beim Führen von Fahrzeugen."
      },
      {
        title: "Beleuchtungsmessungen",
        href: "/sluzby/mereni-osvetleni",
        text: "Wir messen die Beleuchtung an Arbeitsplätzen im Gebäude und im Freien. Das Protokoll dient der Einstufung von Tätigkeiten oder der Bauabnahme."
      },
      {
        title: "Mikroklimamessungen",
        href: "/sluzby/mereni-mikroklimatu",
        text: "Temperatur, Luftfeuchtigkeit und Luftströmung an Arbeitsplätzen."
      }
    ]
  },
  {
    id: "studie-vypocty",
    title: "Studien, Berechnungen und Modellierung",
    intro:
      "Ausbreitungs-, Lärm- und Lichtstudien für Bauvorhaben und Betriebsänderungen.",
    items: [
      {
        title: "Ausbreitungsstudien",
        href: "/sluzby/rozptylove-studie",
        text: "Wir berechnen, wie sich ein neuer oder veränderter Betrieb auf die Luftqualität in der Umgebung auswirkt."
      },
      {
        title: "Lärmstudien",
        href: "/sluzby/hlukove-studie",
        text: "Wir berechnen, wie sich der Lärm von Anlagen, Werksgeländen oder Verkehr in der Umgebung auswirkt."
      },
      {
        title: "Akustische Berichte",
        href: "/sluzby/akusticke-posudky",
        text: "Wir beurteilen Lärm aus Anlagen und Technikräumen innerhalb von Gebäuden und empfehlen bei Bedarf Maßnahmen."
      },
      {
        title: "Lichtberechnungen",
        href: "/sluzby/vypocty-osvetleni",
        text: "Wir vergleichen die Anordnung der Leuchten und den Lichteinfall durch Fenster und Oberlichter."
      },
      {
        title: "Modellberechnungen",
        href: "/sluzby/modelove-vypocty",
        text: "Wir vergleichen Standorte von Anlagen und Betriebsvarianten im Hinblick auf Luftqualität und Lärm."
      },
      {
        title: "Immissions- und Lärmauswirkungen von Projekten",
        href: "/sluzby/imisni-dopady",
        text: "Wir betrachten Luftqualität und Lärm für denselben Projektstand, damit sich die Ergebnisse gemeinsam nutzen lassen."
      }
    ]
  },
  {
    id: "povolovaci-podklady",
    title: "Genehmigung und amtliche Dokumentation",
    intro:
      "Gutachten, Betriebsvorschriften und Unterlagen für Quellen- und integrierte Genehmigungen.",
    items: [
      {
        title: "Gutachten",
        href: "/sluzby/odborne-posudky",
        text: "Wir erstellen Gutachten nach dem tschechischen Luftschutzgesetz für neue Quellen und geänderte Anlagen."
      },
      {
        title: "Betriebsvorschriften",
        href: "/sluzby/provozni-rady",
        text: "Wir erstellen Betriebsvorschriften für Emissionsquellen und passen bestehende Vorschriften an den tatsächlichen Betrieb an."
      },
      {
        title: "Quelle Betriebserlaubnis",
        href: "/sluzby/povoleni-provozu",
        text: "Wir erstellen den Antrag und die Fachunterlagen für eine neue oder geänderte Betriebsgenehmigung und können sie für Sie einreichen."
      },
      {
        title: "IPPC- und Genehmigungsänderungen",
        href: "/sluzby/ippc-integrovana-povoleni",
        text: "Wir erstellen den Antrag auf eine integrierte Genehmigung oder deren Änderung, bereiten die Anlagen vor und können den Antrag für Sie einreichen."
      }
    ]
  },
  {
    id: "eia-investice",
    title: "UVP und Investitionsvorbereitung",
    intro:
      "Projektanmeldungen und Fachunterlagen für die Umweltverträglichkeitsprüfung.",
    items: [
      {
        title: "Umweltverträglichkeitsprüfung (EIA) in Tschechien",
        href: "/sluzby/eia-oznameni-zameru",
        text: "Wir erstellen die Vorhabenanzeige für die tschechische UVP und stimmen die Fachanlagen ab."
      },
      {
        title: "UVP-Scoping",
        href: "/sluzby/zjistovaci-rizeni-eia",
        text: "Wir liefern Fachbeiträge für die Vorprüfung im tschechischen UVP-Verfahren."
      },
      {
        title: "Fachunterlagen für Planer und Projektwerber",
        href: "/sluzby/technicke-prilohy",
        text: "Wir erstellen Fachanlagen zu Ausbreitung, Lärm, Verkehr und Emissionen anhand der vorgesehenen Nutzung."
      }
    ]
  },
  {
    id: "evidence-reporting",
    title: "Betriebsaufzeichnungen, Berichterstattung und gesetzgeberische Unterstützung",
    intro:
      "ISPOP-Berichte, Betriebsaufzeichnungen und Berechnung von Treibhausgasemissionen.",
    items: [
      {
        title: "ISPOP und integrierte Aufzeichnungen zur Verschmutzungsberichterstattung",
        href: "/sluzby/ispop",
        text: "Wir prüfen Ihre Betriebsdaten und erstellen die Meldung. Mit Vollmacht reichen wir sie in ISPOP für Sie ein."
      },
      {
        title: "THG und Treibhausgase",
        href: "/sluzby/ghg-overovani",
        text: "Wir berechnen Treibhausgasemissionen, prüfen Eingangsdaten und erstellen Berichtsunterlagen."
      },
      {
        title: "Chemische Stoffe im Betrieb",
        href: "/sluzby/chemicke-latky",
        text: "Wir prüfen Lagerung, Kennzeichnung und Sicherheitsdatenblätter der Stoffe, die Sie in der Produktion verwenden."
      }
    ]
  },
  {
    id: "skoleni-podpora",
    title: "Schulung und fachliche Unterstützung",
    intro:
      "Schulungen zum Chemikalienrecht, Sicherheitsdatenblätter, Kennzeichnung und Lagerung.",
    items: [
      {
        title: "Schulung zum Chemikalienrecht",
        href: "/sluzby/skoleni-chemicke-legislativy",
        text: "Wir erklären die Vorschriften anhand der Stoffe und Gemische, mit denen Ihre Beschäftigten arbeiten."
      },
      {
        title: "Sicherheitsdatenblätter und Kennzeichnung",
        href: "/sluzby/bezpecnostni-listy",
        text: "Wir erstellen neue Sicherheitsdatenblätter, überarbeiten vorhandene und prüfen die Angaben zur Kennzeichnung."
      }
    ]
  }
];
