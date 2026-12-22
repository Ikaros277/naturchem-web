import type { Guidance } from "./results";

function authorityTask(path: string[], id: string) {
  if (path.includes("kolaudace") || id === "kolaudaceHluk")
    return "Ve výzvě označte požadované prostory, podmínky zkoušky a termín doložení. Mezi měřením a odevzdáním nechte čas na zpracování protokolu.";
  if (path.includes("vyzvaPrace"))
    return "Přiřaďte požadavek hygieny ke konkrétní profesi a směně. Vyznačte lhůtu a rozlište, zda chybí protokol, nebo údaje v podání.";
  if (path.includes("vyzvaProjekt"))
    return "K zadání přiložte přesné znění požadavku úřadu, lhůtu a číslo verze projektu. Při doplnění označte změny od posledního podání.";
  if (path.includes("vyzvaHluk"))
    return "Ve výzvě označte dotčená místa, posuzovanou část dne a lhůtu. Podle požadovaného výstupu s Vámi upřesníme zadání výpočtu nebo měření.";
  if (path.includes("vyzvaOvzdusi"))
    return "Přiřaďte požadavek ke správné provozovně, zdroji a období. Ve výzvě zkontrolujte lhůtu a způsob předání dokladů.";
  return "Ve výzvě si označte termín, místo a přesný název požadovaného dokladu.";
}

function specificAdvice(path: string[], id: string, base: Guidance): Guidance {
  if (id === "zadani" && path.includes("zaver")) return {
    ...base,
    title: "Nejasný závěr zjišťovacího řízení",
    answer: "Zjistěte, zda se má záměr dále posuzovat",
    rule: "Závěr zjišťovacího řízení a výzva k doplnění oznámení řeší rozdílné fáze přípravy.",
    action: "V textu vyhledejte, zda záměr podléhá dalšímu posuzování. Označte požadavky na další podklady a porovnejte popsanou kapacitu a variantu se současným projektem. Nejasný požadavek si potvrďte s úřadem.",
    docs: "Závěr řízení, popis dnešní podoby záměru a konkrétní odstavec, kterému nerozumíte.",
    offer: "Projdeme s Vámi závěr řízení a navrhneme, jaké odborné přílohy budete pro další přípravu potřebovat.",
    service: "zjisteni", enquiry: "Výklad závěru zjišťovacího řízení", contactLabel: "Probrat závěr řízení", sources: ["eia"]
  };
  if (id === "list-prijem") return {
    ...base, answer: "Podle údajů na obalu si vyžádejte správný bezpečnostní list",
    offer: "Podle etikety a způsobu použití Vám poradíme, jaké údaje si vyžádat. Pokud už list máte, zkontrolujeme, zda odpovídá výrobku.",
    action: "Pošlete dodavateli název výrobku a identifikátor z etikety. Pokud Vám poslal list k jinému výrobku, označte rozdíl. Vyžádejte si správnou verzi nebo vysvětlení, jaké informace má dodat. Nepřebírejte pokyny k podobné směsi.",
    docs: "Označení obalu a způsob použití. Pokud už máte list, uveďte jeho datum a co nesouhlasí."
  };
  if (id === "diisoKurz-ano") return {
    ...base,
    service: "chemie", enquiry: "Práce s diisokyanáty a požadavky na školení",
    contactLabel: "Probrat používané výrobky",
    offer: "Projdeme s Vámi používané výrobky a způsob práce. U školitele si ověřte, zda má potřebnou odbornost a kurz pokrývá Vaše činnosti. Pokud řešíte i expozici, navrhneme rozsah měření."
  };
  if (id === "pristupIspop") return { ...base, contactLabel: "Probrat přístup a zastoupení" };
  if (id === "hlukNejasny") return {
    ...base,
    action: "Poznamenejte si, kdy zvuk začíná a ustává, kde je nejsilnější a zda je slyšet i venku. V domě zkuste porovnat časy s chodem ventilátorů nebo vytápění.",
    contactLabel: "Probrat neznámý zdroj hluku"
  };
  if (id === "kolaudaceHluk") return {
    ...base, answer: "Naplánujte měření na dobu, kdy bude zařízení v požadovaném režimu"
  };
  if (id === "teploBez-rizika") return {
    ...base,
    title: "Ochrana při práci v horku",
    rule: "Pro posouzení zátěže je důležité, jak je práce namáhavá, kde se lidé pohybují a jak dlouho jsou vystaveni teplu.",
    offer: "Navrhneme, na kterých místech a během kterých úkonů ověřit podmínky práce v horku."
  };
  if (id === "rozptylZadani" && path.includes("vyzva")) return {
    ...base,
    answer: "Ověřte rozsah rozptylové studie podle výzvy",
    action: "Označte ve výzvě dotčené zdroje, látky a varianty. Pokud už máte studii, vyznačte změny od jejího zpracování. U nejasných požadavků si s úřadem potvrďte, co máte doplnit.",
    docs: "Příslušná část výzvy bez osobních údajů, situace, parametry výduchů a případná dřívější studie."
  };
  if (id === "hlukPlan" && !path.includes("technika")) return {
    ...base,
    title: "Hluk plánovaného provozu v okolí",
    answer: "Prověřte souběh zdrojů hluku a dopravy v okolí záměru",
    action: "V situaci vyznačte nejbližší obytné domy, polohy zdrojů a trasy dopravy. Rozlište denní a noční provoz, souběh zařízení a časy zásobování. U strojů přiložte dostupné údaje o akustickém výkonu."
  };
  if (id === "kolaudaceNevim" && path.includes("vyzva")) return {
    ...base,
    answer: "Upřesněte, co má měření doložit",
    action: "Vypište z výzvy požadované výsledky a dotčená místa. Pokud z ní není jasné, při jakém provozu měřit, ověřte to před objednáním s úřadem.",
    docs: "Příslušná část výzvy bez osobních údajů, termín, půdorys a plán spouštění zařízení.",
    offer: "Projdeme s Vámi výzvu a navrhneme, která měření lze provést společně a kdy."
  };
  if (id === "zmenaZdroje" && path.includes("kontrolaPovoleni")) return {
    ...base,
    answer: "Porovnejte změnu s podmínkami svého povolení",
    action: "Vyznačte změny proti povolenému stavu u každé technologie a výduchu. Ještě před realizací projednejte potřebnou změnu s příslušným úřadem.",
    docs: "Platné rozhodnutí včetně změn, kapacity před úpravou a po ní, paliva a emise."
  };
  if (id === "priprava" && path.includes("rozptyl")) return {
    ...base,
    answer: "Porovnejte, jak se liší emise a jejich odvádění u jednotlivých variant",
    action: "Do situace zakreslete výduchy a okolní zástavbu. Pro každou variantu uveďte vypouštěné látky, předpokládané emise, výšku výduchů a dobu provozu.",
    offer: "Porovnáme varianty umístění a parametrů výduchů a vysvětlíme, jak se liší jejich vliv na ovzduší v okolí."
  };
  if (id === "subHluk" && path.includes("studie")) return {
    ...base,
    title: "Hluková studie jako subdodávka",
    action: base.action + (path.includes("eia")
      ? " S hlavním zpracovatelem EIA sjednoťte označení variant, kapacity a dopravní údaje."
      : " S hlavním zpracovatelem sjednoťte verzi výkresů i rozsah variant."),
    enquiry: path.includes("eia") ? "Hluková studie – podklad pro EIA" : "Subdodávka hlukové studie"
  };
  if (id === "dopady" && path.includes("vyzvaProjekt")) return {
    ...base,
    answer: "Porovnejte požadavky úřadu se zadáním obou studií",
    rule: "Rozsah doplnění vyčtete z výzvy. Pokud už jedna studie vznikla, zkontrolujte, zda počítá se stejnou verzí projektu jako druhá.",
    action: "Vyznačte, pro které varianty úřad žádá posoudit hluk a pro které rozptyl emisí. U změn dopravy uveďte původní a nový počet jízd.",
    offer: "Porovnáme výzvu s dosavadními podklady a navrhneme, co lze převzít a které výpočty je potřeba doplnit.",
    docs: "Příslušná část výzvy bez osobních údajů, poslední situační výkres a případné starší studie.",
    enquiry: "Doplnění hlukové a rozptylové studie",
    contactLabel: "Probrat doplnění obou studií"
  };
  if (id === "dopady" && path.includes("eia")) return {
    ...base,
    answer: "Sjednoťte zadání studií s podklady pro EIA",
    action: "S hlavním zpracovatelem EIA potvrďte varianty a výhledový rok. Pro každou variantu odlište současný a plánovaný počet jízd a souběh technologií.",
    docs: "Zadání pro EIA, označení variant, výkres areálu a dostupné údaje o zdrojích hluku a emisí.",
    offer: "Obě studie připravíme jako podklady pro EIA. S hlavním zpracovatelem dohodneme podobu příloh a termín předání.",
    enquiry: "Hluková a rozptylová studie pro EIA",
    contactLabel: "Poptat obě studie pro EIA"
  };
  if (id === "subHluk" && path.includes("vyzvaProjekt")) return {
    ...base,
    answer: "Ověřte, pro který provozní stav úřad žádá výpočet",
    action: "Ve výkresu označte dotčené domy a zdroje hluku. U každého zdroje uveďte dobu chodu ve dne a v noci. Pokud už studie existuje, vyznačte změny projektu od jejího zpracování.",
    offer: "Projdeme požadavek úřadu a připravíme hlukovou studii nebo doplnění dosavadního výpočtu.",
    contactLabel: "Upřesnit rozsah hlukové studie"
  };
  if (path.includes("provozovna") && id === "hlukObcan-vlastni") return {
    ...base,
    title: "Hluk z provozovny nebo staveniště",
    answer: "Vyberte dobu, kdy je rušivá činnost u Vás slyšet",
    action: "Poznamenejte si, kdy probíhá například nakládka, řezání nebo rozjezd strojů. Pokud zvuk trvá jen několik minut, uveďte i četnost a čas jednotlivých událostí.",
    docs: "Poloha provozu vůči domu, dotčená místnost, přibližné časy a délka rušení.",
    offer: "Podle popisu provozu s Vámi vybereme místo a dobu měření. Předem probereme, jaký podklad potřebujete k jednání s provozovatelem.",
    contactLabel: "Probrat hluk z provozovny"
  };
  if (path.includes("technika") && id === "hlukFirma") return {
    ...base,
    answer: "Zjistěte, v jakém režimu zařízení při stížnosti běželo",
    action: "Porovnejte časy rušení se spínáním ventilátorů, čerpadla nebo chlazení. Poznamenejte si nastavení výkonu a souběh s dalšími jednotkami.",
    docs: "Umístění jednotek a nejbližších domů, provozní režimy a časy rušení.",
    offer: "Domluvíme s Vámi měření u dotčeného domu v době, kdy zařízení pracuje v popsaném režimu.",
    contactLabel: "Domluvit měření hluku zařízení"
  };
  if (path.includes("vyzvaProjekt") && id === "subRozptyl") return {
    ...base,
    answer: "Zadání studie přizpůsobte požadavku úřadu",
    offer: "Podle výzvy upřesníme, které zdroje a varianty zahrnout do výpočtu. Zpracujeme rozptylovou studii pro doplnění Vašeho projektu."
  };
  if (path.includes("eia") && ["subHluk", "subRozptyl"].includes(id)) return {
    ...base,
    action: base.action + " S hlavním zpracovatelem EIA sjednoťte označení variant, kapacity a dopravní údaje.",
    enquiry: base.title + " – podklad pro EIA"
  };
  if (path.includes("kontrolaPovoleni") && path.includes("mereniDruh")) return {
    ...base,
    rule: "V povolení přiřaďte každému výduchu předepsané látky a provozní režim. U posledního protokolu zkontrolujte, zda zachycuje i změny technologie.",
    offer: "Podle Vašeho povolení upřesníme rozsah měření a navrhneme termín podle chodu zařízení."
  };
  return base;
}

// One conclusion can be reached through different factors or an authority's request.
// Never append the visitor's answers to the contact URL or mutate the shared result.
export function forSituation(path: string[], base: Guidance, results: Record<string, Guidance>): Guidance {
  const id = path.at(-1) ?? "";
  const context: [string, string][] = [];
  let result = specificAdvice(path, id, base);
  if (path.includes("ovzdusi") && path.includes("posouzeni")) {
    context.push(["Výběr látek pro měření", "Ke každé činnosti přiřaďte používaný výrobek nebo materiál. Uveďte, zda se například míchá, stříká nebo zahřívá, jak dlouho práce trvá a jak je místo odvětrané. Pokud názvy látek neznáte, začněte názvem z etikety a dostupným bezpečnostním listem."]);
  }
  if (path.includes("vyzva") && id !== "zadani") {
    result = { ...result, authorityIndex: context.length };
    context.push(["Výzva úřadu", authorityTask(path, id)]);
  }
  if (path.includes("provozovna") && id === "hlukObcan-podnet") {
    result = {
      ...result,
      rule: "Hygienické stanici popište, jak se hluk v bytě mění podle provozu firmy nebo jednotlivých prací na staveništi.",
      action: "Uveďte konkrétní situaci, například: „Při ranní nakládce mezi šestou a sedmou hodinou slyšíme v ložnici kovové rázy z rampy.“ Doplňte adresu provozu, data, dobu trvání a polohu místnosti vůči zdroji.",
      docs: "Místo provozu, činnost, časy rušení a poloha Vašeho bytu.",
      offer: "Podnět adresujte krajské hygienické stanici podle místa rušení. Uveďte, kdy nejspíš zastihne provozovnu nebo stavbu při činnosti, kterou popisujete."
    };
    return result;
  }
  const key = path.find(step => Object.hasOwn(results, step + "-rizika"))
    ?? (path.includes("zaverTeplo") ? "teploProtokol" : undefined);
  const factor = key && results[key + "-rizika"];
  // Someone with results for one factor may still be missing the overall category.
  // Keep the applicable deadlines, not the generic example for a different trade.
  if (factor && path.includes("vysledekPrace") && id.startsWith("kategorieNova-") && !/-(zkusebni|overit)$/.test(id)) {
    result = {
      ...result,
      action: "Porovnejte výsledky s popisem práce. Označte, které úkony a rizikové faktory už hodnocení zahrnuje a které zbývá posoudit. " +
        (id === "kategorieNova-priprava" ? "Před první směnou si naplánujte, co ověříte při běžném provozu."
          : "Zjistěte datum prvního výkonu práce a podle něj zkontrolujte lhůtu pro zařazení nebo podání žádosti."),
    };
  }
  if (factor && (path.includes("vysledekPrace") || path.includes("zaverTeplo") || /-(stavba|overit)$/.test(id))
      && !base.action.includes(factor.action)) {
    context.push([factor.title, factor.action]);
    result = {
      ...result,
      workplaceExample: { index: context.length - 1, factor: key },
      sources: [...new Set([...result.sources, ...factor.sources])],
      docs: base.docs === factor.docs ? base.docs : base.docs + " " + factor.docs,
      ...(base.service && factor.service && {
        service: factor.service,
        contactLabel: "Probrat podklady k měření",
        enquiry: factor.title,
        offer: !/-(zkusebni|overit|stavba)$/.test(id) && (path.includes("vysledekPrace") || path.includes("zaverTeplo"))
          ? "Prověříme, zda výsledky vystihují celou směnu. Pokud některá činnost chybí, navrhneme, jak hodnocení doplnit."
          : base.offer
      })
    };
  }
  return context.length ? { ...result, context } : result;
}
