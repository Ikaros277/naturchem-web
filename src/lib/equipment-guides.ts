import type { Locale } from "@/lib/i18n/locales";

const sources = {
  jrc: "https://assets.publishing.service.gov.uk/media/6788e03ed0561c11b91d04aa/CD4-H_-_ANNEX8_1.PDF#page=73",
  osha: "https://www.osha.gov/otm/section-2-health-hazards/chapter-3",
  pcf: "https://www.pcfelettronica.it/en/our-voc-detector/",
  dual: "https://www.pcfelettronica.it/en/mod-c-2011/",
  portable: "https://www.pcfelettronica.it/en/mod-8807-nr/"
};

type Guide = {
  title: string; lead: string; sections: [string, string][];
  example: string; takeaway: string; cta: string;
};

export const guides = [
  {
    slug: "jak-vybrat-fid-analyzator", target: "portable-monitors",
    refs: [[sources.jrc, "JRC · Monitoring of Emissions to Air and Water, TVOC"], [sources.dual, "PCF Elettronica · C 2011"]],
    cs: {
      title: "Jak vybrat FID analyzátor pro měření emisí",
      lead: "V protokolu z lakovny najdete koncentraci v mg C/m³. Ve druhém provozu potřebujete vedle souhrnné hodnoty také podíl metanu. Pro obě zakázky hledáte FID, požadavky na přístroj se ale liší.",
      sections: [
        ["Jaký údaj má přístroj poskytnout?", "Plamenoionizační detektor (FID) měří proud iontů vznikajících ve vodíkovém plameni. Na různé organické látky reaguje různě. Ze samotné souhrnné hodnoty nezjistíte, kolik směs obsahuje například toluenu. Pro stanovení jednotlivých látek se posuzuje i způsob jejich oddělení a identifikace."],
        ["Kdy potřebujete samostatný údaj o metanu", "Pokud má výstup obsahovat i nemetánové uhlovodíky, vyjasněte si, zda má přístroj měřit obě veličiny současně a jak bude metan rozlišen. Při proměnlivém provozu mohou po sobě odečtené hodnoty zachytit rozdílné fáze výroby."],
        ["Co rozhoduje o sestavě", "Uveďte obvyklé koncentrace i krátké špičky, teplotu a vlhkost plynu. U přenosné sestavy záleží také na přístupu k výduchu, vzdálenosti od místa odběru a dostupnosti napájení. Tyto údaje ovlivní výběr sondy, vedení i příslušenství."]
      ],
      example: "Dvě měřicí skupiny porovnávají modely PCF. První potřebuje při výjezdech sledovat celkové VOC. Může začít u modelu 2005. Druhá potřebuje současně sledovat také metan. K porovnání proto zahrne dvoukanálový C 2011. Vhodnost pro daný rozsah a metodu je třeba ověřit u konkrétní sestavy.",
      takeaway: "Pro návrh postačí stránka staršího protokolu s názvem veličiny, jednotkou a rozsahem výsledků. Údaje o zákazníkovi můžete zakrýt. Přístroj Vám po domluvě předvedeme.",
      cta: "Porovnat přenosné analyzátory"
    },
    en: {
      title: "Choosing a portable FID for stack testing",
      lead: "Start with the quantity the report must show. Total organic carbon and a separate methane result call for different instrument configurations.",
      sections: [
        ["What does the reading represent?", "A flame ionisation detector measures an ion current in a hydrogen flame. Its response varies with the compound. A total reading cannot tell you the concentration of toluene in a mixture."],
        ["Measuring methane separately", "For non-methane hydrocarbons, check how the system distinguishes methane. If emissions change during a production cycle, sequential readings can represent different operating conditions."],
        ["Field conditions", "Specify the expected range, short peaks, moisture, gas temperature, distance to the port and power supply. These determine the sampling equipment as well as the analyser."]
      ],
      example: "For total VOC during site visits, consider the PCF 2005. For simultaneous methane and total VOC readings, compare it with the dual FID C 2011. Check the complete setup against the required method.",
      takeaway: "Send an anonymised result page showing the quantity, units and typical values. We can demonstrate the equipment and recommend a configuration.",
      cta: "Compare portable analysers"
    },
    de: {
      title: "Einen tragbaren FID für Emissionsmessungen auswählen",
      lead: "Welche Messgröße soll im Bericht stehen? Ein Summenwert und eine zusätzliche Methanmessung stellen unterschiedliche Anforderungen an das Gerät.",
      sections: [
        ["Aussagekraft des Messwerts", "Ein Flammenionisationsdetektor misst den Ionenstrom in einer Wasserstoffflamme. Verschiedene Verbindungen liefern unterschiedliche Signale. Aus einem Summenwert lässt sich der Toluolgehalt eines Gemischs allein nicht bestimmen."],
        ["Methan getrennt erfassen", "Für Nichtmethankohlenwasserstoffe ist zu klären, wie Methan abgetrennt wird. Bei wechselnden Betriebszuständen können aufeinanderfolgende Messungen unterschiedliche Produktionsphasen erfassen."],
        ["Messbedingungen vor Ort", "Nennen Sie den Konzentrationsbereich, kurzzeitige Spitzen, Feuchte, Gastemperatur, Leitungsweg und Stromversorgung. Diese Angaben helfen bei der Auswahl der Sonde und der Probenleitung."]
      ],
      example: "Für Gesamt-VOC bei mobilen Einsätzen kommt der PCF 2005 in Betracht. Für die gleichzeitige Messung von Methan und Gesamt-VOC lohnt sich der Vergleich mit dem C 2011 mit zwei FID. Die Eignung hängt vom Verfahren und der gesamten Messkette ab.",
      takeaway: "Senden Sie uns eine anonymisierte Seite des Messberichts mit Messgröße, Einheit und typischen Werten. Wir prüfen die Konfiguration.",
      cta: "Tragbare Analysatoren vergleichen"
    }
  },
  {
    slug: "rozdil-fid-pid", target: "detectors-fid-pid-tcd",
    refs: [[sources.osha, "OSHA · Technical Manual, II:3, Photoionization Detectors"], [sources.pcf, "PCF Elettronica · FID, PID, TCD"], [sources.portable, "PCF Elettronica · 8807/NR"]],
    cs: {
      title: "FID a PID: jak se liší odezva detektorů",
      lead: "V provozu se střídají dvě čisticí směsi. Po změně přípravku ukazuje přenosný PID podstatně méně. Než změnu připíšete lepšímu odsávání, porovnejte složení přípravků.",
      sections: [
        ["Co zachytí PID", "Fotoionizační detektor využívá ultrafialovou lampu. K ionizaci konkrétní látky musí mít fotony dostatečnou energii. Na některé složky směsi proto detektor s danou lampou vůbec nemusí reagovat. Citlivost i přepočtový faktor se liší podle látky a lampy."],
        ["Jak reaguje FID", "Plamenoionizační detektor využívá vodíkový plamen. Dobře reaguje na řadu uhlovodíků. Odezva přepočtená na uhlík se může u kyslíkatých organických látek lišit od odezvy kalibračního plynu. Při výběru řešte i přívod provozních plynů a podmínky na místě."],
        ["Když potřebujete určit konkrétní složku", "U směsi přispívá k výsledku několik látek současně. Ke stanovení jednotlivých složek může být vhodná chromatografická separace. Pokud máte předepsanou měřicí metodu, vycházejte při volbě celé sestavy z jejího rozsahu použití."]
      ],
      example: "Podle technické příručky OSHA má benzen ionizační energii 9,25 eV a dichlormethan 11,35 eV. Lampa 10,6 eV má dost energie pro ionizaci benzenu. U dichlormethanu je pod potřebným prahem. Nízký údaj z takového PID proto nevylučuje přítomnost dichlormethanu.",
      takeaway: "Pošlete názvy látek nebo bezpečnostní list, u stávajícího PID také označení lampy. Uveďte, zda vybíráte celý analyzátor, nebo detektor do vlastní sestavy.",
      cta: "Detektory pro vestavbu do přístroje"
    },
    en: {
      title: "FID and PID: differences in detector response",
      lead: "A PID reading falls when a workshop changes cleaning solvents. Check the composition of the new mixture before attributing the change to ventilation.",
      sections: [
        ["Photoionisation", "A PID uses an ultraviolet lamp. Photon energy must be sufficient to ionise the target compound. Response factors depend on the compound and lamp."],
        ["Flame ionisation", "An FID uses a hydrogen flame and responds well to many hydrocarbons. Oxygenated compounds can give a different response per unit of carbon from the calibration gas. Consider the supply of operating gases."],
        ["Individual compounds", "Several substances may contribute to a reading. Consider separation by gas chromatography if you need individual results. Check the method required for the application."]
      ],
      example: "OSHA lists ionisation energies of 9.25 eV for benzene and 11.35 eV for dichloromethane. A 10.6 eV lamp can ionise benzene but is below the threshold for dichloromethane. A low reading cannot exclude the latter.",
      takeaway: "Send the names of the compounds or a safety data sheet. Let us know whether you need a complete analyser or a detector module.",
      cta: "Compare detector modules"
    },
    de: {
      title: "FID und PID: Unterschiede im Ansprechverhalten",
      lead: "Nach einem Wechsel des Reinigungsmittels zeigt ein PID weniger an. Prüfen Sie die Zusammensetzung beider Produkte, bevor Sie den Rückgang der Absaugung zuschreiben.",
      sections: [
        ["Photoionisation", "Ein PID arbeitet mit einer UV-Lampe. Die Photonenenergie muss zur Ionisation des jeweiligen Stoffes ausreichen. Die Korrekturfaktoren hängen vom Stoff und von der Lampe ab."],
        ["Flammenionisation", "Ein FID nutzt eine Wasserstoffflamme und spricht auf viele Kohlenwasserstoffe an. Bei sauerstoffhaltigen Verbindungen kann die Empfindlichkeit je Kohlenstoffeinheit vom Kalibriergas abweichen. Berücksichtigen Sie auch die Gasversorgung."],
        ["Einzelne Stoffe bestimmen", "Mehrere Stoffe können zum Signal beitragen. Für Einzelwerte kommt eine gaschromatographische Trennung infrage. Prüfen Sie die Vorgaben des Messverfahrens."]
      ],
      example: "OSHA nennt für Benzol eine Ionisierungsenergie von 9,25 eV und für Dichlormethan 11,35 eV. Eine Lampe mit 10,6 eV kann Benzol ionisieren. Für Dichlormethan reicht ihre Energie nicht aus. Ein niedriger Messwert schließt Dichlormethan deshalb nicht aus.",
      takeaway: "Senden Sie uns die Stoffnamen oder ein Sicherheitsdatenblatt. Benötigen Sie ein komplettes Gerät oder einen Detektor zum Einbau?",
      cta: "Detektoren zum Einbau vergleichen"
    }
  },
  {
    slug: "sestava-pro-mereni-toc", target: "accessories",
    refs: [[sources.jrc, "JRC · Monitoring of Emissions to Air and Water, TVOC"], [sources.dual, "PCF Elettronica · C 2011"]],
    cs: {
      title: "Jak sestavit vybavení pro měření TOC na výduchu",
      lead: "U výduchu může být místo pro sondu, zatímco analyzátor musí stát o patro níž. Před objednávkou proto zjistěte, jak daleko skutečně povede vzorek plynu a za jakých podmínek má dorazit do přístroje.",
      sections: [
        ["Co znamená údaj v mg C/m³", "Při tomto měření se výsledek pro plynné a těkavé organické látky vyjadřuje jako hmotnost uhlíku v objemu plynu. Částice zachycené na filtru se do analyzátoru nedostanou. Pokud provoz požaduje obsah uhlíku v prachu, je třeba zvolit jiné stanovení."],
        ["Od odběrového místa k analyzátoru", "Sonda musí odpovídat přístupu k měřicímu místu a podmínkám v potrubí. Filtrace chrání přístroj před částicemi. Při ochlazení vlhkého plynu může dojít ke kondenzaci a ke ztrátě části sledovaných látek. Při návrhu vyhřívané trasy proto posuďte také filtr a spoje."],
        ["Co zahrnout do nabídky", "Vedle analyzátoru, sondy a vedení si nechte rozepsat provozní plyny, zdroj nulového vzduchu, kalibrační směsi, napájení i záznam dat. U některých přístrojů je část příslušenství vestavěná. Požadavky na kontroly před měřením a po něm ověřte v použité metodě."]
      ],
      example: "Od příruby k okraji plošiny jsou 3 m, sestup po konstrukci měří 5 m a vzdálenost k vozidlu další 4 m. Vedení kopíruje tuto trasu, takže vychází 12 m ještě před započtením rezervy na bezpečné uložení a připojení. Výrobce musí pro danou délku potvrdit přípustné provozní podmínky sestavy.",
      takeaway: "K návrhu pošlete fotografii odběrového místa bez citlivých údajů, délku trasy a popis plynu. Doplňte typ přístroje, pokud ho už máte. Posoudíme, které části stávající sestavy lze využít.",
      cta: "Sondy, vedení a příslušenství"
    },
    en: {
      title: "Equipment for stack gas TOC measurements",
      lead: "The sampling port may be one level above the analyser. Check the actual route of the sample line before specifying the equipment.",
      sections: [
        ["Results in mg C/m³", "The result expresses the carbon in gaseous and vaporous organic compounds per volume of gas. Particles retained by the filter do not reach the analyser."],
        ["From the probe to the analyser", "The probe must fit the sampling port and process conditions. Filtration protects the analyser. Condensation can remove part of the target compounds, so consider the filter and connections when specifying a heated line."],
        ["What to include in a quotation", "Check operating gases, zero air, calibration mixtures, power supply and data recording. Some components may already be integrated. Check the required system tests against the measurement method."]
      ],
      example: "A route across a platform (3 m), down a structure (5 m) and to the vehicle (4 m) adds up to 12 m before any allowance for connections. Confirm the permitted line length for the proposed equipment.",
      takeaway: "Send a photo of the port, the route length, gas conditions and the model of your existing analyser. We will check the accessories you need.",
      cta: "Probes, lines and accessories"
    },
    de: {
      title: "Messausrüstung für TOC im Abgas",
      lead: "Der Messstutzen liegt mitunter ein Stockwerk über dem Analysator. Prüfen Sie vor der Bestellung den tatsächlichen Verlauf der Probenleitung.",
      sections: [
        ["Ergebnisse in mg C/m³", "Das Ergebnis gibt die Kohlenstoffmasse gas- und dampfförmiger organischer Stoffe je Gasvolumen an. Am Filter abgeschiedene Partikel gelangen nicht zum Analysator."],
        ["Von der Sonde zum Gerät", "Die Sonde muss zum Stutzen und zu den Prozessbedingungen passen. Der Filter schützt das Gerät. Kondensation kann zu Stoffverlusten führen. Beziehen Sie bei der Auslegung der beheizten Leitung auch Filter und Verbindungen ein."],
        ["Umfang des Angebots", "Klären Sie die Versorgung mit Betriebsgasen, Nullluft, Kalibriergasen und Strom sowie die Datenerfassung. Ein Teil der Ausrüstung kann integriert sein. Die erforderlichen Prüfungen richten sich nach dem Messverfahren."]
      ],
      example: "Die Leitung verläuft 3 m über die Bühne, 5 m nach unten und 4 m zum Fahrzeug. Das ergibt 12 m vor Berücksichtigung der Anschlussreserve. Lassen Sie sich die zulässige Leitungslänge für das vorgesehene System bestätigen.",
      takeaway: "Schicken Sie uns ein Foto der Messstelle, die Leitungslänge, die Gasbedingungen und den Gerätetyp. Wir prüfen, welches Zubehör Sie benötigen.",
      cta: "Sonden, Leitungen und Zubehör"
    }
  }
] satisfies Array<{ slug: string; target: string; refs: [string, string][] } & Record<Locale, Guide>>;

export const guideLabels = {
  cs: ["Jak vybrat měřicí techniku", "Modelový příklad", "Zdroje", "Poptat sestavu"],
  en: ["Choosing measurement equipment", "Worked example", "Sources", "Request a quote"],
  de: ["Auswahl der Messtechnik", "Beispiel", "Quellen", "Angebot anfordern"]
};
