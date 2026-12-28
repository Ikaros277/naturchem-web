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
      { title: "Měření vibrací na ruce", text: "Pokud pracovník střídá brusku, vrtačku a utahovák, zohledníme, jak dlouho a při jaké práci používá každý nástroj." },
      { title: "Celkové vibrace řidičů VZV a nakladačů", text: "Při měření u řidiče vysokozdvižného vozíku zohledníme jízdu mezi regály, přejezdy po dvoře i manipulaci s nákladem." },
      { title: "Protokol pro kategorizaci prací", text: "Předáme výsledky a vyhodnocení vibrací pro pracovní pozice v dohodnutém rozsahu." },
    ],
    quoteBasis: "U brusiče stačí uvést nářadí a přibližnou dobu práce, u řidiče typ vozíku a obvyklou trasu. Z popisu směny vybereme činnosti pro měření a připravíme nabídku.",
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
    quoteBasis: "Pošlete nám náčrt nebo půdorys a popište, co potřebujete ověřit. Pokud svítidla teprve vybíráte, můžeme porovnat návrhy dodavatelů.",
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
    quoteBasis: "Ke kolaudaci nám pošlete půdorys a popis práce. U haly před instalací strojů využijeme plánované rozmístění pracovišť. Domluvíme s Vámi vhodný termín měření.",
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
    quoteBasis: "U nového listu nám napište, pro jaký výrobek a trh ho potřebujete. U revize přiložte dosavadní list a uveďte, co se změnilo. Podle počtu výrobků a rozsahu úprav připravíme nabídku.",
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
    quoteBasis: "Napište nám provozovnu, rok a druh hlášení, třeba souhrnnou provozní evidenci. Hlášení zkontrolujeme, připravíme nebo za Vás na základě zmocnění podáme. Přihlašovací údaje neposílejte.",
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
    quoteBasis: "Pokud odběratel požaduje uhlíkovou stopu firmy, pošlete nám jeho dotazník a období, za které údaje potřebuje. Nezajišťujeme nezávislé akreditované ověření EU ETS.",
    contactMessage: "Poptávám výpočet uhlíkové stopy nebo kontrolu emisních dat GHG. Účel, sledované období a dostupná data: ",
    articlePrompt: "Pro výpočet emisí GHG nebo uhlíkové stopy pošlete zadání, sledované období a údaje o spotřebách. Akreditované ověření EU ETS neposkytujeme.",
  },
  "hlukove-studie": {
    heading: "Zpracování hlukové studie",
    features: [
      { title: "Záměr a zdroje hluku", text: "Ze situace stavby a technických listů určíme, které zdroje hluku a které okolní budovy zahrnout do výpočtu." },
      { title: "Umístění čerpadla nebo vzduchotechniky", text: "Před montáží porovnáme hluk u okolních domů pro různá umístění jednotky. Zohledníme také noční provoz." },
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
    quoteBasis: "U nové lakovny nám pro začátek stačí místo a popis technologie. Při rozšíření výroby uveďte, co přibude. Navrhneme rozsah studie a případný odborný posudek naceníme zvlášť.",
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
    quoteBasis: "U nového zařízení nám popište technologii a plánovanou kapacitu. Při rozšíření provozu stačí uvést, co se mění, a přiložit integrované povolení. Potřebné přílohy navrhneme my.",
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
    quoteBasis: "Pro první měření nám popište zařízení a místo provozu. Při opakovaném měření můžete rovnou přiložit poslední protokol a uvést, co se změnilo. Rozsah navrhneme my.",
  },
  "mereni-hluku": {
    articleSlugs: [],
    contactMessage: "Potřebuji posoudit hluk. Odkud vychází, kde a kdy je slyšet: ",
    articlePrompt: "Popište, kde hluk slyšíte a v kterou denní dobu. Podle toho Vám doporučíme další postup.",
    quoteBasis: "Napište nám, zda hluk vadí obsluze stroje nebo lidem v okolí, a kdy je slyšet. Podle toho navrhneme místa a dobu měření.",
  },
  "pracovni-prostredi": {
    articleSlugs: [],
    contactMessage: "Poptávám měření pracovního prostředí. Provozovna, pracovní činnost a důvod měření: ",
    articlePrompt: "Popište práci ve směně. Pokud zavádíte novou profesi nebo měníte technologii, uveďte, co se na pracovišti změní.",
    quoteBasis: "U nové profese nám popište činnosti během směny. Po změně linky stačí uvést, co se u obsluhy změnilo. Vybereme, které faktory změřit. Máte-li požadavek hygieny, můžete ho rovnou přiložit.",
  },
  "mereni-tepelna-chladova-zatez": {
    contactService: "Měření tepelné a chladové zátěže",
    contactMessage: "Potřebuji posoudit práci v teple nebo chladu. Místo, činnost a doba práce ve směně: ",
    articlePrompt: "Napište nám, jakou práci lidé v teple nebo chladu vykonávají a jak dlouho tam během směny pracují.",
    quoteBasis: "Jak dlouho lidé obsluhují pec nebo pracují v chladírně? Stačí přibližný čas a popis práce po zbytek směny. Navrhneme, při kterých činnostech zátěž posoudit.",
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
    quoteBasis: "Pokud je u linky průvan, napište, kde obsluha stojí a kdy ho cítí. Pokud se hala přehřívá, uveďte i druh práce. Podle toho navrhneme měření a posoudíme, zda řešit i zátěž teplem.",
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
  "mereni-diisokyanatu": "Bezpečnostní list lepidla, laku nebo pěny můžete přiložit přímo k poptávce. Napište, jak přípravek mícháte nebo nanášíte. Podle složení a způsobu práce navrhneme, co měřit.",
  "odborne-posudky": "Měníte technologii nebo přidáváte zdroj? Popište úpravu a přiložte případnou výzvu úřadu. Z ní zjistíme, k čemu má posudek sloužit a které údaje budeme potřebovat.",
  "chemicke-latky": "Můžeme začít u jednoho pracoviště. Popište, jaké směsi tam používáte, kde je skladujete a zda je přeléváte do menších obalů. Navrhneme rozsah kontroly.",
  "skoleni-chemicke-legislativy": "Se skladníky projdeme značení obalů. Obsluze ve výrobě ukážeme, kde v bezpečnostním listu najde údaje k používané směsi. Stačí uvést profese a příklady přípravků.",
  "akusticke-posudky": "U hluku ze strojovny nám stačí popsat, kde je zařízení a ve které místnosti ho slyšíte. Máte-li půdorys, můžete ho přiložit.",
  "modelove-vypocty": "Zvažujete přesun ventilátoru na druhou stranu haly? Pošlete nám náčrt s možným umístěním. Porovnáme hluk u okolních domů a vysvětlíme, kdy má smysl zpracovat celou studii.",
  "imisni-dopady": "Při rozšíření areálu nám přiložte situaci a odhad, o kolik se změní počet jízd. Vliv dopravy i technologie na hluk a ovzduší posoudíme pro stejný rozsah výroby.",
  "povoleni-provozu": "U nového zdroje nám stačí popis zařízení a místo provozu. Při změně přiložte dosavadní rozhodnutí. Zjistíme, co je třeba doplnit, a žádost můžeme podat za Vás.",
  "zjistovaci-rizeni-eia": "Přiložte připomínku úřadu. Pokud se týká třeba dopravy k hale, vybereme potřebné údaje ze zadání a navrhneme, kterou část oznámení doplnit.",
  "technicke-prilohy": "Pokud si oznámení nebo projekt zpracováváte sami, stačí nám poslat zadání k příslušné části. Dodáme i jedinou přílohu, třeba rozptylovou studii k navržené kotelně.",
  "provozni-rady": "U nové lakovny nám popište technologii a odsávání. Pokud měníte filtr nebo odsávání, přiložte stávající řád. Navrhneme, které části upravit.",
  "eia-oznameni-zameru": "Pro celé oznámení EIA nám napište, kde má záměr vzniknout, jakou má mít kapacitu a v jaké fázi je projekt. Z dostupné studie nebo náčrtu navrhneme rozsah příloh.",
  "eia-posudky-poradenstvi": "U rozšíření výroby nám pošlete popis změny nebo vyjádření úřadu. Navrhneme pořadí prací a ukážeme Vám, které údaje využijeme ve více dokumentech.",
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
