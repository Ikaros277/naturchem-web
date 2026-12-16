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
  if (path.includes("vyzva") && id !== "zadani") {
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
  if (factor && (path.includes("vysledekPrace") || path.includes("zaverTeplo") || /-(stavba|overit)$/.test(id))
      && !base.action.includes(factor.action)) {
    context.push([factor.title, factor.action]);
    result = {
      ...result,
      sources: [...new Set([...base.sources, ...factor.sources])],
      docs: base.docs === factor.docs ? base.docs : base.docs + " " + factor.docs,
      ...(base.service && factor.service && {
        service: factor.service,
        contactLabel: "Probrat podklady k měření",
        enquiry: factor.title,
        offer: path.includes("vysledekPrace") || path.includes("zaverTeplo")
          ? "Prověříme, zda výsledky vystihují celou směnu. Pokud některá činnost chybí, navrhneme, jak hodnocení doplnit."
          : base.offer
      })
    };
  }
  return context.length ? { ...result, context } : result;
}
