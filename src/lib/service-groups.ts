export type ServiceGroupItem = {
  title: string;
  href: string;
  text: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  /** K čemu skupina slouží a jak ji zákazník čte. */
  intro: string;
  items: ServiceGroupItem[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "mericke-sluzby",
    title: "Akreditovaná a autorizovaná měření",
    intro:
      "Emise, hluk a pracovní prostředí. Protokoly pro provoz, kolaudaci a jednání s úřady.",
    items: [
      {
        title: "Měření pro kolaudaci",
        href: "/mereni-pro-kolaudaci",
        text: "Potřebujete protokoly podle požadavku úřadu? Rozsah určíme podle projektu a podmínek kolaudace."
      },
      {
        title: "Měření nové haly",
        href: "/mereni-nove-haly",
        text: "Spouštíte výrobu? Naplánujeme měření před instalací strojů i za provozu pro kategorizaci prací."
      },
      {
        title: "Měření pracovního prostředí",
        href: "/sluzby/pracovni-prostredi",
        text: "Podle práce ve směně vybereme, co změřit pro kategorizaci prací nebo na žádost hygieny."
      },
      {
        title: "Měření tepelné a chladové zátěže",
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        text: "Posoudíme práci u pece i v chladírně. Zohledníme, jak je práce namáhavá a jak dlouho ji lidé vykonávají."
      },
      {
        title: "Měření diisokyanátů (MDI, TDI, HDI)",
        href: "/sluzby/mereni-diisokyanatu",
        text: "Měříme expozici MDI, TDI a HDI při práci s PUR pěnami, dvousložkovými laky a lepidly."
      },
      {
        title: "Měření hluku a akustika",
        href: "/sluzby/mereni-hluku",
        text: "U běžícího stroje změříme hluk na pracovišti. Hluk z celého areálu posoudíme u okolních domů."
      },
      {
        title: "Autorizované měření emisí",
        href: "/sluzby/mereni-emisi",
        text: "Měříme emise z kotelen, lakoven i výrobních linek. V protokolu vyhodnotíme výsledky měření."
      },
      {
        title: "Měření vibrací na pracovišti",
        href: "/sluzby/mereni-vibraci",
        text: "U brusičů měříme vibrace přenášené na ruce, u řidičů vysokozdvižných vozíků vibrace celého těla."
      },
      {
        title: "Měření osvětlení",
        href: "/sluzby/mereni-osvetleni",
        text: "Po montáži svítidel změříme osvětlení pracovišť. Předáme protokol ke kolaudaci nebo kategorizaci prací."
      },
      {
        title: "Měření mikroklimatu",
        href: "/sluzby/mereni-mikroklimatu",
        text: "Při průvanu nebo přehřívání haly změříme teplotu, vlhkost a proudění vzduchu přímo u obsluhy."
      }
    ]
  },
  {
    id: "studie-vypocty",
    title: "Studie, výpočty a modelování",
    intro:
      "Posoudíme hluk, rozptyl emisí i osvětlení při přípravě staveb a změnách provozu.",
    items: [
      {
        title: "Rozptylové studie",
        href: "/sluzby/rozptylove-studie",
        text: "Spočítáme, jak se po spuštění nebo rozšíření provozu změní koncentrace znečišťujících látek v okolí."
      },
      {
        title: "Hlukové studie",
        href: "/sluzby/hlukove-studie",
        text: "Před stavbou nebo montáží spočítáme, jaký hluk se od zařízení a z dopravy dostane k okolním domům."
      },
      {
        title: "Akustické posudky uvnitř budov",
        href: "/sluzby/akusticke-posudky",
        text: "Posoudíme hluk strojovny nebo vzduchotechniky v místnostech budovy a navrhneme úpravy."
      },
      {
        title: "Výpočty osvětlení",
        href: "/sluzby/vypocty-osvetleni",
        text: "Před montáží porovnáme návrhy osvětlení haly. V půdorysu ukážeme vliv svítidel, oken a světlíků."
      },
      {
        title: "Modelové výpočty pro porovnání variant",
        href: "/sluzby/modelove-vypocty",
        text: "Porovnáme dvě polohy výduchu nebo různé trasy nákladních aut. Výsledky Vám pomohou vybrat variantu."
      },
      {
        title: "Hluk a ovzduší pro jeden záměr",
        href: "/sluzby/imisni-dopady",
        text: "Společně posoudíme dopad výroby a dopravy v areálu na hluk a ovzduší v okolí."
      }
    ]
  },
  {
    id: "povolovaci-podklady",
    title: "Povolovací a úřední dokumentace",
    intro:
      "Odborné posudky, provozní řády a žádosti o povolení provozu či IPPC.",
    items: [
      {
        title: "Odborné posudky",
        href: "/sluzby/odborne-posudky",
        text: "K povolení nového zdroje nebo změně technologie zpracujeme odborný posudek podle zákona o ochraně ovzduší."
      },
      {
        title: "Provozní řády",
        href: "/sluzby/provozni-rady",
        text: "Pro nový zdroj připravíme provozní řád. Při změně odsávání nebo filtrace upravíme stávající řád."
      },
      {
        title: "Povolení provozu zdroje",
        href: "/sluzby/povoleni-provozu",
        text: "Zpracujeme žádost o vydání nebo změnu povolení provozu zdroje. Připravíme přílohy a žádost za Vás můžeme podat."
      },
      {
        title: "IPPC a změny povolení",
        href: "/sluzby/ippc-integrovana-povoleni",
        text: "Pro nové zařízení i rozšíření provozu připravíme žádost, odborné přílohy a dohodneme s Vámi podání."
      }
    ]
  },
  {
    id: "eia-investice",
    title: "EIA a investiční příprava",
    intro:
      "Oznámení záměru, zjišťovací řízení a odborné přílohy pro investiční přípravu.",
    items: [
      {
        title: "EIA a oznámení záměru",
        href: "/sluzby/eia-oznameni-zameru",
        text: "Pro investora zpracujeme celé oznámení záměru a zajistíme návaznost jednotlivých studií."
      },
      {
        title: "Podklady pro zjišťovací řízení EIA",
        href: "/sluzby/zjistovaci-rizeni-eia",
        text: "Zpracovateli oznámení dodáme dílčí posouzení a podklady k připomínkám úřadu."
      },
      {
        title: "Technické přílohy pro investory",
        href: "/sluzby/technicke-prilohy",
        text: "Projektantům dodáme jednotlivé studie a výpočty k hluku, ovzduší, dopravě nebo emisím."
      }
    ]
  },
  {
    id: "evidence-reporting",
    title: "Evidence, hlášení a chemické látky",
    intro:
      "ISPOP, emisní údaje a pravidla pro chemické látky v provozu.",
    items: [
      {
        title: "ISPOP a souhrnná provozní evidence",
        href: "/sluzby/ispop",
        text: "Připravíme roční hlášení podle provozní evidence. Na základě zmocnění ho za Vás podáme v ISPOP."
      },
      {
        title: "Uhlíková stopa a emisní data (GHG)",
        href: "/sluzby/ghg-overovani",
        text: "Spočítáme uhlíkovou stopu firmy a připravíme přehled emisí skleníkových plynů pro odběratele."
      },
      {
        title: "Chemické látky v provozu",
        href: "/sluzby/chemicke-latky",
        text: "Zkontrolujeme skladování chemických látek, značení obalů a bezpečnostní listy ve Vašem provozu."
      }
    ]
  },
  {
    id: "skoleni-podpora",
    title: "Školení a bezpečnostní listy",
    intro:
      "Chemická legislativa, bezpečnostní listy a označování látek a směsí.",
    items: [
      {
        title: "Školení chemického zákona a chemické legislativy",
        href: "/sluzby/skoleni-chemicke-legislativy",
        text: "S pracovníky skladu a výroby projdeme značení obalů a bezpečnostní listy přípravků, které používají."
      },
      {
        title: "Bezpečnostní listy a označování",
        href: "/sluzby/bezpecnostni-listy",
        text: "Vypracujeme bezpečnostní list pro novou směs nebo zkontrolujeme a aktualizujeme stávající list."
      }
    ]
  }
];
