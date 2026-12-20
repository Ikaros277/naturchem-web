/** Položky megamenu Služby — jeden zdroj pravdy pro Header a navigaci. */
export const serviceMegaGroups = [
  {
    id: "mereni",
    title: "Měření",
    subtitle: "Měření emisí, hluku a pracovního prostředí",
    links: [
      {
        href: "/sluzby/pracovni-prostredi",
        label: "Pracovní prostředí",
        description: "Kategorizace prací, expozice a protokoly z měření"
      },
      {
        href: "/sluzby/mereni-emisi",
        label: "Měření emisí",
        description: "Emise ze zdrojů, VOC, TOC a TZL"
      },
      {
        href: "/sluzby/mereni-hluku",
        label: "Hluk a akustika",
        description: "Hluk v provozu i v okolí závodu"
      },
      {
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        label: "Tepelná a chladová zátěž",
        description: "Hodnocení tepelné a chladové zátěže při práci"
      },
      {
        href: "/sluzby/mereni-diisokyanatu",
        label: "Měření diisokyanátů",
        description: "Expozice diisokyanátů ve výrobě"
      },
      {
        href: "/sluzby/mereni-vibraci",
        label: "Vibrace",
        description: "Celkové a lokální vibrace"
      },
      {
        href: "/sluzby/mereni-osvetleni",
        label: "Osvětlení",
        description: "Intenzita osvětlení na pracovištích i venku"
      },
      {
        href: "/sluzby/mereni-mikroklimatu",
        label: "Mikroklima",
        description: "Teplota, vlhkost a proudění vzduchu"
      }
    ]
  },
  {
    id: "studie",
    title: "Studie a výpočty",
    subtitle: "Hluk, rozptyl emisí a osvětlení",
    links: [
      {
        href: "/pro-stavebni-firmy",
        label: "Podklady pro stavební firmy",
        description: "Studie před realizací a měření před kolaudací"
      },
      {
        href: "/sluzby/rozptylove-studie",
        label: "Rozptylové studie",
        description: "Šíření znečišťujících látek ve vzduchu"
      },
      {
        href: "/sluzby/hlukove-studie",
        label: "Hlukové studie",
        description: "Hlukové studie pro povolení staveb"
      },
      {
        href: "/sluzby/vypocty-osvetleni",
        label: "Výpočty osvětlení",
        description: "Denní a umělé osvětlení pracovišť"
      },
      {
        href: "/sluzby/modelove-vypocty",
        label: "Modelové výpočty",
        description: "Výpočtové porovnání variant technologie a provozu"
      },
      {
        href: "/sluzby/akusticke-posudky",
        label: "Akustické posudky",
        description: "Hluk strojoven a technologií v objektech"
      },
      {
        href: "/sluzby/imisni-dopady",
        label: "Imisní a hlukové dopady",
        description: "Společné posouzení ovzduší a hluku záměru"
      },
      {
        href: "/sluzby/ghg-overovani",
        label: "Emise skleníkových plynů (GHG)",
        description: "Výpočty emisí a uhlíkové stopy"
      }
    ]
  },
  {
    id: "dokumentace",
    title: "Dokumentace a povolení",
    subtitle: "EIA, povolení provozu a provozní dokumentace",
    links: [
      {
        href: "/sluzby/ispop",
        label: "ISPOP a provozní evidence",
        description: "Zpracování evidence, hlášení a podání za klienta"
      },
      {
        href: "/sluzby/eia-oznameni-zameru",
        label: "EIA a oznámení záměru",
        description: "EIA, oznámení záměru a závěrečné zprávy"
      },
      {
        href: "/sluzby/odborne-posudky",
        label: "Odborné posudky",
        description: "Podklady pro povolování a provoz"
      },
      {
        href: "/sluzby/ippc-integrovana-povoleni",
        label: "IPPC a integrovaná povolení",
        description: "Žádost, odborné přílohy a podání za klienta"
      },
      {
        href: "/sluzby/povoleni-provozu",
        label: "Povolení provozu zdroje",
        description: "Žádost a podání pro nový zdroj nebo změnu"
      },
      {
        href: "/sluzby/provozni-rady",
        label: "Provozní řády",
        description: "Provozní řády ke zdrojům a technologiím"
      },
      {
        href: "/sluzby/skoleni-chemicke-legislativy",
        label: "Školení chemické legislativy",
        description: "Školení na míru podle REACH a CLP"
      },
      {
        href: "/sluzby/bezpecnostni-listy",
        label: "Bezpečnostní listy",
        description: "Tvorba a aktualizace bezpečnostních listů"
      },
      {
        href: "/sluzby/chemicke-latky",
        label: "Chemické látky v provozu",
        description: "Evidence a posouzení chemických látek"
      }
    ]
  }
] as const;
