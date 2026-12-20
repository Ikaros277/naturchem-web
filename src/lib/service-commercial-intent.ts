/** Short visible offers based on existing service scope and owner-confirmed capabilities. */
export type ServiceQuoteGuide = { href: string; label: string };

export type ServiceInquiryIntent = {
  contactMessage: string;
  articlePrompt: string;
  quoteBasis?: string;
  quoteGuide?: ServiceQuoteGuide;
};

export type ServiceCommercialIntent = ServiceInquiryIntent & {
  heading: string;
  features: readonly { title: string; text: string }[];
  quoteBasis: string;
};

export const serviceCommercialIntent: Record<string, ServiceCommercialIntent> = {
  "mereni-vibraci": {
    heading: "Měření vibrací při práci",
    features: [
      { title: "Vibrace přenášené na ruce", text: "Při broušení nebo řezání změříme vibrace na rukojeti. Pro hodnocení potřebujeme znát i dobu práce s jednotlivými nástroji." },
      { title: "Celkové vibrace", text: "U řidiče vysokozdvižného vozíku nebo nakladače měříme vibrace na sedadle při obvyklé jízdě a manipulaci s nákladem." },
      { title: "Protokol pro kategorizaci prací", text: "Předáme výsledky a vyhodnocení vibrací pro pracovní pozice v dohodnutém rozsahu." },
    ],
    quoteBasis: "Cenu určíme podle počtu strojů, pracovních činností a měřených pozic. Uveďte také dobu práce se stroji.",
    contactMessage: "Poptávám měření vibrací. Stroje nebo vozidla, pracovní činnosti a doba práce: ",
    articlePrompt: "Pro nabídku měření vibrací napište typy strojů nebo vozidel, pracovní činnosti a dobu práce s nimi.",
  },
  "vypocty-osvetleni": {
    heading: "Co porovnáme ve Vašem projektu",
    features: [
      { title: "Svítidla a pracovní místa", text: "Do výkresu zakreslíme rozložení světla u strojů, na stolech a mezi regály. Uvidíte, kde pomůže posun svítidla a kde místní přisvětlení." },
      { title: "Denní osvětlení", text: "Porovnáme varianty oken a světlíků. V půdorysu uvidíte, kam denní světlo dosáhne a kde má smysl doplnit ho svítidly." },
      { title: "Venkovní a rušivé světlo", text: "U rampy nebo parkoviště porovnáme sklon a clonění svítidel. Ukážeme, jak se změna projeví na ploše i u oken sousedních domů." },
    ],
    quoteBasis: "Cenu stanovíme podle počtu prostorů a variant. Pro první domluvu stačí stručně popsat záměr.",
    contactMessage: "Poptávám výpočet osvětlení. Místo stavby, typ prostoru a co potřebujeme ověřit: ",
    articlePrompt: "Před výběrem svítidel porovnáme varianty podle rozmístění pracovišť.",
  },
  "mereni-osvetleni": {
    heading: "Měření osvětlení a protokol",
    features: [
      { title: "Pracovní místa i celý prostor", text: "Ve výrobě, skladech i kancelářích měříme umělé a denní osvětlení. Venku měříme umělé osvětlení pracovišť." },
      { title: "Rozsah podle účelu měření", text: "Zohledníme pracovní činnosti, rozmístění pracovišť a zadání pro KHS, kolaudaci nebo interní kontrolu." },
      { title: "Výsledky s vyhodnocením", text: "Předáme protokol s měřicími místy, podmínkami a výsledky. Při nedostatcích doporučíme úpravy osvětlení." },
    ],
    quoteBasis: "Rozsah a cenu určíme podle počtu prostorů, pracovních míst a typu osvětlení.",
    contactMessage: "Poptávám měření osvětlení. Místo, pracovní činnosti a účel měření: ",
    articlePrompt: "Pro nabídku měření osvětlení nám pošlete půdorys, popis práce a případný požadavek KHS.",
  },
  "bezpecnostni-listy": {
    heading: "Nový bezpečnostní list nebo revize",
    features: [
      { title: "Zpracování nového listu", text: "Vypracujeme bezpečnostní list látky nebo směsi z podkladů k produktu a jeho složení." },
      { title: "Revize stávající dokumentace", text: "Zkontrolujeme dodaný bezpečnostní list a údaje pro označování. Doplníme potřebné úpravy." },
      { title: "Používání chemie v provozu", text: "Zkontrolujeme souvislost bezpečnostního listu s označováním, skladováním a pracovními postupy." },
    ],
    quoteBasis: "Cenu určíme podle počtu produktů, požadované úpravy a dostupnosti údajů o složení.",
    contactMessage: "Poptávám zpracování nebo revizi bezpečnostního listu. Produkt, počet listů a dostupné podklady: ",
    articlePrompt: "Potřebujete nový bezpečnostní list nebo revizi? Uveďte produkt a dostupné podklady ke složení.",
  },
  "ispop": {
    heading: "Evidence, hlášení a podání do ISPOP",
    features: [
      { title: "Kontrola provozních údajů", text: "Porovnáme evidenci s povolením provozu, měřením emisí a skutečným stavem zdrojů." },
      { title: "Zpracování hlášení", text: "Připravíme souhrnnou provozní evidenci nebo další dohodnuté hlášení. Předem vymezíme agendu a ohlašovaný rok." },
      { title: "Podání za provozovatele", text: "Se zmocněním zajistíme podání do ISPOP. K odeslanému hlášení předáme potvrzení podání." },
    ],
    quoteBasis: "Pro nabídku potřebujeme ohlašovaný rok, agendu a přehled zdrojů. Rozsah podání a zastoupení dohodneme předem.",
    contactMessage: "Poptávám zpracování a podání hlášení do ISPOP. Agenda, ohlašovaný rok a provozovna: ",
    articlePrompt: "Zajistíme zpracování i podání do ISPOP. Napište agendu, ohlašovaný rok a provozovnu; přiložte předchozí hlášení.",
  },
  "ghg-overovani": {
    heading: "Výpočet uhlíkové stopy a kontrola dat",
    features: [
      { title: "Zadání a hranice výpočtu", text: "Vymezíme provoz, sledované období a požadovaný výstup pro odběratele, investora nebo interní potřebu." },
      { title: "Výpočet emisí GHG", text: "Zkontrolujeme spotřeby, emisní faktory a návaznost na provozní data. Vypočítáme emise v dohodnutém rozsahu." },
      { title: "Výpočet pro odběratele", text: "Předáme výpočet se zdroji dat a použitou metodikou. Akreditované ověření EU ETS neposkytujeme." },
    ],
    quoteBasis: "Pošlete požadavek odběratele nebo zadání, sledované období a dostupná data. Nezajišťujeme nezávislé akreditované ověření EU ETS.",
    contactMessage: "Poptávám výpočet uhlíkové stopy nebo kontrolu emisních dat GHG. Účel, sledované období a dostupná data: ",
    articlePrompt: "Pro výpočet emisí GHG nebo uhlíkové stopy pošlete zadání, sledované období a údaje o spotřebách. Akreditované ověření EU ETS neposkytujeme.",
  },
  "hlukove-studie": {
    heading: "Zpracování hlukové studie",
    features: [
      { title: "Záměr a zdroje hluku", text: "Ze situace stavby a technických listů určíme, které zdroje hluku a které okolní budovy zahrnout do výpočtu." },
      { title: "Výpočet a varianty", text: "Zvažujete dvě umístění vzduchotechniky? Porovnáme hluk u okolních domů ve dne i v noci a posoudíme případné odhlučnění." },
      { title: "Studie pro povolování", text: "Předáme hlukovou studii s výpočtem a vyhodnocením pro KHS, stavební úřad nebo jako přílohu EIA." },
    ],
    quoteBasis: "Cena závisí na počtu zdrojů, variantách a rozsahu posouzení okolí.",
    quoteGuide: {
      href: "/poradna/cena-hlukove-studie-podklady-nabidka/",
      label: "Orientační ceny hlukových studií",
    },
    contactMessage: "Poptávám zpracování hlukové studie. Záměr, zdroje hluku, provozní režim a požadavek úřadu: ",
    articlePrompt: "Pro nabídku hlukové studie pošlete situaci záměru, technické listy zdrojů a denní i noční režim.",
  },
  "rozptylove-studie": {
    heading: "Zpracování rozptylové studie",
    features: [
      { title: "Zdroje a emisní vstupy", text: "U lakovny vyjdeme z parametrů výduchů a doby provozu. U recyklační linky do zadání zahrneme i manipulaci s materiálem a dopravu." },
      { title: "Imisní příspěvek záměru", text: "Vypočítáme dopad zdrojů na kvalitu ovzduší v okolí. Podle zadání porovnáme varianty technologie nebo provozu." },
      { title: "Studie pro úřad či EIA", text: "Předáme rozptylovou studii s použitými vstupy, výsledky a vyhodnocením pro požadovaný účel." },
    ],
    quoteBasis: "Cena závisí na počtu zdrojů, hodnocených látkách a posuzovaných variantách.",
    contactMessage: "Poptávám zpracování rozptylové studie. Záměr, zdroje emisí, výduchy a účel studie: ",
    articlePrompt: "Pro nabídku rozptylové studie pošlete situaci, parametry zdrojů a výduchů a dostupné emisní údaje.",
  },
  "ippc-integrovana-povoleni": {
    heading: "Žádost o IPPC a podání za klienta",
    features: [
      { title: "Nové povolení nebo změna", text: "U nového zařízení popíšeme technologii a provozní podmínky. Při změně porovnáme plánované úpravy s platným integrovaným povolením." },
      { title: "Žádost a odborné přílohy", text: "Zpracujeme žádost a sladíme měření, studie a provozní údaje. Rozsah příloh uvedeme v nabídce." },
      { title: "Podání a doplnění podkladů", text: "Zajistíme podání za klienta a doplnění dokumentace podle připomínek úřadu. Povolení vydává příslušný úřad." },
    ],
    quoteBasis: "Pro nabídku pošlete aktuální povolení, popis zařízení a plánované změny. Nový záměr popište včetně technologie a kapacity.",
    contactMessage: "Potřebujeme vyřídit integrované povolení nebo jeho změnu. Zařízení a plánovaný záměr: ",
    articlePrompt: "K žádosti nebo změně IPPC nám pošlete popis zařízení, plánovanou změnu a stávající povolení, pokud ho máte.",
  },
};

export function getServiceCommercialIntent(slug: string): ServiceCommercialIntent | undefined {
  return serviceCommercialIntent[slug.split("/").pop() ?? slug];
}

/** Inquiry context without adding another offer section to the service page. */
const serviceInquiryIntent: Record<string, ServiceInquiryIntent> = {
  "eia-posudky-poradenstvi": {
    contactMessage: "Potřebujeme sladit více podkladů pro jeden záměr. Místo, současná fáze a požadované dokumenty: ",
    articlePrompt: "Uveďte místo, fázi záměru a podklady, které již máte.",
  },
  "mereni-mikroklimatu": {
    quoteBasis: "Cenu určíme podle počtu prostorů, pracovních míst a účelu měření. Přiložte požadavek KHS nebo předchozí protokol, pokud je máte.",
    contactMessage: "Poptávám měření mikroklimatických podmínek. Provoz, pracovní místa a účel měření: ",
    articlePrompt: "Pro nabídku měření mikroklimatu popište provoz a pracovní místa. Přiložte půdorys nebo požadavek KHS, pokud je máte.",
  },
  "provozni-rady": {
    contactMessage: "Poptávám zpracování nebo aktualizaci provozního řádu zdroje. Zdroj a plánovaná změna: ",
    articlePrompt: "Potřebujete zpracovat nebo aktualizovat provozní řád? Pošlete popis zdroje, povolení provozu a stávající řád, pokud ho máte.",
  },
  "eia-oznameni-zameru": {
    contactMessage: "Potřebujeme zpracovat nebo doplnit oznámení záměru EIA. Lokalita, kapacita a dostupná dokumentace: ",
    articlePrompt: "Pro nabídku oznámení EIA pošlete popis záměru, lokalitu, kapacitu a dostupnou projektovou dokumentaci.",
  },
};

export function getServiceInquiryIntent(slug: string): ServiceInquiryIntent | undefined {
  const key = slug.split("/").pop() ?? slug;
  return getServiceCommercialIntent(key) ?? serviceInquiryIntent[key];
}
