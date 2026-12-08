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
        text: "Měření hluku, osvětlení, mikroklimatu a dalších faktorů podle projektu či požadavku úřadu."
      },
      {
        title: "Měření nové haly",
        href: "/mereni-nove-haly",
        text: "Sjednotíme měření nových pracovišť pro uvedení haly do provozu a kategorizaci prací."
      },
      {
        title: "Měření pracovního prostředí",
        href: "/sluzby/pracovni-prostredi",
        text: "Měříme prašnost, chemické látky, hluk, mikroklima, osvětlení a vibrace. Protokol využijete pro kategorizaci prací nebo pro KHS."
      },
      {
        title: "Měření tepelné a chladové zátěže",
        href: "/sluzby/mereni-tepelna-chladova-zatez",
        text: "Hodnotíme horko a chlad s ohledem na náročnost práce a dobu, kterou zaměstnanci v těchto podmínkách tráví."
      },
      {
        title: "Měření diisokyanátů (MDI, TDI, HDI)",
        href: "/sluzby/mereni-diisokyanatu",
        text: "Při práci s PUR pěnami, dvousložkovými laky a lepidly měříme expozici pomocí osobních i stacionárních odběrů."
      },
      {
        title: "Měření hluku a akustika",
        href: "/sluzby/mereni-hluku",
        text: "Změříme hluk u strojů, na pracovištích i v okolí provozovny."
      },
      {
        title: "Měření emisí ze stacionárních zdrojů",
        href: "/sluzby/mereni-emisi",
        text: "Měříme emise z kotelen, lakoven, kogeneračních jednotek a výrobních linek. Podle zdroje stanovíme NOx, CO, TOC/VOC, TZL a další látky."
      },
      {
        title: "Měření vibrací",
        href: "/sluzby/mereni-vibraci",
        text: "Hodnotíme vibrace z nářadí i vibrace působící na řidiče strojů a vozíků. Výsledky využijete při kategorizaci prací."
      },
      {
        title: "Měření osvětlení",
        href: "/sluzby/mereni-osvetleni",
        text: "Změříme osvětlení pracovišť uvnitř i venku. Připravíme protokol pro KHS, kategorizaci prací nebo kolaudaci."
      },
      {
        title: "Měření mikroklimatu",
        href: "/sluzby/mereni-mikroklimatu",
        text: "Teplota, vlhkost a proudění vzduchu na pracovištích."
      }
    ]
  },
  {
    id: "studie-vypocty",
    title: "Studie, výpočty a modelování",
    intro:
      "Rozptylové a hlukové studie pro projekty, nové technologie a změny provozu.",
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
        title: "Akustické posudky",
        href: "/sluzby/akusticke-posudky",
        text: "Posoudíme hluk strojoven a zařízení uvnitř budov. Podle výsledku navrhneme opatření."
      },
      {
        title: "Modelové výpočty",
        href: "/sluzby/modelove-vypocty",
        text: "Výpočtem porovnáme umístění technologie nebo odlišné režimy provozu. Výsledky lze využít v navazujících studiích."
      },
      {
        title: "Imisní a hlukové dopady záměrů",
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
        title: "Zjišťovací řízení EIA",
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
    title: "Provozní evidence, vykazování a legislativní poradenství",
    intro:
      "ISPOP, emisní údaje a pravidla pro chemické látky v provozu.",
    items: [
      {
        title: "ISPOP a souhrnná provozní evidence",
        href: "/sluzby/ispop",
        text: "Zkontrolujeme provozní evidenci a vyplníme hlášení. Na základě zmocnění je za Vás podáme v ISPOP."
      },
      {
        title: "GHG a skleníkové plyny",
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
    title: "Školení a odborná podpora",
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
