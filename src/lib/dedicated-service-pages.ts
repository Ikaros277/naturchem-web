export type DedicatedServicePage = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  /** Nadpis seznamu v hlavním panelu (výchozí: Co zajišťujeme) */
  scopeHeading?: string;
  /** Nadpis postranního panelu v hero */
  heroPanelTitle?: string;
  contactService: string;
  faqCategoryId?: string;
  /** Service-specific answers; other services retain their category FAQ. */
  faqItems?: import("@/lib/faq").FaqItem[];
  scope: string[];
  whenNeeded: string[];
  practicalSituations: string[];
  docs: string[];
  outputs: string[];
  commonMistakes: string[];
  relatedLinks: { title: string; href: string; description: string }[];
};

export const dedicatedServicePages: Record<string, DedicatedServicePage> = {
  "hlukove-studie": {
    slug: "sluzby/hlukove-studie",
    title: "Hluková studie pro KHS a stavební úřad",
    description:
      "Spočítáme hluk z výroby, VZT i dopravy u okolních domů. Pro cenovou nabídku pošlete situaci stavby, zdroje hluku a provozní dobu.",
    intro:
      "Hluková studie výpočtem ukáže, jak plánovaná stavba nebo změna provozu ovlivní okolní domy. Pro KHS nebo stavební úřad v ní posoudíme technologie i dopravu. Můžeme porovnat například dvě polohy vzduchotechniky a navrhnout tišší variantu.",
    scopeHeading: "Co hluková studie vyřeší",
    contactService: "Hlukové studie",
    faqCategoryId: "hluk",
    scope: [
      "Zpracujeme výpočet hluku technologií, areálů, **VZT**, tepelných čerpadel a dopravy",
      "Posoudíme denní i noční režim a varianty umístění zdroje",
      "Vyhodnotíme výsledky vůči limitům a **chráněnému venkovnímu prostoru**",
      "Navrhneme odhlučnění nebo úpravu provozu při hrozbě překročení limitu"
    ],
    whenNeeded: [
      "Vzniká nový zdroj hluku nebo měníte technologii",
      "**KHS**, stavební úřad nebo **EIA** požaduje hlukovou studii",
      "Probíhá **kolaudace**, změna užívání nebo stížnost okolí",
      "Ověřujete účinnost **protihlukového** opatření před realizací"
    ],
    practicalSituations: [
      "hluková studie pro venkovní jednotky tepelných čerpadel a VZT",
      "hluková studie průmyslového areálu s nočním provozem",
      "posouzení hluku dopravy v areálu nebo obslužné komunikace",
      "hluková studie jako příloha EIA nebo projektové dokumentace"
    ],
    docs: [
      "situace záměru a umístění zdrojů hluku",
      "projektová dokumentace nebo technické listy zařízení",
      "provozní režim v denní a noční době",
      "požadavek **KHS**, stavebního úřadu nebo příslušného úřadu"
    ],
    outputs: [
      "**hluková studie** s výpočtem a vyhodnocením",
      "návrh **protihlukových** nebo provozních opatření",
      "podklad pro **KHS**, **stavební řízení**, kolaudaci nebo EIA"
    ],
    commonMistakes: [
      "Záměna hlukové studie za měření hluku u dosud nerealizovaného záměru",
      "Neúplné údaje o nočním režimu provozu",
      "Opomenutí souběhu více zdrojů hluku v areálu"
    ],
    relatedLinks: [
      {
        title: "Měření hluku a akustika",
        href: "/sluzby/mereni-hluku",
        description: "Terénní měření a ověření skutečného hluku v provozu."
      },
      {
        title: "Měření hluku ke kolaudaci",
        href: "/mereni-hluku-ke-kolaudaci",
        description: "Kdy stačí hluková studie a kdy úřad požaduje měření."
      },
      {
        title: "Hluková studie, nebo měření hluku?",
        href: "/poradna/kdy-je-potreba-hlukova-studie-a-kdy-mereni-hluku",
        description: "Praktické rozlišení studie a měření podle účelu a fáze projektu."
      },
      {
        title: "EIA a oznámení záměru",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Hluková studie bývá častou přílohou záměrů s vlivem na okolí."
      }
    ]
  },
  "odborne-posudky": {
    slug: "sluzby/odborne-posudky",
    title: "Odborné posudky pro ochranu ovzduší",
    description:
      "Zpracujeme odborný posudek pro nový zdroj nebo změnu technologie. Prověříme podklady k povolení provozu a návaznost na měření emisí.",
    intro:
      "Zpracujeme odborný posudek pro nový stacionární zdroj nebo změnu technologie. V posudku navážeme na dostupná měření emisí a podmínky povolení provozu.",
    contactService: "Odborné posudky",
    faqCategoryId: "eia",
    scope: [
      "Zpracujeme posudek ke zdroji, změně technologie nebo kapacity",
      "Propojíme **měření emisí**, **rozptylovou studii** a provozní řád",
      "Připravíme vyjádření k výzvě krajského úřadu nebo **ČIŽP**",
      "Shrnutí pro investora před podáním žádosti o **povolení provozu**"
    ],
    whenNeeded: [
      "Plánujete nový zdroj nebo změnu technologie",
      "Měníte kapacitu, palivo, filtraci nebo provozní režim",
      "Úřad požaduje posudek v řízení o **povolení provozu**",
      "Potřebujete technicky podložené stanovisko"
    ],
    practicalSituations: [
      "odborný posudek pro novou lakovací technologii",
      "posudek ke změně spalovacího zdroje nebo kogenerační jednotky",
      "odborné vyjádření k doplnění žádosti o povolení provozu",
      "posouzení návaznosti měření emisí a rozptylové studie"
    ],
    docs: [
      "technický popis zdroje nebo technologie",
      "projektová dokumentace a situace areálu",
      "**povolení provozu**, rozhodnutí nebo výzva úřadu",
      "dostupné **protokoly** z měření, emisní údaje a provozní režim"
    ],
    outputs: [
      "**odborný posudek** nebo odborné vyjádření",
      "shrnutí podkladů a závěrů pro správní řízení",
      "doporučení návazných kroků, měření nebo dokumentace"
    ],
    commonMistakes: [
      "Posuzování technologie bez aktuálních provozních údajů",
      "Chybějící návaznost na povolení provozu a limity",
      "Neúplné podklady k výduchům, filtraci nebo režimu zdroje"
    ],
    relatedLinks: [
      {
        title: "Rozptylové studie",
        href: "/sluzby/rozptylove-studie",
        description: "Imisní posouzení často navazuje na odborný posudek."
      },
      {
        title: "Provozní řády",
        href: "/sluzby/provozni-rady",
        description: "Provozní dokumentace zdroje po povolení nebo změně provozu."
      }
    ]
  },
  "provozni-rady": {
    slug: "sluzby/provozni-rady",
    title: "Provozní řády zdrojů znečišťování ovzduší",
    description:
      "Zpracujeme provozní řád zdroje znečišťování ovzduší. Při změně filtrace, výkonu nebo paliva upravíme stávající řád podle skutečného provozu.",
    intro:
      "Vypracujeme provozní řád nebo upravíme stávající po změně filtrace, paliva či výkonu. Doplníme podmínky podle skutečného provozu, platného povolení a požadavků na měření emisí.",
    contactService: "Provozní řády",
    faqCategoryId: "eia",
    scope: [
      "Připravíme nový **provozní řád** zdroje znečišťování ovzduší",
      "Aktualizujeme po změně technologie, výduchu nebo havarijních postupů",
      "Sladíme s povolením provozu a posledním měřením emisí",
      "Upravíme na výzvu krajského úřadu nebo **ČIŽP**"
    ],
    whenNeeded: [
      "Plánujete nový zdroj nebo změnu **povolení provozu**",
      "Měníte technologii, palivo, výduch nebo odlučovací zařízení",
      "**Provozní řád** neodpovídá skutečnému provozu",
      "Krajský úřad nebo **ČIŽP** požaduje úpravu dokumentace"
    ],
    practicalSituations: [
      "aktualizace provozního řádu po výměně filtrace",
      "provozní řád pro lakovnu nebo technologický výduch",
      "doplnění provozních režimů po změně kapacity",
      "sjednocení dokumentace s výsledky měření emisí"
    ],
    docs: [
      "stávající **provozní řád** a **povolení provozu**",
      "popis technologie, filtrace, výduchů a havarijních stavů",
      "**protokoly** z **měření emisí** a provozní evidence",
      "výzva nebo požadavek úřadu"
    ],
    outputs: [
      "**provozní řád** nebo aktualizace **provozního řádu**",
      "přehled zapracovaných provozních podmínek",
      "doporučení pro návaznou evidenci a měření"
    ],
    commonMistakes: [
      "Provozní řád neodpovídá skutečné technologii",
      "Chybí vazba na měřené znečišťující látky a limity",
      "Dokumentace neřeší nestandardní nebo havarijní stavy"
    ],
    relatedLinks: [
      {
        title: "Měření emisí",
        href: "/sluzby/mereni-emisi",
        description: "Měřicí výstupy často tvoří podklad pro provozní řád."
      },
      {
        title: "ISPOP a souhrnná provozní evidence",
        href: "/sluzby/ispop",
        description: "Provozní řád navazuje na evidenci a hlášení provozu."
      }
    ]
  },
  "ippc-integrovana-povoleni": {
    slug: "sluzby/ippc-integrovana-povoleni",
    title: "Integrované povolení IPPC a jeho změny",
    description:
      "Připravíme a podáme žádost o integrované povolení IPPC nebo jeho změnu. Při rozšíření výroby porovnáme návrh s platným povolením.",
    intro:
      "Zpracujeme žádost o **integrované povolení IPPC** nebo jeho změnu a zajistíme podání za klienta. Sladíme odborné přílohy, měření a provozní údaje.",
    contactService: "IPPC a integrovaná povolení",
    faqCategoryId: "eia",
    scope: [
      "Připravíme podklady pro nové **integrované povolení** nebo změnu **IPPC**",
      "Zpracujeme žádost a zajistíme podání za klienta",
      "Sjednotíme měření, studie a provozní vstupy v jednom celku",
      "Popíšeme změnu vůči stávajícímu povolení a BAT",
      "Doplníme dokumentaci po připomínkách krajského úřadu"
    ],
    whenNeeded: [
      "Plánujete nové **integrované povolení**",
      "Řešíte podstatnou nebo nepodstatnou změnu **IPPC**",
      "Měníte kapacitu, technologii nebo emisní parametry",
      "Úřad požaduje doplnění podkladů"
    ],
    practicalSituations: [
      "změna technologie v zařízení s integrovaným povolením",
      "doplnění měření a studií k žádosti o změnu IPPC",
      "sjednocení provozních údajů, emisních podkladů a dokumentace",
      "reakce na připomínky úřadu během řízení"
    ],
    docs: [
      "aktuální **integrované povolení** a popis změny",
      "projektová dokumentace a technologické schéma",
      "provozní data, měření, bilance a evidence",
      "výzva úřadu nebo seznam požadovaných doplnění"
    ],
    outputs: [
      "odborné podklady pro **IPPC** nebo změnu **integrovaného povolení**",
      "žádost o integrované povolení nebo jeho změnu a podání v dohodnutém rozsahu",
      "koordinační přehled měření, studií a provozních údajů",
      "doplnění dokumentace pro správní řízení"
    ],
    commonMistakes: [
      "Oddělené řešení měření a povolovací dokumentace bez společného závěru",
      "Neaktuální údaje o kapacitě, režimu nebo výduších",
      "Podklady bez jasného rozlišení stávajícího a navrhovaného stavu"
    ],
    relatedLinks: [
      {
        title: "Odborné posudky",
        href: "/sluzby/odborne-posudky",
        description: "Technické posouzení změn zdrojů a zařízení."
      },
      {
        title: "EIA a oznámení záměru",
        href: "/sluzby/eia-oznameni-zameru",
        description: "U větších změn může IPPC navazovat na proces EIA."
      }
    ]
  },
  "eia-oznameni-zameru": {
    slug: "sluzby/eia-oznameni-zameru",
    title: "EIA a oznámení záměru",
    description:
      "Zpracujeme oznámení záměru EIA i jednotlivé přílohy pro projektanta. Ve studiích hluku a ovzduší vyjdeme ze stejných údajů o výrobě a dopravě.",
    intro:
      "Zpracujeme oznámení záměru pro posouzení vlivů na životní prostředí (EIA). Podklady k ovzduší, hluku a dopravě sjednotíme podle stejné varianty projektu.",
    contactService: "EIA a oznámení záměru",
    faqCategoryId: "eia",
    scope: [
      "Zpracujeme oznámení záměru podle zákona o **EIA**",
      "Sjednotíme rozptylové, hlukové a dopravní přílohy",
      "Připravíme **technické přílohy** pro investora a zpracovatele **EIA**",
      "Upravíme po připomínkách úřadu nebo veřejnosti"
    ],
    whenNeeded: [
      "Plánujete nový záměr s vlivy na životní prostředí",
      "Měníte kapacitu, technologii nebo areál",
      "Úřad požaduje **zjišťovací řízení**",
      "Potřebujete doplnit odborné přílohy k povolování"
    ],
    practicalSituations: [
      "oznámení EIA pro rozšíření výrobního areálu",
      "EIA podklady pro odpadové nebo energetické zařízení",
      "koordinace hlukové a rozptylové studie k jednomu záměru",
      "doplnění dokumentace po připomínkách úřadu"
    ],
    docs: [
      "popis záměru, kapacita a umístění",
      "projektová dokumentace, situace a dopravní řešení",
      "technologické údaje, emise, hluk a provozní režim",
      "požadavky úřadů nebo předchozí stanoviska"
    ],
    outputs: [
      "oznámení záměru **EIA**",
      "koordinační přehled odborných příloh",
      "podklady pro **zjišťovací řízení** a navazující povolování"
    ],
    commonMistakes: [
      "Nekoordinované technické přílohy s rozdílnými vstupními údaji",
      "Podcenění nočního provozu, dopravy nebo kumulace vlivů",
      "Neúplný popis variant a provozního režimu"
    ],
    relatedLinks: [
      {
        title: "Rozptylové studie",
        href: "/sluzby/rozptylove-studie",
        description: "Imisní příspěvky záměru jako častá příloha EIA."
      },
      {
        title: "Hlukové studie",
        href: "/sluzby/hlukove-studie",
        description: "Vyhodnocení hluku z technologie, dopravy a areálu."
      }
    ]
  },
  "ispop": {
    slug: "sluzby/ispop",
    title: "ISPOP: zpracování hlášení a provozní evidence",
    description:
      "Zpracujeme souhrnnou provozní evidenci zdrojů ovzduší, zkontrolujeme údaje a se zmocněním podáme hlášení do ISPOP. Předáme potvrzení podání.",
    intro:
      "Zpracujeme **souhrnnou provozní evidenci** a zajistíme podání do **ISPOP** za klienta. Údaje sladíme s měřením emisí a skutečným provozem.",
    contactService: "ISPOP",
    faqCategoryId: "ispop",
    scope: [
      "Zpracujeme souhrnnou provozní evidenci zdroje",
      "Zajistíme podání hlášení do **ISPOP** za klienta při odpovídajícím zmocnění",
      "Zkontrolujeme a doplníme roční hlášení **ISPOP**",
      "Sladíme s měřením emisí, povolením a provozním řádem",
      "Zapracujeme změnu paliva, kapacity nebo provozních hodin"
    ],
    whenNeeded: [
      "Plánujete roční hlášení a souhrnnou provozní evidenci",
      "Měníte zdroj nebo provozní údaje",
      "Kontrolujete návaznost na **měření emisí**",
      "Úřad požaduje doplnění nebo provádíte interní kontrolu"
    ],
    practicalSituations: [
      "příprava ročního hlášení po pravidelném měření emisí",
      "kontrola údajů po změně paliva nebo provozních hodin",
      "sjednocení povolení provozu, měření a evidence",
      "doplnění údajů po výzvě nebo kontrole"
    ],
    docs: [
      "**povolení provozu** a **provozní řád**",
      "**protokoly** z **měření emisí**",
      "provozní hodiny, spotřeby paliv nebo surovin",
      "předchozí hlášení a dostupná evidence"
    ],
    outputs: [
      "zpracovaná **souhrnná provozní evidence** a dohodnuté hlášení ISPOP",
      "podání hlášení za klienta a potvrzení podání do ISPOP",
      "kontrola návaznosti na **povolení provozu** a měření",
      "přehled chybějících nebo rizikových údajů"
    ],
    commonMistakes: [
      "Přepis starých údajů bez kontroly změn provozu",
      "Nesoulad mezi měřením emisí, povolením a evidencí",
      "Opomenutí změny paliva, výkonu nebo provozních hodin"
    ],
    relatedLinks: [
      {
        title: "Měření emisí",
        href: "/sluzby/mereni-emisi",
        description: "Výsledky měření jsou častým vstupem pro evidenci a hlášení."
      },
      {
        title: "Provozní řády",
        href: "/sluzby/provozni-rady",
        description: "Provozní dokumentace musí odpovídat skutečnému režimu zdroje."
      },
      {
        title: "ISPOP: oznámení měření a roční hlášení",
        href: "/ispop-rocni-hlaseni-emise",
        description: "Termíny, oznámení měření emisí a roční hlášení krok za krokem."
      }
    ]
  },
  "ghg-overovani": {
    slug: "sluzby/ghg-overovani",
    title: "Emise skleníkových plynů a uhlíková stopa",
    description:
      "Vypočítáme uhlíkovou stopu firmy pro odběratele a zkontrolujeme emisní data GHG. Předáme výpočet, zdroje údajů a popis použité metodiky.",
    intro:
      "Vypočítáme **emise skleníkových plynů** a **uhlíkovou stopu** v dohodnutém rozsahu. Zkontrolujeme vstupní data, výpočty a návaznost na provozní bilanci.",
    contactService: "GHG",
    faqCategoryId: "ispop",
    scope: [
      "Zkontrolujeme výpočty emisí **skleníkových plynů** a výpočtové listy",
      "Vypočítáme emise skleníkových plynů a **uhlíkovou stopu** v dohodnutém rozsahu",
      "Zkontrolujeme emisní faktory, spotřeby a provozní data",
      "Navážeme na **měření emisí** a provozní evidenci",
      "Připravíme přehled nesouladů před odevzdáním hlášení"
    ],
    whenNeeded: [
      "Plánujete hlášení emisí **skleníkových plynů**",
      "Potřebujete zkontrolovat výpočty nebo emisní údaje",
      "Měníte technologii, palivo nebo provozní data",
      "Investor, audit nebo úřad požaduje kontrolu"
    ],
    practicalSituations: [
      "kontrola výpočtu emisí skleníkových plynů",
      "kontrola vstupních dat před odevzdáním hlášení",
      "návaznost GHG údajů na měření emisí a provozní bilance",
      "příprava podkladů pro audit nebo investora"
    ],
    docs: [
      "účel výpočtu nebo požadavek odběratele a sledované období",
      "spotřeby energií, paliv, surovin a provozní bilance",
      "stávající výpočet a metodika, pokud je chcete zkontrolovat",
      "dostupná zdrojová data a provozní evidence"
    ],
    outputs: [
      "kontrola emisních údajů a výpočtů v dohodnutém rozsahu",
      "výpočet emisí GHG nebo uhlíkové stopy podle zadání",
      "přehled vstupů, metodiky a zjištěných nesouladů",
      "podklad pro hlášení GHG"
    ],
    commonMistakes: [
      "Neaktuální emisní faktory nebo metodika výpočtu",
      "Nesoulad mezi spotřebami a provozní evidencí",
      "Chybějící doložení zdrojových dat"
    ],
    relatedLinks: [
      {
        title: "ISPOP a souhrnná provozní evidence",
        href: "/sluzby/ispop",
        description: "Návaznost emisních údajů na provozní evidenci zdroje."
      },
      {
        title: "Měření emisí",
        href: "/sluzby/mereni-emisi",
        description: "Měřicí výstupy podporují kontrolu emisních údajů."
      }
    ]
  },
  "bezpecnostni-listy": {
    slug: "sluzby/bezpecnostni-listy",
    title: "Zpracování a revize bezpečnostních listů",
    description:
      "Vypracujeme bezpečnostní list pro novou směs. Při změně složení zkontrolujeme stávající list a označení výrobku a připravíme revizi.",
    intro:
      "Vypracujeme nový **bezpečnostní list** nebo zrevidujeme stávající dokumentaci. Zkontrolujeme také štítky a návaznost na používání látek ve Vašem provozu.",
    contactService: "Bezpečnostní listy",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "zpracování nových **bezpečnostních listů** podle zadání a dodaných podkladů",
      "revize bezpečnostních listů a jejich dostupnosti u pracoviště",
      "štítky na interních nádobách, skladech a pracovních místech",
      "soulad skladování a **OOPP** s údaji v listu",
      "podklad pro školení a interní provozní pokyn"
    ],
    whenNeeded: [
      "nové **chemické látky** nebo směsi v provozu",
      "nejasné **bezpečnostní listy**, štítky nebo skladování",
      "příprava na kontrolu nebo interní audit",
      "potřeba praktického podkladu pro školení zaměstnanců"
    ],
    practicalSituations: [
      "kontrola štítků na interních nádobách",
      "revize bezpečnostních listů pro sklad chemie",
      "příprava podkladů pro školení zaměstnanců",
      "sjednocení provozních pravidel pro chemické látky"
    ],
    docs: [
      "seznam chemických látek a směsí",
      "podklady k produktu a jeho složení, pokud potřebujete nový list",
      "**bezpečnostní listy** a štítky",
      "popis skladování a používání v provozu",
      "interní postupy, provozní pravidla nebo požadavek kontroly"
    ],
    outputs: [
      "nový nebo revidovaný **bezpečnostní list** podle zadání",
      "přehled zjištění k bezpečnostním listům a označování",
      "doporučení úprav štítků, skladování a interních postupů",
      "podklad pro školení nebo interní dokumentaci"
    ],
    commonMistakes: [
      "bezpečnostní listy nejsou dostupné zaměstnancům v praktické podobě",
      "interní nádoby nejsou správně označené",
      "skladování neodpovídá rizikům uvedeným v bezpečnostních listech"
    ],
    relatedLinks: [
      {
        title: "Školení chemické legislativy",
        href: "/sluzby/skoleni-chemicke-legislativy",
        description: "Praktické školení navazuje na bezpečnostní listy a značení."
      },
      {
        title: "Chemické látky v provozu",
        href: "/sluzby/chemicke-latky",
        description: "Nastavení pravidel pro používání, skladování a provozní odpovědnosti."
      }
    ]
  },
  "chemicke-latky": {
    slug: "sluzby/chemicke-latky",
    title: "Chemické látky v provozu",
    description:
      "Prověříme skladování a používání chemických látek v provozu. Zkontrolujeme bezpečnostní listy, označení obalů a připravíme pokyny pro zaměstnance.",
    intro:
      "Projdeme s Vámi skladování, přelévání a používání chemických látek. Zkontrolujeme označení obalů a připravíme pravidla pro vedoucí směn.",
    contactService: "Chemické látky v provozu",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "mapování látek a směsí od dodávky po pracoviště",
      "pravidla manipulace, přelévání a skladování",
      "propojení s bezpečnostními listy a **BOZP**",
      "návrh odpovědností a podklad pro školení obsluhy"
    ],
    whenNeeded: [
      "rozšíření používaných chemických látek nebo směsí",
      "příprava skladu, provozu nebo pracovních míst",
      "nejasnosti v označování, manipulaci nebo odpovědnostech",
      "příprava školení nebo reakce na kontrolní zjištění"
    ],
    practicalSituations: [
      "nastavení pravidel pro sklad chemických látek",
      "revize používání směsí ve výrobě nebo údržbě",
      "příprava zaměstnanců na bezpečné zacházení s chemickými látkami",
      "sjednocení bezpečnostních listů, štítků a pracovních postupů"
    ],
    docs: [
      "seznam látek a směsí používaných v provozu",
      "**bezpečnostní listy**, štítky a skladová evidence",
      "popis pracovních činností a skladovacích míst",
      "interní pravidla, auditní zjištění nebo požadavek kontroly"
    ],
    outputs: [
      "doporučení pro bezpečné používání a skladování chemických látek",
      "přehled slabých míst v označování a provozních pravidlech",
      "podklad pro školení, interní postup nebo kontrolu"
    ],
    commonMistakes: [
      "chemické látky jsou řešené jen papírově, bez vazby na realitu provozu",
      "zaměstnanci nemají jasná pravidla pro přelévání a značení",
      "skladování neodpovídá rizikům a provoznímu režimu"
    ],
    relatedLinks: [
      {
        title: "Bezpečnostní listy",
        href: "/sluzby/bezpecnostni-listy",
        description: "Bezpečnostní listy jsou výchozí podklad pro provozní pravidla."
      },
      {
        title: "Školení chemické legislativy",
        href: "/sluzby/skoleni-chemicke-legislativy",
        description: "Školení převádí pravidla do praxe pro zaměstnance."
      }
    ]
  },
  "mereni-vibraci": {
    slug: "sluzby/mereni-vibraci",
    title: "Měření vibrací na pracovišti",
    description:
      "Měříme vibrace přenášené na ruce i celkové vibrace řidičů VZV. Z Českých Budějovic vyjíždíme do celé ČR. Předáme protokol pro kategorizaci prací a KHS.",
    intro:
      "U brusiče měříme **vibrace přenášené na ruce**, u řidiče vozíku **vibrace celého těla**. Vyhodnotíme expozici za směnu a předáme protokol pro kategorizaci prací, BOZP a jednání s KHS.",
    contactService: "Měření vibrací",
    faqCategoryId: "pracovni-prostredi",
    faqItems: [
      {
        q: "Kolik stojí měření vibrací na pracovišti?",
        paragraphs: ["Cenu Vám pošleme po upřesnění rozsahu měření. Napište nám, kde pracoviště je a kdo během směny používá jaké nářadí nebo vozidla. I dva brusiči mohou se stejnou bruskou pracovat různě dlouho. Podle popisu jejich práce navrhneme, u koho a při kterých činnostech budeme měřit."]
      },
      {
        q: "Jak posoudíte práci, při které zaměstnanec střídá nářadí a vozík?",
        paragraphs: ["Stačí nám popsat běžnou směnu. U nářadí nás zajímá, jak dlouho s ním pracovník skutečně pracuje. U vozíku se zeptáme na trasu, povrch a dobu jízdy. Přenos na ruce a celkové vibrace vyhodnotíme odděleně."],
        links: [{ label: "Měření vibrací u řidičů VZV", href: "/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny" }]
      },
      {
        q: "Stačí k posouzení vibrací za směnu údaj z návodu k brusce?",
        paragraphs: [
          "Ne. Hodnota z návodu pomůže s prvním odhadem, pokud podmínky zkoušky odpovídají práci u Vás. Při broušení svarů záleží i na tom, kolik času pracovník skutečně brousí a jaké další nářadí během směny používá.",
          "Pošlete nám stručný popis práce. Máte-li návod po ruce, můžete přiložit stránku s údaji o vibracích. Navrhneme rozsah měření, vyhodnotíme expozici za směnu a předáme Vám protokol pro kategorizaci prací."
        ],
        legal: {
          summary: "U každé práce se posuzují konkrétní činnosti na daném pracovišti. Rozsah naší akreditace pro měření vibrací najdete v příloze osvědčení v registru ČIA.",
          refs: [
            { label: "Ministerstvo zdravotnictví – kategorizace prací", href: "https://mzd.gov.cz/kategorizace-praci-podle-zakona-o-ochrane-verejneho-zdravi/" },
            { label: "Český institut pro akreditaci – laboratoř NATURCHEM", href: "https://www.cai.cz/?subjekt=1599-naturchem-s-r-o" }
          ]
        },
        links: [{ label: "Měření pro kategorizaci prací", href: "/mereni-pracovniho-prostredi-kategorizace-praci" }]
      }
    ],
    scope: [
      "Změříme vibrace přenášené na ruce (HAV) při práci s nářadím a stroji",
      "Posoudíme vibrace celého těla u strojů, manipulační techniky a vozidel",
      "Vyhodnotíme expozici podle skutečných operací a směnnosti",
      "Navrhneme střídání práce nebo technické opatření při překročení"
    ],
    whenNeeded: [
      "Potřebujete **kategorizaci prací** nebo její aktualizaci",
      "**KHS** nebo interní audit **BOZP** požaduje měření vibrací",
      "Zavádíte novou technologii nebo měníte pracovní operace",
      "Ověřujete stížnosti zaměstnanců nebo účinnost opatření"
    ],
    practicalSituations: [
      "měření vibrací u brusek a pneumatického nářadí ve výrobě",
      "měření vibrací u obsluhy strojů a manipulační techniky",
      "posouzení vibrací při údržbě nebo stavebních pracích",
      "podklad pro aktualizaci kategorizace prací"
    ],
    docs: [
      "K určení typu nářadí nám pomůže fotografie štítku. U vozíku můžete přiložit plánek trasy.",
      "Pokud se u stroje střídá více lidí, hodí se jejich počet a rozvržení směn.",
      "Máte-li vyjádření **KHS** nebo zápis z auditu, přiložte ho k poptávce. Požadavky na měření projdeme za Vás."
    ],
    outputs: [
      "**protokol** z měření vibrací s vyhodnocením",
      "podklad pro **kategorizaci prací** a **BOZP**",
      "doporučení technických a organizačních opatření"
    ],
    commonMistakes: [
      "U brusiče rozlište čas, kdy brousí, a čas, kdy připravuje a upíná díly.",
      "Pokud se řidiči na vozíku střídají, zajímá nás doba jízdy každého z nich.",
      "Máte starší protokol? Napište, zda se od měření změnilo nářadí, povrch trasy nebo rozdělení práce ve směně."
    ],
    relatedLinks: [
      {
        title: "Měření pracovního prostředí",
        href: "/sluzby/pracovni-prostredi",
        description: "Komplexní hygienická měření včetně hluku, prachu a chemických látek."
      },
      {
        title: "Svařovny a kovovýroba",
        href: "/provozy-a-technologie/svarovny",
        description: "Vibrace, hluk, prach a chemické látky ve svařovnách."
      },
      {
        title: "Vibrace při práci: ruce, celé tělo a kategorizace",
        href: "/poradna/mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci",
        description: "Jak rozlišit typ expozice a připravit podklady k měření."
      }
    ]
  },
  "mereni-osvetleni": {
    slug: "sluzby/mereni-osvetleni",
    title: "Měření osvětlení na pracovišti",
    description:
      "Změříme osvětlení haly, skladu i venkovního pracoviště. Pro kolaudaci nebo kategorizaci prací předáme protokol s výsledky a vyhodnocením.",
    intro:
      "Měříme osvětlení ve výrobních halách, skladech, kancelářích i na venkovních pracovištích. Do protokolu uvedeme podmínky měření, výsledky a jejich vyhodnocení.",
    contactService: "Měření osvětlení",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Změříme umělé i denní osvětlení na pracovišti",
      "Změříme také **venkovní umělé osvětlení** (areály, komunikace, parkoviště, sportoviště)",
      "Vyhodnotíme podmínky podle typu činnosti a zrakové námahy",
      "Posoudíme haly, laboratoře, sklady, administrativu i venkovní plochy",
      "Navrhneme úpravu svítidel nebo dispozice při nedostatku"
    ],
    whenNeeded: [
      "Potřebujete **kategorizaci prací** nebo nové pracoviště",
      "**KHS** nebo **kolaudace** vyžaduje měření osvětlení",
      "Ověřujete **venkovní umělé osvětlení** areálu, komunikací nebo sportoviště",
      "Měníte dispozici, technologii nebo typ osvětlení",
      "Řešíte stížnosti na nedostatečné osvětlení"
    ],
    practicalSituations: [
      "měření osvětlení ve výrobní hale po změně technologie",
      "posouzení osvětlení kanceláří a zasedacích místností",
      "měření osvětlení v laboratoři nebo čistém prostoru",
      "měření venkovního umělého osvětlení areálu, komunikací nebo parkoviště",
      "podklad pro kolaudaci nebo rekonstrukci pracoviště"
    ],
    docs: [
      "plánek pracoviště / venkovních ploch a popis činností",
      "typ osvětlení a dispozice pracovišť nebo venkovních svítidel",
      "směnnost a počet pracovníků na stanovištích",
      "požadavek **KHS** nebo projektová dokumentace"
    ],
    outputs: [
      "**protokol** z měření osvětlení s vyhodnocením",
      "podklad pro **kategorizaci prací** a **BOZP**",
      "doporučení úprav osvětlení nebo dispozice"
    ],
    commonMistakes: [
      "Měření bez zohlednění skutečné zrakové námahy a operací",
      "Posouzení jen podle projektu bez měření v provozu",
      "Neúplný popis typu činnosti na pracovišti",
      "Opomenutí venkovního umělého osvětlení, když je součástí požadavku"
    ],
    relatedLinks: [
      {
        title: "Měření pracovního prostředí",
        href: "/sluzby/pracovni-prostredi",
        description: "Další faktory pracovního prostředí v jedné zakázce."
      },
      {
        title: "Měření mikroklimatu",
        href: "/sluzby/mereni-mikroklimatu",
        description: "Teplota, vlhkost a proudění vzduchu na pracovištích."
      }
    ]
  },
  "mereni-mikroklimatu": {
    slug: "sluzby/mereni-mikroklimatu",
    title: "Měření mikroklimatických podmínek na pracovišti",
    description:
      "Měříme teplotu, vlhkost a proudění vzduchu na pracovišti. Při průvanu nebo změně větrání ověříme podmínky přímo u linky a předáme protokol.",
    intro:
      "U pracovního místa změříme teplotu, vlhkost a proudění vzduchu, například když po úpravě větrání vzniká u linky průvan. Protokol využijete pro kategorizaci prací, BOZP nebo jako podklad pro KHS podle účelu měření.",
    contactService: "Měření mikroklimatu",
    faqCategoryId: "pracovni-prostredi",
    faqItems: [
      {
        q: "Co se při měření mikroklimatických podmínek zjišťuje?",
        paragraphs: ["Měříme teplotu, vlhkost a rychlost proudění vzduchu na pracovišti. Při posouzení zohledňujeme vykonávanou práci, směnnost, větrání a provoz technologie."]
      },
      {
        q: "Co potřebujete pro návrh rozsahu měření mikroklimatu?",
        paragraphs: ["Pošlete popis pracovních činností, směnnost, plánek pracoviště a informace o větrání či klimatizaci. Přiložte případný požadavek KHS a uveďte, kdy se projevuje horko, chlad nebo průvan."]
      },
      {
        q: "Jaký výstup z měření mikroklimatu dostaneme?",
        paragraphs: ["Dostanete protokol z měření mikroklimatu s vyhodnocením a doporučením technických nebo organizačních opatření. Výsledky slouží jako podklad pro kategorizaci prací, BOZP a jednání s KHS."]
      }
    ],
    scope: [
      "Změříme teplotu, vlhkost a rychlost proudění vzduchu na stanovišti",
      "Posoudíme podmínky podle fyzické zátěže práce (lehká / střední / těžká)",
      "Změříme v halách, sušárnách a skladech s tepelnou zátěží",
      "Navrhneme úpravu větrání, klimatizace nebo organizace směn"
    ],
    whenNeeded: [
      "Potřebujete **kategorizaci prací** nebo její aktualizaci",
      "**KHS** reaguje na stížnosti na tepelnou zátěž",
      "Zavádíte novou technologii nebo měníte větrání",
      "Probíhá **kolaudace** nebo změna provozního režimu"
    ],
    practicalSituations: [
      "měření mikroklimatu ve skladu nebo výrobní hale",
      "posouzení podmínek u pecí, sušáren a horkých operací",
      "měření při zavedení nového větrání nebo klimatizace",
      "podklad pro aktualizaci kategorizace prací"
    ],
    docs: [
      "popis pracovních operací a fyzické zátěže",
      "plánek pracoviště a typ větrání",
      "směnnost a počet pracovníků",
      "požadavek **KHS** nebo popis stížnosti"
    ],
    outputs: [
      "**protokol** z měření mikroklimatu s vyhodnocením",
      "podklad pro **kategorizaci prací** a **BOZP**",
      "doporučení technických a organizačních opatření"
    ],
    commonMistakes: [
      "Měření bez zohlednění skutečné fyzické zátěže práce",
      "Posouzení jen v jednom čase bez reprezentativního režimu",
      "Neúplný popis větrání a technologie"
    ],
    relatedLinks: [
      {
        title: "Měření pracovního prostředí",
        href: "/sluzby/pracovni-prostredi",
        description: "Komplexní měření rizikových faktorů na pracovištích."
      },
      {
        title: "Měření tepelné a chladové zátěže",
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        description: "Specializované měření pro horké a chladné provozy, třída práce a přípustné doby."
      },
      {
        title: "Zemědělské provozy a sušárny",
        href: "/provozy-a-technologie/zemedelske-provozy",
        description: "Mikroklima, prach a chemické látky v zemědělství."
      },
      {
        title: "Mikroklima na pracovišti: teplota, vlhkost a proudění",
        href: "/poradna/mereni-mikroklimatu-na-pracovisti-teplota-vlhkost-a-proudeni-vzduchu",
        description: "Kdy se měření řeší a jak připravit pracoviště a podklady."
      }
    ]
  },
  "mereni-tepelna-chladova-zatez": {
    slug: "sluzby/mereni-tepelna-chladova-zatez",
    title: "Měření tepelné a chladové zátěže",
    description:
      "Autorizované měření tepelné a chladové zátěže při práci u pece nebo v chladírně. Posoudíme průběh směny a předáme podklad pro kategorizaci prací.",
    intro:
      "Při hodnocení tepelné nebo chladové zátěže vycházíme z mikroklimatu, náročnosti práce a doby, kterou v daném místě zaměstnanci tráví. Protokol je podkladem pro určení třídy práce a přípustných dob expozice.",
    contactService: "Měření tepelné a chladové zátěže",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Změříme mikroklimatické parametry podle metodického návodu MZ ČR",
      "Posoudíme podmínky podle fyzické zátěže práce (lehká / střední / těžká)",
      "Změříme v halách, sušárnách, chladírnách a při venkovních pracích",
      "Doporučíme třídu práce, přípustné doby a náhrady ztráty tekutin"
    ],
    whenNeeded: [
      "**KHS** nebo kategorizace prací vyžaduje měření tepelné či chladové zátěže",
      "Pracovníci jsou vystaveni horku u pecí, sušáren nebo venkovním pracím v létě",
      "Provoz v chladírnách, mrazírnách nebo nevyhřívaných halách v zimě",
      "Potřebujete podklad pro organizaci směn a technická opatření"
    ],
    practicalSituations: [
      "měření tepelné zátěže u pecí, sušáren a horkých operací",
      "posouzení chladové zátěže v chladírnách a mrazírnách",
      "měření při venkovních stavebních a zemědělských pracích",
      "podklad pro aktualizaci kategorizace prací a BOZP"
    ],
    docs: [
      "popis pracovních operací a fyzické zátěže",
      "plánek pracoviště, typ větrání a oděvů",
      "směnnost a počet pracovníků",
      "požadavek **KHS** nebo popis stížnosti"
    ],
    outputs: [
      "**protokol** z měření **tepelné nebo chladové zátěže** s vyhodnocením",
      "doporučení třídy práce a přípustných dob",
      "podklad pro **kategorizaci prací**, **BOZP** a opatření v provozu"
    ],
    commonMistakes: [
      "Posouzení jen podle teploty vzduchu bez zohlednění fyzické zátěže práce",
      "Měření bez zohlednění skutečného provozního režimu a oděvů",
      "Neúplný popis větrání, technologie a směnnosti"
    ],
    relatedLinks: [
      {
        title: "Měření mikroklimatu",
        href: "/sluzby/mereni-mikroklimatu",
        description: "Obecné měření teploty, vlhkosti a proudění vzduchu na pracovištích."
      },
      {
        title: "Měření pracovního prostředí",
        href: "/sluzby/pracovni-prostredi",
        description: "Komplexní hygienická měření včetně prachu, chemických látek a hluku."
      },
      {
        title: "Zemědělské provozy a sušárny",
        href: "/provozy-a-technologie/zemedelske-provozy",
        description: "Tepelná zátěž, prach a mikroklima v zemědělství."
      }
    ]
  },
  "mereni-diisokyanatu": {
    slug: "sluzby/mereni-diisokyanatu",
    title: "Měření diisokyanátů (MDI, TDI, HDI)",
    description:
      "Měříme expozici diisokyanátům (MDI, TDI, HDI) při lakování, lepení a práci s PUR pěnami. Připravíme protokol pro KHS a kategorizaci prací.",
    intro:
      "Měříme expozici diisokyanátům (**MDI, TDI, HDI** a dalším) při práci s PUR pěnami, laky a lepidly. Výsledky zpracujeme do protokolu pro **kategorizaci prací** nebo podle požadavku **KHS**.",
    contactService: "Měření pracovního prostředí",
    faqCategoryId: "pracovni-prostredi",
    scope: [
      "Změříme expozici **diisokyanátům** (**MDI, TDI, HDI** a další) osobními i stacionárními odběry",
      "Zaměříme se na **špičky koncentrací** při nástřiku, lití a horkých procesech",
      "Vyhodnotíme expozici vůči **hygienickým limitům** a požadavkům **KHS**",
      "Navrhneme technická a organizační opatření ke snížení expozice"
    ],
    whenNeeded: [
      "**Kategorizace prací** nebo výzva **KHS** kvůli izokyanátům",
      "Nástřik **PUR**, lakování nebo lepení s **diisokyanáty** v provozu",
      "Změna technologie, materiálů nebo větrání u reaktivních systémů",
      "Ověření účinnosti **odsávání** a **OOPP** po stížnosti nebo kontrole"
    ],
    practicalSituations: [
      "měření MDI při výrobě a zpracování PUR pěn",
      "expozice TDI v lakovnách a při aplikaci polyuretanových systémů",
      "měření při lepení a kasírování s izokyanátovými lepidly",
      "sekundární emise při ohřevu nebo řezání vytvrzených PUR materiálů"
    ],
    docs: [
      "**bezpečnostní listy** používaných materiálů a směsí",
      "popis pracovních operací, **odsávání** a **OOPP**",
      "plánek pracoviště a směnnost",
      "požadavek **KHS** nebo interní auditní podklad"
    ],
    outputs: [
      "**protokol** z měření diisokyanátů s vyhodnocením expozice",
      "podklad pro **kategorizaci prací** a opatření dle zákona o ochraně veřejného zdraví",
      "doporučení technických a organizačních opatření"
    ],
    commonMistakes: [
      "Odhad expozice jen z bezpečnostního listu bez měření v provozu",
      "Měření mimo špičky při nástřiku nebo lití",
      "Nezohlednění sekundárních emisí při dalším zpracování PUR"
    ],
    relatedLinks: [
      {
        title: "Měření pracovního prostředí",
        href: "/sluzby/pracovni-prostredi",
        description: "Komplexní měření chemických látek, prachu a dalších faktorů."
      },
      {
        title: "Automotive a výrobní haly",
        href: "/provozy-a-technologie/automotive",
        description: "Izokyanáty při lakování, lepení a PUR ve výrobě interiérů."
      },
      {
        title: "Chemické látky v provozu",
        href: "/sluzby/chemicke-latky",
        description: "Pravidla pro skladování, manipulaci a odpovědnosti u chemických látek."
      }
    ]
  },
  "akusticke-posudky": {
    slug: "sluzby/akusticke-posudky",
    title: "Akustické posudky",
    description:
      "Zpracujeme akustický posudek hluku strojovny nebo vzduchotechniky uvnitř budovy. Posoudíme navržené zařízení i hluk v sousední místnosti.",
    intro:
      "Posuzujeme hluk strojoven a technologií uvnitř budov, například jako podklad pro stavební řízení nebo KHS. Pro dopad na venkovní okolí záměru zpracujeme hlukovou studii podle zadání.",
    contactService: "Měření hluku a akustika",
    faqCategoryId: "hluk",
    scope: [
      "Zpracujeme posudek ke stavební úpravě nebo změně užívání budovy",
      "Navrhneme odhlučnění strojoven, **VZT** a technologií v objektu",
      "Připravíme vyjádření pro **stavební řízení** a **kolaudaci**",
      "Navážeme na měření v provozu nebo akustický výpočet"
    ],
    whenNeeded: [
      "Plánujete stavební úpravy s dopadem na hluk v budově",
      "Probíhá **kolaudace** nebo změna užívání budovy",
      "Stavební úřad nebo **KHS** požaduje akustické vyjádření",
      "Potřebujete návrh odhlučnění před realizací"
    ],
    practicalSituations: [
      "akustický posudek pro strojovnu VZT nebo kotelnu v budově",
      "posouzení odhlučnění výrobní haly nebo technologie",
      "akustické vyjádření ke změně užívání budovy",
      "návaznost na hlukovou studii záměru"
    ],
    docs: [
      "projektová dokumentace nebo popis záměru",
      "plány dispozic a umístění zdrojů hluku",
      "provozní režim a požadavek úřadu",
      "existující měření nebo technické listy zařízení"
    ],
    outputs: [
      "**akustický posudek** s vyhodnocením a doporučením",
      "návrh **protihlukových** opatření",
      "podklad pro **stavební řízení** nebo **KHS**"
    ],
    commonMistakes: [
      "Záměna akustického posudku za hlukovou studii záměru v okolí",
      "Posudek bez vazby na skutečný provozní režim",
      "Neúplná projektová dokumentace zdrojů hluku"
    ],
    relatedLinks: [
      {
        title: "Hlukové studie",
        href: "/sluzby/hlukove-studie",
        description: "Výpočtové posouzení hluku záměrů a areálů v okolí."
      },
      {
        title: "Měření hluku a akustika",
        href: "/sluzby/mereni-hluku",
        description: "Terénní měření pro ověření skutečného stavu."
      }
    ]
  },
  "vypocty-osvetleni": {
    slug: "sluzby/vypocty-osvetleni",
    title: "Výpočty osvětlení a světelnětechnické studie",
    description: "Výpočet umělého a denního osvětlení pro projektanty a investory. Porovnáme varianty pro haly, kanceláře i venkovní pracoviště a výsledky vyznačíme v půdorysu.",
    intro: "Před nákupem svítidel nebo úpravou haly Vám ukážeme, **kolik světla dopadne na pracovní plochy**. Pro projektanty porovnáme varianty osvětlení podle dodaných výkresů.",
    contactService: "Výpočty osvětlení",
    scope: [
      "Umělé osvětlení hal, skladů, dílen a kanceláří: osvětlenost, rovnoměrnost a podle zadání také oslnění.",
      "Denní osvětlení a možnosti jeho doplnění umělým světlem v místech, kde se pracuje.",
      "Venkovní pracoviště, nakládací rampy a parkoviště včetně světla dopadajícího na okolní okna."
    ],
    whenNeeded: [
      "Před nákupem svítidel vybíráte mezi dvěma nabídkami s rozdílným počtem a rozmístěním světel.",
      "Projektujete halu a vybíráte mezi dvěma variantami rozmístění světlíků.",
      "V noci má být dobře vidět na rampu, ale světlo míří i do oken sousedního domu."
    ],
    docs: [
      "Místo stavby, účel výpočtu a otázku, kterou potřebujete rozhodnout.",
      "Půdorys a řez s rozměry, polohou pracovišť, oken a překážek.",
      "Podle zadání situaci okolní zástavby nebo údaje o svítidlech. Pokud je teprve vybíráte, stačí popis provozu."
    ],
    outputs: [
      "Výsledky pro jednotlivá pracoviště vyznačené v dodaném půdorysu.",
      "Porovnání variant při stejných vstupních podmínkách a doporučení pro úpravu návrhu.",
      "Výpočtovou zprávu pro projektanta s popisem použitých podkladů, předpokladů a omezení."
    ],
    practicalSituations: [
      "Po přesunu linky zakrývá kryt stroje světlo nad kontrolním stolem. Porovnáme posun řady svítidel s místním přisvětlením.",
      "U hluboké haly prověříme, kde pomůže změna polohy světlíků."
    ],
    commonMistakes: [
      "Výpočet pro prázdnou halu opomíjí stín vysokých regálů.",
      "Průměr za celou místnost může skrýt špatně osvětlenou pracovní plochu."
    ],
    faqItems: [
      {
        q: "Co dostane projektant?",
        paragraphs: [
          "V samostatné studii porovnáme dodané varianty, popíšeme předpoklady výpočtu a vyznačíme výsledky v půdorysu. Projektant získá podklad pro své rozhodnutí. Zpracování projektové dokumentace ani elektroprojektu není součástí služby."
        ]
      },
      {
        q: "Potřebuji výpočet, nebo měření osvětlení?",
        paragraphs: [
          "Výpočtem porovnáme plánované varianty. Pokud potřebujete protokol o skutečném stavu po montáži, změříme umělé osvětlení na místě. Akreditace naší laboratoře se vztahuje na toto měření, nikoli na výpočtovou studii."
        ]
      },
      {
        q: "Jak se posuzuje zastínění a proslunění?",
        paragraphs: [
          "Přístavba může omezit denní světlo u sousedních oken. U proslunění rozhoduje doba, po kterou do konkrétního místa dopadá přímé slunce. Pokud řešíte některou z těchto otázek, pošlete nám situaci se severkou a výškami okolních budov. Předem Vám potvrdíme, zda můžeme požadované posouzení zpracovat."
        ]
      },
      {
        q: "Můžete zpracovat studii i pro stavbu mimo Jihočeský kraj?",
        paragraphs: [
          "Ano. Z Českých Budějovic spolupracujeme s projektanty a provozovateli po celé ČR. Pro první konzultaci nám stačí půdorys, místo stavby a stručný popis práce, pro kterou osvětlení řešíte."
        ]
      }
    ],
    relatedLinks: [
      {
        title: "Měření osvětlení",
        href: "/sluzby/mereni-osvetleni",
        description: "Pro výběr svítidel nebo změnu dispozice zvolte výpočet. Pokud potřebujete doložit skutečný stav po montáži, objednejte měření na místě. Výpočet nenahrazuje protokol o měření."
      },
      {
        title: "Technické přílohy pro investory",
        href: "/sluzby/technicke-prilohy",
        description: "Výpočtovou zprávu pro projektanta s popisem použitých podkladů, předpokladů a omezení."
      }
    ]
  },
  "modelove-vypocty": {
    slug: "sluzby/modelove-vypocty",
    title: "Modelové výpočty imisí a hluku",
    description:
      "Porovnáme varianty umístění výduchů a příjezdových cest. Spočítáme, jak se jednotlivé návrhy projeví v hluku a kvalitě ovzduší u okolních domů.",
    intro:
      "Porovnáme **imisní a hlukové dopady** variant technologie, jejího umístění nebo provozu. Výpočty připravíme podle zadání projektu či odborné studie.",
    contactService: "Modelové výpočty",
    faqCategoryId: "studie",
    scope: [
      "Zmodelujeme imisní příspěvky zdrojů ovzduší a dopravy v areálu",
      "Zpracujeme výpočet hluku technologií, areálu a komunikací",
      "Porovnáme varianty provozu nebo umístění zdrojů",
      "Připravíme výstupy pro studii, **EIA** nebo jednání s úřadem"
    ],
    whenNeeded: [
      "Plánujete nový záměr nebo změnu kapacity zdroje",
      "Potřebujete variantní posouzení provozu",
      "Úřad požaduje imisní nebo hlukové hodnocení",
      "Připravujete rozptylovou nebo **hlukovou studii**"
    ],
    practicalSituations: [
      "modelový výpočet imisí pro novou technologii v areálu",
      "výpočet hluku pro varianty umístění strojoven nebo VZT",
      "imisní příspěvky pro rozptylovou studii skládky nebo kotle",
      "podklad pro EIA a povolovací dokumentaci"
    ],
    docs: [
      "technické parametry zdrojů a emisní údaje",
      "situace záměru a okolní zástavby",
      "provozní režim a varianty",
      "požadavek úřadu nebo zadání studie"
    ],
    outputs: [
      "výsledky modelových výpočtů s vyhodnocením",
      "podklad pro rozptylovou nebo **hlukovou studii**",
      "variantní srovnání a doporučení dalšího postupu"
    ],
    commonMistakes: [
      "Výpočet bez ověřených vstupních emisních údajů",
      "Nezohlednění všech relevantních zdrojů v areálu",
      "Záměna výpočtu za terénní měření u existujícího provozu"
    ],
    relatedLinks: [
      {
        title: "Rozptylové studie",
        href: "/sluzby/rozptylove-studie",
        description: "Kompletní rozptylová studie včetně modelových výpočtů."
      },
      {
        title: "Hlukové studie",
        href: "/sluzby/hlukove-studie",
        description: "Hlukové modelování pro záměry a areály."
      }
    ]
  },
  "imisni-dopady": {
    slug: "sluzby/imisni-dopady",
    title: "Imisní a hlukové dopady záměrů",
    description:
      "Posoudíme hluk i vliv na ovzduší při rozšíření výroby nebo změně dopravy. Investorovi předáme společné vyhodnocení pro stejné varianty projektu.",
    intro:
      "Při posouzení dopadů na ovzduší i hluku použijeme stejné údaje o provozu, kapacitě a dopravě. Výsledky shrneme pro investora, EIA nebo dotčené úřady podle účelu zakázky.",
    contactService: "Imisní a hlukové dopady záměrů",
    faqCategoryId: "studie",
    scope: [
      "Sjednotíme zadání imisí a hluku pro jeden záměr",
      "Zmodelujeme varianty umístění technologií",
      "Připravíme podklad pro **EIA**, krajský úřad a **KHS**",
      "Dodáme jeden souhrnný výstup pro investora a projektanta"
    ],
    whenNeeded: [
      "Záměr má souběžný vliv na ovzduší i hluk",
      "Úřad požaduje imisní i hlukové hodnocení",
      "Připravujete **EIA** nebo oznámení záměru",
      "Potřebujete variantní srovnání umístění technologií"
    ],
    practicalSituations: [
      "imisní a hlukové dopady průmyslového areálu",
      "posouzení záměru skládky, bioplynovky nebo výroby",
      "varianty umístění technologií z hlediska ovzduší i hluku",
      "podklad pro EIA a povolovací řízení"
    ],
    docs: [
      "projektová dokumentace a situační podklady",
      "technické parametry zdrojů a provozní režim",
      "varianty záměru",
      "požadavek úřadu nebo zadání investora"
    ],
    outputs: [
      "propojené posouzení imisních a hlukových dopadů",
      "variantní srovnání a doporučení opatření",
      "podklad pro **EIA**, úřady a investora"
    ],
    commonMistakes: [
      "Řešení hluku a imisí odděleně bez návaznosti na stejný záměr",
      "Neúplné vstupní údaje pro modelování",
      "Opomenutí dopravy nebo vedlejších zdrojů v areálu"
    ],
    relatedLinks: [
      {
        title: "Rozptylové studie",
        href: "/sluzby/rozptylove-studie",
        description: "Imisní modelování a rozptylové studie."
      },
      {
        title: "Hlukové studie",
        href: "/sluzby/hlukove-studie",
        description: "Hlukové posouzení záměrů a areálů."
      }
    ]
  },
  "povoleni-provozu": {
    slug: "sluzby/povoleni-provozu",
    title: "Povolení provozu stacionárního zdroje",
    description:
      "Připravíme žádost o povolení provozu stacionárního zdroje nebo o jeho změnu. Zpracujeme potřebné odborné přílohy a po dohodě žádost podáme za Vás.",
    intro:
      "Připravíme žádost o povolení provozu nového stacionárního zdroje nebo o změnu stávajícího povolení. Zpracujeme potřebné odborné přílohy a podle dohody podáme žádost za Vás.",
    contactService: "Povolení provozu zdroje",
    faqCategoryId: "eia",
    scope: [
      "Navrhneme rozsah podkladů před podáním na krajský úřad",
      "Zpracujeme žádost o povolení provozu nebo jeho změnu a zajistíme podání za klienta",
      "Zkoordinujeme **měření emisí**, posudek a **provozní řád**",
      "Zohledníme návaznost na **IPPC** a **ISPOP** u větších zdrojů",
      "Poskytneme technickou podporu při doplňování žádosti"
    ],
    whenNeeded: [
      "Plánujete nový zdroj nebo změnu kapacity",
      "Potřebujete **povolení provozu** po technologické změně",
      "Úřad požaduje doplnění podkladů",
      "Měníte palivo, filtraci nebo provozní režim"
    ],
    practicalSituations: [
      "povolení provozu nové lakovací linky",
      "změna povolení u kotle nebo kogenerační jednotky",
      "doplnění podkladů po výzvě krajského úřadu",
      "návaznost měření emisí na odborný posudek"
    ],
    docs: [
      "technická dokumentace zdroje",
      "existující povolení nebo výzva úřadu",
      "provozní režim a emisní údaje",
      "projektová dokumentace změny"
    ],
    outputs: [
      "návrh rozsahu podkladů pro řízení",
      "žádost o povolení provozu nebo jeho změnu a podání v dohodnutém rozsahu",
      "**odborný posudek**, **protokoly** z měření nebo provozní řád",
      "technická podpora při jednání s úřadem"
    ],
    commonMistakes: [
      "Podání žádosti bez měření nebo posudku v požadovaném rozsahu",
      "Nezohlednění změny technologie oproti původnímu povolení",
      "Nekoordinované podklady od více dodavatelů"
    ],
    relatedLinks: [
      {
        title: "Odborné posudky",
        href: "/sluzby/odborne-posudky",
        description: "Odborné posudky podle zákona o ochraně ovzduší."
      },
      {
        title: "Provozní řády",
        href: "/sluzby/provozni-rady",
        description: "Provozní řády jako součást povolovacích podkladů."
      }
    ]
  },
  "zjistovaci-rizeni-eia": {
    slug: "sluzby/zjistovaci-rizeni-eia",
    title: "Podklady pro zjišťovací řízení EIA",
    description:
      "Pro zjišťovací řízení EIA doplníme podklady k hluku, ovzduší a dopravě. Vycházíme ze zadání projektu nebo konkrétního požadavku úřadu.",
    intro:
      "Pro zjišťovací řízení dodáme zpracovateli oznámení EIA výsledky měření a studií. Rozsah dohodneme podle projektu a toho, které vlivy má oznámení popsat.",
    contactService: "EIA a oznámení záměru",
    faqCategoryId: "eia",
    scope: [
      "Připravíme **technické přílohy** pro **zjišťovací řízení**",
      "Zajistíme **měření emisí**, rozptyl a hluk podle zadání **EIA**",
      "Sladíme data od provozu a z projektu",
      "Doplníme po připomínkách úřadu ve fázi zjišťování"
    ],
    whenNeeded: [
      "Záměr spadá do zjišťovacího řízení",
      "Potřebujete **technické přílohy** včas v procesu",
      "Chcete sladit měření, studie a projekt",
      "Připravujete podklady pro veřejnost a úřady"
    ],
    practicalSituations: [
      "podklady pro zjišťovací řízení průmyslového záměru",
      "technické vstupy pro skládku, bioplynovku nebo výrobu",
      "koordinace imisních a hlukových podkladů v jedné zakázce",
      "doplnění podkladů po připomínkách úřadu"
    ],
    docs: [
      "popis záměru a projektová dokumentace",
      "podklady o stávajícím stavu a provozu",
      "zadání zjišťovacího řízení",
      "harmonogram a požadavky zpracovatele **EIA**"
    ],
    outputs: [
      "technické podklady pro **zjišťovací řízení**",
      "koordinované vstupy z měření a studií",
      "doporučení dalšího postupu v procesu **EIA**"
    ],
    commonMistakes: [
      "Pozdní dodání technických podkladů do EIA",
      "Nesoulad mezi projektem a skutečným provozem",
      "Oddělené studie bez společného zadání"
    ],
    relatedLinks: [
      {
        title: "EIA a oznámení záměru",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Oznámení záměru a příprava dokumentace EIA."
      },
      {
        title: "Technické přílohy pro investory",
        href: "/sluzby/technicke-prilohy",
        description: "Podklady pro investiční a projektovou přípravu."
      }
    ]
  },
  "technicke-prilohy": {
    slug: "sluzby/technicke-prilohy",
    title: "Environmentální podklady pro projekt a EIA",
    description:
      "Projektantům a zpracovatelům EIA dodáme samostatnou odbornou přílohu nebo společné podklady pro hlukovou a rozptylovou studii.",
    intro:
      "Připravíme **environmentální podklady** pro Váš projekt. Sladíme hlukové a rozptylové studie, měření a provozní údaje se společným zadáním.",
    contactService: "Technické přílohy pro investory",
    faqCategoryId: "eia",
    scope: [
      "Připravíme přílohy pro studii proveditelnosti a projektovou přípravu",
      "Posoudíme rozptyl, hluk, emise a dopravu u variant záměru",
      "Zkoordinujeme měření a studie pro projektanta",
      "Navážeme na **EIA**, **stavební řízení** a povolení provozu"
    ],
    whenNeeded: [
      "Připravujete investici před podáním na úřady",
      "Potřebujete sladit projekt s požadavky na životní prostředí",
      "Porovnáváte varianty umístění technologií",
      "Chcete včas připravit podklady pro **EIA** nebo povolení"
    ],
    practicalSituations: [
      "technické přílohy pro nový výrobní areál",
      "podklady pro investorovu volbu technologie a umístění",
      "příprava podkladů před podáním EIA",
      "soulad projektu s měřením a studiemi"
    ],
    docs: [
      "projektová dokumentace nebo studie proveditelnosti",
      "popis záměru, variant a harmonogramu",
      "podklady o stávajícím stavu",
      "požadavky investora nebo projektanta"
    ],
    outputs: [
      "**technické přílohy** pro investiční rozhodování",
      "souhrn měření a studií v použitelné podobě",
      "doporučení dalšího postupu v povolování"
    ],
    commonMistakes: [
      "Pozdní zapojení odborných podkladů až po projektu",
      "Nesoulad technických příloh s reálným provozem",
      "Opomenutí dopravy nebo vedlejších zdrojů"
    ],
    relatedLinks: [
      {
        title: "EIA a oznámení záměru",
        href: "/sluzby/eia-oznameni-zameru",
        description: "Proces EIA a oznámení záměru."
      },
      {
        title: "Imisní a hlukové dopady záměrů",
        href: "/sluzby/imisni-dopady",
        description: "Propojené posouzení dopadů záměru."
      }
    ]
  },
  "skoleni-chemicke-legislativy": {
    slug: "sluzby/skoleni-chemicke-legislativy",
    title: "Školení chemického zákona a chemické legislativy",
    description:
      "Školení chemické legislativy pro sklad, výrobu a laboratoř. Na používaných směsích vysvětlíme značení obalů, bezpečnostní listy i skladování.",
    intro:
      "Pracovníkům výroby, skladů a laboratoří ukážeme, jak číst bezpečnostní list, zkontrolovat označení obalu a najít pokyny pro skladování konkrétní směsi.",
    contactService: "Školení chemického zákona / chemické legislativy",
    heroPanelTitle: "Typické důvody poptávky",
    scope: [
      "základní povinnosti při nakládání s chemickými látkami a směsmi",
      "orientace v bezpečnostních listech a jejich praktické použití",
      "označování, skladování a bezpečné používání chemických látek",
      "návaznost na **BOZP**, ochranu zdraví a životní prostředí",
      "provozní evidence, interní pravidla a časté chyby v provozech"
    ],
    whenNeeded: [
      "nové **chemické látky** nebo směsi v provozu",
      "příprava na kontrolu nebo interní audit **BOZP**",
      "potřeba praktického podkladu pro zaměstnance",
      "rozšíření provozu, skladu nebo pracovních činností s chemií"
    ],
    practicalSituations: [
      "školení pro výrobní podnik, sklad nebo laboratoř",
      "školení pro lakovnu, galvanovnu nebo automobilový provoz",
      "školení provozních ekologů, BOZP pracovníků a vedoucích směn",
      "školení osob odpovědných za chemické látky a směsi v provozu"
    ],
    docs: [
      "seznam používaných chemických látek a směsí",
      "**bezpečnostní listy** a interní postupy",
      "popis provozu, skladu nebo pracovních činností",
      "požadovaný okruh zaměstnanců a rozsah školení"
    ],
    outputs: [
      "prezenční listina",
      "osnova školení",
      "potvrzení o absolvování školení",
      "doporučení k doplnění interní dokumentace podle potřeby"
    ],
    commonMistakes: [
      "školení jen formálně bez vazby na skutečné látky v provozu",
      "bezpečnostní listy nejsou dostupné na pracovištích",
      "zaměstnanci nemají jasná pravidla pro přelévání a označování nádob"
    ],
    relatedLinks: [
      {
        title: "Bezpečnostní listy a označování",
        href: "/sluzby/bezpecnostni-listy",
        description: "Revize listů a štítků jako podklad pro školení."
      },
      {
        title: "Chemické látky v provozu",
        href: "/sluzby/chemicke-latky",
        description: "Pravidla pro skladování, manipulaci a odpovědnosti."
      },
      {
        title: "Odborné články",
        href: "/poradna",
        description: "Praktické články k chemické legislativě a provozu."
      }
    ]
  }
};
