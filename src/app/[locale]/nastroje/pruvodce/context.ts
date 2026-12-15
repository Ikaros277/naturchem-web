import type { Guidance } from "./results";

// One conclusion can be reached through different factors or an authority's request.
// Never append the visitor's answers to the contact URL or mutate the shared result.
export function forSituation(path: string[], base: Guidance, results: Record<string, Guidance>): Guidance {
  const id = path.at(-1) ?? "";
  const context: [string, string][] = [];
  let result = base;
  if (path.includes("vyzva") && id !== "zadani") {
    context.push(["Výzva úřadu", "Ve výzvě si označte termín, místo a přesný název požadovaného dokladu. Porovnejte je s tím, co už máte. Nejasný rozsah si před objednáním potvrďte s úředníkem, který výzvu vyřizuje."]);
  }
  if (path.includes("provozovna") && id === "hlukObcan-podnet") {
    result = {
      ...base,
      rule: "Hygienické stanici popište, jak se hluk v bytě mění podle provozu firmy nebo jednotlivých prací na staveništi.",
      action: "Uveďte konkrétní situaci, například: „Při ranní nakládce mezi šestou a sedmou hodinou slyšíme v ložnici kovové rázy z rampy.“ Doplňte adresu provozu, data, dobu trvání a polohu místnosti vůči zdroji.",
      docs: "Místo provozu, činnost, časy rušení a poloha Vašeho bytu."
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
      ...base,
      sources: [...new Set([...base.sources, ...factor.sources])],
      docs: base.docs === factor.docs ? base.docs : base.docs + " " + factor.docs,
      ...(base.service && factor.service && {
        service: factor.service,
        contactLabel: "Probrat rozsah měření",
        enquiry: factor.title
      })
    };
  }
  return context.length ? { ...result, context } : result;
}
