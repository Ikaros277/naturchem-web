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
        text: "Měření pro kategorizaci prací, BOZP a požadavky hygieny. Pomůžeme Vám vybrat faktory podle činnosti."
      },
      {
        title: "Měření tepelné a chladové zátěže",
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        text: "Práce u pece nebo v chladu. Zohledníme fyzickou náročnost práce a dobu expozice."
      },
      {
        title: "Měření diisokyanátů (MDI, TDI, HDI)",
        href: "/sluzby/mereni-diisokyanatu",
        text: "Expozice při práci s PUR pěnami, dvousložkovými laky a lepidly."
      },
      {
        title: "Měření hluku a akustika",
        href: "/sluzby/mereni-hluku",
        text: "Změříme hluk u strojů, na pracovištích i v okolí provozovny."
      },
      {
        title: "Měření emisí ze stacionárních zdrojů",
        href: "/sluzby/mereni-emisi",
        text: "Měříme emise z kotelen, lakoven, kogeneračních jednotek a výrobních linek."
      },
      {
        title: "Měření vibrací",
        href: "/sluzby/mereni-vibraci",
        text: "Vibrace z ručního nářadí i celkové vibrace u řidičů strojů a vozíků."
      },
      {
        title: "Měření osvětlení",
        href: "/sluzby/mereni-osvetleni",
        text: "Skutečný stav po instalaci svítidel. Protokol pro kolaudaci nebo kategorizaci prací."
      },
      {
        title: "Měření mikroklimatu",
        href: "/sluzby/mereni-mikroklimatu",
        text: "Teplota, vlhkost a proudění vzduchu u pracovních míst."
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
        text: "Vypočteme, jak nový nebo upravený provoz ovlivní kvalitu ovzduší v okolí. Podle zadání porovnáme varianty."
      },
      {
        title: "Hlukové studie",
        href: "/sluzby/hlukove-studie",
        text: "Posoudíme, jak se hluk plánované technologie, areálu nebo dopravy projeví v okolí stavby."
      },
      {
        title: "Akustické posudky uvnitř budov",
        href: "/sluzby/akusticke-posudky",
        text: "Posoudíme hluk strojoven a zařízení uvnitř budov. Podle výsledku navrhneme opatření."
      },
      {
        title: "Výpočty osvětlení",
        href: "/sluzby/vypocty-osvetleni",
        text: "Porovnáme rozmístění svítidel, oken a světlíků. Výsledky vyznačíme v půdorysu pracoviště."
      },
      {
        title: "Modelové výpočty pro porovnání variant",
        href: "/sluzby/modelove-vypocty",
        text: "Výpočtem porovnáme umístění technologie nebo odlišné režimy provozu. Výsledky lze využít v navazujících studiích."
      },
      {
        title: "Hluk a ovzduší pro jeden záměr",
        href: "/sluzby/imisni-dopady",
        text: "Hluk a ovzduší posoudíme pro stejnou variantu projektu. Investor dostane společné shrnutí obou výsledků."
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
        text: "Zpracujeme odborný posudek podle zákona o ochraně ovzduší pro nový zdroj nebo změnu technologie."
      },
      {
        title: "Provozní řády",
        href: "/sluzby/provozni-rady",
        text: "Vypracujeme nový provozní řád nebo stávající upravíme podle skutečného provozu zdroje."
      },
      {
        title: "Povolení provozu zdroje",
        href: "/sluzby/povoleni-provozu",
        text: "Připravíme žádost a odborné podklady pro vydání či změnu povolení. Podání můžeme zajistit za Vás."
      },
      {
        title: "IPPC a změny povolení",
        href: "/sluzby/ippc-integrovana-povoleni",
        text: "Zpracujeme žádost o integrované povolení nebo jeho změnu včetně odborných příloh a podání v dohodnutém rozsahu."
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
        text: "Vypracujeme oznámení záměru a sladíme odborné přílohy podle podoby projektu."
      },
      {
        title: "Podklady pro zjišťovací řízení EIA",
        href: "/sluzby/zjistovaci-rizeni-eia",
        text: "Zpracovatelům EIA dodáme dílčí posouzení pro zjišťovací řízení."
      },
      {
        title: "Technické přílohy pro investory",
        href: "/sluzby/technicke-prilohy",
        text: "Podle zadání projektanta připravíme přílohy k rozptylu, hluku, dopravě a emisím."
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
        text: "Zkontrolujeme provozní evidenci a vyplníme hlášení. Na základě zmocnění je za Vás podáme v ISPOP."
      },
      {
        title: "Uhlíková stopa a emisní data (GHG)",
        href: "/sluzby/ghg-overovani",
        text: "Vypočteme emise skleníkových plynů, zkontrolujeme vstupní data a připravíme podklad k vykázání."
      },
      {
        title: "Chemické látky v provozu",
        href: "/sluzby/chemicke-latky",
        text: "Prověříme skladování, označení a bezpečnostní listy k látkám, které používáte ve výrobě."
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
        text: "Školení stavíme na látkách a směsích, s nimiž Vaši zaměstnanci pracují."
      },
      {
        title: "Bezpečnostní listy a označování",
        href: "/sluzby/bezpecnostni-listy",
        text: "Zpracujeme nový bezpečnostní list, upravíme stávající nebo zkontrolujeme údaje pro označení výrobku."
      }
    ]
  }
];
