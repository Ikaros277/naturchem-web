/** Short visible offers based on existing service scope and owner-confirmed capabilities. */
export type ServiceQuoteGuide = { href: string; label: string };

export type ServiceInquiryIntent = {
  /** Broad topics can match unrelated articles. Keep direct offers editorially selected. */
  articleSlugs?: readonly string[];
  contactService?: import("@/lib/contact-services").ContactServiceOption;
  contactMessage: string;
  articlePrompt: string;
  articleAction?: string;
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
    heading: "Měření vibrací pro kategorizaci prací",
    features: [
      { title: "Vibrace přenášené na ruce", text: "Střídá pracovník brusku, vrtačku a utahovák? Podle průběhu směny vybereme nářadí a činnosti pro měření." },
      { title: "Celkové vibrace řidičů VZV a nakladačů", text: "Při měření u řidiče vysokozdvižného vozíku zohledníme jízdu mezi regály, přejezdy po dvoře i manipulaci s nákladem." },
      { title: "Protokol pro kategorizaci prací", text: "Předáme výsledky a vyhodnocení vibrací pro pracovní pozice v dohodnutém rozsahu." },
    ],
    quoteBasis: "U řidiče nás zajímá vozidlo a typická trasa, u brusiče nářadí a doba práce s ním. Podle popisu směny vybereme měřené pozice a připravíme cenu.",
    contactMessage: "Poptávám měření vibrací na pracovišti. Obec, nářadí nebo vozidla a popis směny: ",
    articlePrompt: "Pro nabídku měření vibrací napište typy strojů nebo vozidel, pracovní činnosti a dobu práce s nimi.",
  },
  "vypocty-osvetleni": {
    heading: "Co porovnáme ve Vašem projektu",
    features: [
      { title: "Svítidla a pracovní místa", text: "Do výkresu zakreslíme rozložení světla u strojů, na stolech a mezi regály. Uvidíte, kde pomůže posun svítidla a kde místní přisvětlení." },
      { title: "Denní osvětlení", text: "Porovnáme varianty oken a světlíků. V půdorysu uvidíte, kam denní světlo dosáhne a kde má smysl doplnit ho svítidly." },
      { title: "Venkovní a rušivé světlo", text: "U rampy nebo parkoviště porovnáme sklon a clonění svítidel. Ukážeme, jak se změna projeví na ploše i u oken sousedních domů." },
    ],
    quoteBasis: "Příklad zadání: Ve skladu přibudou vysoké regály. Ze situace svítidel a nového půdorysu porovnáme osvětlení uliček před úpravou a po ní.",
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
    quoteBasis: "Před kolaudací nám stačí půdorys a popis práce. Pokud stroje ještě nestojí, využijeme jejich plánované rozmístění.",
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
    contactMessage: "Potřebujeme vytvořit, upravit nebo zkontrolovat bezpečnostní list. Výrobek a požadovaná služba: ",
    articlePrompt: "Potřebujete nový bezpečnostní list nebo revizi? Uveďte produkt a dostupné podklady ke složení.",
  },
  "ispop": {
    heading: "Evidence, hlášení a podání do ISPOP",
    features: [
      { title: "Kontrola provozních údajů", text: "Porovnáme evidenci s povolením provozu, měřením emisí a skutečným stavem zdrojů." },
      { title: "Zpracování hlášení", text: "Připravíme souhrnnou provozní evidenci nebo další dohodnuté hlášení. Předem vymezíme agendu a ohlašovaný rok." },
      { title: "Podání za provozovatele", text: "Se zmocněním zajistíme podání do ISPOP. K odeslanému hlášení předáme potvrzení podání." },
    ],
    quoteBasis: "Napište nám rok a provozovnu. Uveďte, zda chcete hlášení zkontrolovat, připravit nebo také podat. Přihlašovací údaje neposílejte.",
    contactMessage: "ISPOP – provozovna, ohlašovaný rok a požadovaná služba: ",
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
    quoteBasis: "U jednoho zařízení vychází studie malého rozsahu orientačně na 5 000–15 000 Kč bez DPH. U areálu záleží na počtu zdrojů, nočním provozu i dopravě. Pošlete nám situaci a popis provozu, rozsah navrhneme my.",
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
    quoteBasis: "Popište místo a plánovaný provoz. Navrhneme rozsah výpočtu a v nabídce oddělíme případný odborný posudek od rozptylové studie.",
    contactMessage: "Poptávám rozptylovou studii. Místo, záměr a účel studie: ",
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
  "mereni-emisi": {
    articleSlugs: [
      "brouseni-kovu-plastu-emisni-limit-2028",
      "kotelna-a-plynovy-kotel-kdy-se-meri-emise-co-a-nox",
      "merici-misto-na-vyduchu-nejcastejsi-chyby-ktere-zkomplikuji-mereni-emisi",
      "merici-misto-na-vyduchu-proc-je-dulezite-uz-ve-fazi-projektu",
      "zalozni-dieselagregat-emise-povoleni-provozni-hodiny"
    ],
    contactMessage: "Poptávám měření emisí. Provozovna, zařízení a důvod měření (první, opakované nebo po změně): ",
    articlePrompt: "Napište nám, kde zdroj provozujete a zda jde o první měření, pravidelnou kontrolu nebo změnu technologie.",
    quoteBasis: "Stačí nám popis zařízení. Pokud máte povolení nebo starší protokol, můžete je přiložit. Určíme, které látky je třeba měřit.",
  },
  "mereni-hluku": {
    articleSlugs: [],
    contactMessage: "Potřebuji posoudit hluk. Odkud vychází, kde a kdy je slyšet: ",
    articlePrompt: "Popište, kde hluk slyšíte a v kterou denní dobu. Podle toho Vám doporučíme další postup.",
    quoteBasis: "U běžícího provozu rozlišíme hluk na pracovišti a v okolí. U plánované stavby posoudíme, zda pro Váš účel potřebujete hlukovou studii.",
  },
  "pracovni-prostredi": {
    articleSlugs: [],
    contactMessage: "Poptávám měření pracovního prostředí. Provozovna, pracovní činnost a důvod měření: ",
    articlePrompt: "Popište práci ve směně. Pokud zavádíte novou profesi nebo měníte technologii, uveďte, co se na pracovišti změní.",
    quoteBasis: "Pro novou profesi i po změně technologie navrhneme rozsah měření podle práce ve směně. Máte-li požadavek hygieny, stačí ho přiložit.",
  },
  "mereni-tepelna-chladova-zatez": {
    contactService: "Měření tepelné a chladové zátěže",
    contactMessage: "Potřebuji posoudit práci v teple nebo chladu. Místo, činnost a doba práce ve směně: ",
    articlePrompt: "Napište nám, jakou práci lidé v teple nebo chladu vykonávají a jak dlouho tam během směny pracují.",
    quoteBasis: "Popište jednu typickou směnu, například střídání práce u pece a mimo ni. Navrhneme, při kterých činnostech zátěž posoudit.",
  },
  "eia-posudky-poradenstvi": {
    articleSlugs: [
      "jake-podklady-potrebujete-pro-povoleni-prumysloveho-provozu-z-hlediska-zivotniho-prostredi",
      "jednotne-environmentalni-stanovisko-podklady-rychlejsi-rizeni",
    ],
    contactService: "EIA a oznámení záměru",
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
    contactMessage: "Řešíme EIA. Místo, záměr a co potřebujeme probrat nebo zpracovat: ",
    articlePrompt: "Pro nabídku oznámení EIA pošlete popis záměru, lokalitu, kapacitu a dostupnou projektovou dokumentaci.",
  },
};

// Short starts for enquiries where the customer may not have the full documentation.
const additionalQuoteBasis: Record<string, string> = {
  "mereni-diisokyanatu": "Napište, zda přípravek mícháte, stříkáte nebo nanášíte ručně. Z bezpečnostních listů vybereme látky pro měření.",
  "odborne-posudky": "Máte výzvu úřadu? Pošlete ji s popisem technologie. Navrhneme rozsah posudku a upřesníme, které výkresy potřebujeme.",
  "chemicke-latky": "Stačí popsat, kde látky skladujete a jak je pracovníci používají. Můžeme začít u jedné směsi nebo jednoho pracoviště.",
  "skoleni-chemicke-legislativy": "Uveďte, kdo se zúčastní a s jakými přípravky pracuje. Pro skladníky můžeme školení zaměřit na označování obalů a skladování.",
  "akusticke-posudky": "Označte v půdorysu zdroj hluku a dotčenou místnost. Pokud výkres nemáte, pro první domluvu stačí popis.",
  "modelove-vypocty": "Popište, o čem se rozhodujete, třeba kudy vést příjezdovou cestu. Navrhneme, které varianty má smysl porovnat.",
  "imisni-dopady": "Pošlete jeden situační výkres a odhad dopravy. Pro obě studie použijeme společné zadání.",
  "povoleni-provozu": "U nového zdroje začneme popisem zařízení. Při změně provozu využijeme i dosavadní rozhodnutí. Žádost můžeme podat za Vás.",
  "zjistovaci-rizeni-eia": "Pokud už úřad žádá doplnění, přiložte jeho vyjádření. Vybereme z něj požadavky na měření a studie a navrhneme další postup.",
  "technicke-prilohy": "Pošlete zadání projektanta. Můžete si objednat i jedinou přílohu, například rozptylovou studii k navržené kotelně.",
  "provozni-rady": "Popište změnu, například výměnu filtru nebo nové odsávání. Porovnáme ji se stávajícím řádem a navrhneme úpravy.",
  "eia-oznameni-zameru": "Pro první domluvu stačí místo, zamýšlená kapacita a popis projektu. Pokud je projekt zatím ve studii, pošlete její aktuální verzi.",
  "eia-posudky-poradenstvi": "Pošlete nám popis změny nebo vyjádření úřadu. Rozdělíme požadavky na jednotlivé úkoly a navrhneme, v jakém pořadí je řešit.",
};

export function getServiceQuoteBasis(slug: string): string | undefined {
  const key = slug.split("/").pop() ?? slug;
  return getServiceInquiryIntent(key)?.quoteBasis ?? additionalQuoteBasis[key];
}

// A reader asking about a project may not yet know which document is needed.
const articleEnquiries = new Map<string, ServiceInquiryIntent & { primary: string }>([
  ["protiprasna-opatreni-na-stavbe-dokumentace-urad", {
    primary: "technicke-prilohy",
    contactService: "Technické přílohy pro investory",
    articlePrompt: "Kde se bude stavět a jaké práce plánujete? Podle popisu stavby a požadavků úřadu Vám navrhneme rozsah podkladů.",
    articleAction: "Poptat posouzení prašnosti ze stavby",
    contactMessage: "Potřebujeme posoudit prašnost ze stavby. Místo a plánované práce: ",
  }],
  ["skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi", {
    primary: "odborne-posudky",
    contactService: "Odborné posudky",
    articlePrompt: "Popište nám zařízení a plánovanou změnu. Pokud už máte vyjádření úřadu, můžete ho přiložit.",
    articleAction: "Poptat podklady pro odpadové zařízení",
    contactMessage: "Potřebujeme podklady pro odpadové zařízení. Místo, typ zařízení a plánovaná změna: ",
  }],
  ["skladky-ovzdusi-povinnosti-2027", {
    primary: "povoleni-provozu",
    contactService: "Povolení provozu zdroje",
    articlePrompt: "Pošlete nám současné povolení skládky. Probereme s Vámi, jaké podklady budete potřebovat k jeho změně.",
    articleAction: "Probrat změnu povolení skládky",
    contactMessage: "Potřebujeme probrat změnu povolení provozu skládky. Lokalita a popis změny: ",
  }],
  ["zapach-z-provozovny-stiznost-pachove-latky", {
    primary: "odborne-posudky",
    contactService: "Odborné posudky",
    articlePrompt: "Kdy a kde je zápach cítit? Napište, co v té době v provozu probíhá. Navrhneme Vám další postup.",
    articleAction: "Probrat zápach z provozovny",
    contactMessage: "Potřebujeme řešit zápach z provozovny. Místo, doba výskytu a činnost v provozu: ",
  }],
]);

export function getServiceInquiryIntent(slug: string, articleSlug?: string): ServiceInquiryIntent | undefined {
  const key = slug.split("/").pop() ?? slug;
  const enquiry = articleSlug && articleEnquiries.get(articleSlug);
  if (enquiry && enquiry.primary === key) return enquiry;
  if (key === "mereni-emisi" && articleSlug === "kontinualni-mereni-emisi-hlaseni-isko-2028") {
    return {
      contactService: "Měření emisí",
      contactMessage: "Potřebuji posoudit povinnosti u kontinuálního měření emisí a hlášení do ISKO. Provozovna a zdroj: ",
      articlePrompt: "Uveďte, u kterého zdroje řešíte hlášení do ISKO. Pokud máte po ruce povolení provozu, můžete ho přiložit.",
    };
  }
  if (key === "technicke-prilohy" && articleSlug === "projektant-vs-ekologicky-konzultant-kdy-zapojit-odbornika-na-ovzdusi-hluk-a-eia") {
    return {
      contactService: "Technické přílohy pro investory",
      contactMessage: "Potřebujeme odborné přílohy k projektu. Záměr, lokalita a fáze přípravy: ",
      articlePrompt: "Pošlete nám stručný popis záměru nebo zadání od projektanta.",
    };
  }
  return getServiceCommercialIntent(key) ?? serviceInquiryIntent[key];
}
