/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const load = require("./lib/load-typescript.js")();
const folder = path.resolve(__dirname, "../src/app/[locale]/nastroje/pruvodce");
const { airGuidePath } = load(path.join(folder, "questions.ts"));
const { sources, getService, routing, enquiryLink, sourceHref, workplaceExtra } = load(path.join(folder, "results.ts"));
const { readContactUrlPrefill } = load(path.resolve(__dirname, "../src/lib/contact-url-prefill.ts"));
const { intlStep } = load(path.join(folder, "intl-step.ts"));
assert.equal(sourceHref("measurement", true), "https://e-sbirka.gov.cz/sb/2012/201/2027-01-01#par_6");
assert.equal(sourceHref("decree", true), "https://e-sbirka.gov.cz/sb/2012/415/2027-01-01");
assert.equal(sourceHref("parametr", true), "https://e-sbirka.gov.cz/sb/2012/415/2027-01-01#pril_19");
assert.equal(sourceHref("period", false), sources.period.href);
assert.equal(sourceHref("parametrMZP", true), sources.parametrMZP.href);
const { checklists, helpFor, readJourney, questions, readGuidePath, results, relatedQuestion } = load(path.join(folder, "journey.ts"));
const { serviceGroups } = load(path.resolve(__dirname, "../src/lib/service-groups.ts"));
const { isValidContactService } = load(path.resolve(__dirname, "../src/lib/contact-services.ts"));
const { resolveGuide } = load(path.join(folder, "period.ts"));
const { choiceMenu } = load(path.join(folder, "choices.ts"));
const { prepareDraft, sectionsFor } = load(path.join(folder, "brief.ts"));
const { leaveGuide, takeGuideDraft, openGuideInquiry } = load(path.resolve(__dirname, "../src/lib/guide-handoff.ts"));
function verifyBrief(state) {
  const { result, graph, path: steps } = state;
  const groups = sectionsFor(steps, result);
  const id = steps.at(-1);
  const output = JSON.stringify([result, groups]);
  if (steps.includes("stanoviste")) {
    assert.doesNotMatch(output, /řidič|jízd|vozí[kč]|nákladem/i, steps.join("/"));
    assert.match(output, /stanovišt|pevného stroje/, steps.join("/"));
  }
  if (steps.includes("vysledekPrace")) assert.doesNotMatch(output, /slévárně|pájení/i);
  if (steps.includes("kolaudace") && id === "kolaudaceKlima")
    assert.doesNotMatch(output, /Kdy mají zaměstnanci potíže|průvan u vyústek/i);
  if (id === "hlukNejasny") assert.doesNotMatch(output, /protihlukové úpravy|Nové čerpadlo/i);
  if (id === "ippcKontrola") assert.doesNotMatch(output, /Co se v projektu mění|Nová stavba/i);
  if (id === "zamestnanec") assert.ok(!result.service && !result.enquiry);
  if (steps[0] === "prace" && !/-(zkusebni|stavba|overit)$/.test(steps.at(-1))) {
    const references = result.sources.map(key => sources[key].label);
    assert.doesNotMatch(JSON.stringify([result, groups, references]), /stavb|staveniš|stavebn|kolaudac/i, steps.join("/"));
  }
  if (!result.service && !result.enquiry) {
    assert.equal(groups.length, 0);
    return;
  }
  for (const group of groups) assert.ok(group.options.length >= 2 && group.options.length <= 6);
  const options = groups.flatMap(group => group.options);
  assert.equal(new Set(options.map(d => d.label)).size, options.length);
  const labels = steps.map((id, i) => graph[steps[i-1] ?? "start"].options.find(o => o.next === id).label);
  const draft = prepareDraft(result, labels, options, state.year2027 && !state.annualResult, undefined, steps.at(-1));
  if (id === "kolaudaceMereni") assert.doesNotMatch(draft.message, /běžící výrobu/);
  if (id.startsWith("vysvetleni")) assert.match(draft.message, /vysvět/i);
  if (state.year2027 && !state.annualResult) assert.doesNotMatch(draft.message, /Řešíme provoz v roce/);
  assert.ok(draft.message.length < 4000 && !draft.message.includes("undefined"));
  assert.ok(draft.services.every(isValidContactService));
  assert.equal(new Set(draft.services).size, draft.services.length);
  const target = new URL(enquiryLink(result, draft.services[0]), "https://www.naturchem.cz");
  assert.equal(draft.services[0], target.searchParams.get("service"));
  leaveGuide(draft);
  const received = takeGuideDraft(target.search);
  assert.deepEqual(received?.initialServices, draft.services, steps.join("/"));
  assert.equal(received?.initialMessage, draft.message);
  for (const detail of options) {
    assert.ok(detail.advice && detail.topic && draft.message.includes(detail.label));
    if (detail.service) assert.ok(draft.services.includes(routing[detail.service][1]));
  }
  return draft;
}
for (const [, value] of Object.values(routing)) assert.notEqual(value, "Jiný požadavek");
const example = route => verifyBrief(resolveGuide(route, "2026-12-16"));
assert.match(example("prace/vibrace/ruce/ruce-protokol").message, /Máme protokol/);
assert.doesNotMatch(example("prace/vibrace/ruce/ruce-protokol").message, /starší protokol/);
assert.match(example("prace/vibrace/ruce/ruce-nova").message, /Zavádíme novou práci/);
assert.doesNotMatch(example("emise/mereni/mereni-protokol").message, /starší protokol/);
assert.match(example("2027/emise/zdrojRok/bezPovoleni").message, /2027/);
const hallDraft = example("stavba/kolaudace/kolaudaceMereni");
const hallQuery = "?from=pruvodce&service=" + encodeURIComponent("Kolaudační měření");
leaveGuide(hallDraft);
assert.equal(takeGuideDraft(""), undefined);
const prefill = takeGuideDraft(hallQuery);
assert.deepEqual(prefill.initialServices, hallDraft.services);
assert.equal(prefill.initialMessage, hallDraft.message);
assert.equal(takeGuideDraft(hallQuery), undefined);
leaveGuide(hallDraft);
assert.equal(takeGuideDraft("?from=pruvodce&service=ISPOP"), undefined);
// Both paths pass only the existing guide summary, never an edited form.
for (const allowed of [true, false]) {
  const storage = new Map();
  const destinations = [];
  global.window = {
    location: { assign: href => destinations.push(href) },
    get sessionStorage() {
      if (!allowed) throw Error("Storage blocked");
      return {
        setItem: (key, value) => storage.set(key, value),
        getItem: key => storage.get(key),
        removeItem: key => storage.delete(key)
      };
    }
  };
  const target = "/kontakt/" + hallQuery + "#poptavkovy-formular";
  let intercepted = false;
  openGuideInquiry({ preventDefault() { intercepted = true; } }, target, hallDraft);
  assert.equal(intercepted, allowed);
  assert.deepEqual(destinations, allowed ? [target] : []);
  assert.equal(storage.size, allowed ? 1 : 0);
  const received = takeGuideDraft(hallQuery);
  assert.deepEqual(received.initialServices, hallDraft.services);
  assert.equal(received.initialMessage, hallDraft.message);
  assert.equal(storage.size, 0);
  assert.equal(takeGuideDraft(hallQuery), undefined);
  delete global.window;
}
function visibleOptions(key, options) {
  const menu = choiceMenu(key, options);
  assert.ok(menu.length >= 2 && menu.length <= 6, key + ": " + menu.length);
  assert.equal(new Set(menu.map(o => o.next)).size, menu.length);
  for (const {followUp} of menu) {
    if (!followUp) continue;
    assert.ok(followUp.title && followUp.items.length >= 2 && followUp.items.length <= 6, key);
  }
  const shown = menu.flatMap(o => o.followUp?.items ?? [o]);
  assert.deepEqual(shown.map(o => o.next).sort(), options.map(o => o.next).sort(), key);
  if (options.some(o => o.next === key + "-zkusebni" || o.next === key + "-stavba")) {
    assert.doesNotMatch(questions[key].title, /stavb|zkušebn/i, key);
    const special = menu.at(-1);
    assert.match(special.label, /zkušební provoz stavby/i);
    assert.match(special.followUp.returnLabel, /běžný provoz/);
    assert.ok(special.followUp.items.some(o => o.next === key + "-overit"));
    for (const card of menu.slice(0,-1)) assert.doesNotMatch(card.label, /stavb|zkušebn/i, key);
  }
  return shown;
}
const workStart = "prace/kategorie/kategorieVic/kategorieNova";
for (const date of ["2026-12-19", "2027-01-01", "2027-12-31"]) {
  const view = path => resolveGuide(path, date);
  const question = view(workStart).question;
  assert.match(question.title, /Začali už zaměstnanci/);
  const options = choiceMenu("kategorieNova", question.options);
  assert.deepEqual(options.slice(0, 3).map(o => o.next), ["kategorieNova-priprava","kategorieNova-bezi","kategorieNova-bezny"]);
  for (const option of options.slice(0, 3)) {
    const state = view(workStart + "/" + option.next);
    assert.equal(state.result.service, "prace");
    const fields = sectionsFor(state.path, state.result);
    assert.ok(fields[0].options.some(o => o.service === "teplo"));
    assert.doesNotMatch(JSON.stringify([state.result, fields, verifyBrief(state)]), /stavb|staveniš|kolaudac|výkres|půdorys/i);
    assert.match(state.result.duties.flat().join(" "), /30 kalendářních/);
  }
  assert.match(view(workStart + "/kategorieNova-priprava").result.action, /pájení/);
  assert.match(view(workStart + "/kategorieNova-bezi").result.action, /slévárně/);
  assert.match(view(workStart + "/kategorieNova-zkusebni").result.rule, /jeden rok/);
  assert.match(view(workStart + "/kategorieNova-overit").result.answer, /ověřte/);
  for (const path of ["uvnitr/teploBez","uvnitr/teploTeplomer","venku/teploVenku"]) {
    const prefix = "prace/teplo/horko/" + path;
    assert.ok(!view(prefix).question.options.some(o => o.next === "vysledekPrace" || o.next.endsWith("-protokol")));
    assert.ok(view(prefix + "/vysledekPrace/prvni/prvni-bezny").invalid);
  }
  assert.doesNotMatch(view("projekt/hlukProjekt/subHluk").result.title, /subdodáv/);
  assert.match(view("projekt/studie/subHluk").result.title, /subdodáv/);
  assert.match(view("vyzva/vyzvaProjekt/rozptyl/rozptylZadani").result.action, /výzvě/);
  assert.match(view("vyzva/kolaudace/kolaudaceNevim").result.action, /výzvy/);
  assert.match(view("emise/povoleni/zmenaZdroje").result.action, /Pokud máte povolení/);
  assert.match(view("emise/povoleni/kontrolaPovoleni/zmenaZdroje").result.answer, /svého povolení/);
  const transfer = view("soubeh/prevzeti");
  for (const choice of [undefined, ...sectionsFor(transfer.path,transfer.result)[0].options]) {
    const draft = prepareDraft(transfer.result, [], choice ? [choice] : [], transfer.year2027);
    assert.equal(draft.services[0], choice ? routing[choice.service][1] : "Jiný požadavek");
    leaveGuide(draft);
    const url = new URL(enquiryLink(transfer.result, draft.services[0]), "https://www.naturchem.cz");
    assert.deepEqual(takeGuideDraft(url.search)?.initialServices, draft.services);
  }
}
assert.deepEqual(choiceMenu("start", questions.start.options).slice(0, 3).map(o => o.next), ["prace", "stavba", "emise"]);
for (const date of ["2026-12-16", "2027-01-01"]) {
  const read = hash => resolveGuide(hash, date).result;
  assert.match(read("emise/mereni/mereni-porucha").rule, /inspekce/);
  assert.match(read("emise/mereni/mereni-posun").duties[0][1], /doplněné/);
  assert.match(read("emise/mereni/mereni-vysledky").action, /řádek protokolu/);
  assert.match(read("emise/povoleni/kontrolaPovoleni/mereni/mereniDruh/kotel").offer, /Vašeho povolení/);
  assert.doesNotMatch(read("emise/mereni/mereniDruh/kotel").offer, /Vašeho povolení/);
  assert.match(read("vyzva/vyzvaProjekt/rozptyl/subRozptyl").offer, /výzvy/);
  assert.match(read("projekt/eia/studie/subHluk").action, /zpracovatelem EIA/);
  assert.doesNotMatch(read("projekt/hlukProjekt/subHluk").action, /zpracovatelem EIA/);
  assert.match(read("hluk/provozovna/hlukObcan/hlukObcan-vlastni").action, /nakládka/);
  assert.equal(read("projekt/dopady").service, "dopady");
  assert.match(read("soubeh/studie/dopady").answer, /společně/);
  assert.match(read("vyzva/vyzvaProjekt/dopady").offer, /výzvu/);
  assert.match(read("projekt/eia/studie/dopady").contactLabel, /EIA/);
  assert.match(read("prace/hlukPrace/hlukPrace-protokol").contactLabel, /protokol/);
  assert.match(read("prace/hlukPrace/hlukPrace-zmena").offer, /změnilo/);
  assert.ok(!resolveGuide("prace/teplo/horko/uvnitr/teploBez", date).question.options.some(o => o.next.endsWith("-protokol")));
}
const annualPath = "emise/hlaseni/rocni/";
assert.deepEqual(resolveGuide("#rocni", "2026-12-14").path, ["rocni"]);
assert.equal(resolveGuide("#2027/rocni", "2026-12-14").question.title, questions.rocni.title);
assert.equal(resolveGuide("rocni/podani/obe/obe-nizky", "2027-01-01").result, results["obe-nizky"]);
for (const date of ["2026-12-14", "2026-12-31", "2027-01-01", "2027-03-31"]) {
  const advice = route => resolveGuide(annualPath + route, date).result;
  assert.match(advice("podani/spe26").answer, /31\. března 2027/);
  assert.match(advice("podani/poplatek/poplatek-nizky").answer, /nemusíte/);
  assert.match(advice("podani/poplatek/poplatek-vysoky").answer, /^Podejte/);
  assert.match(advice("podani/poplatek/poplatek-vysoky").rule, /přesně 50 000/);
  assert.match(advice("podani/obe/obe-neznamy").answer, /ověřte/);
  assert.match(advice("podani/obe/obe-nizky").answer, /Podejte evidenci/);
  assert.equal(advice("podani/obe/obe-vysoky").duties.length, 2);
  assert.match(advice("podani/poplatek/oprava").answer, /chyba/);
  assert.equal(advice("vojensky").service, undefined);
  assert.equal(advice("chov").service, undefined);
  assert.equal(advice("mimoSeznam").service, undefined);
  assert.equal(resolveGuide("emise/hlaseni/rocni/podani/obe/vysoky", date).invalid, true);
}
for (const date of ["2027-04-01", "2027-02-29", "2026-12-32", "2028-01-01", ""]) {
  const stale = resolveGuide(annualPath + "podani/spe26", date);
  assert.equal(stale.preparationOnly, true);
  assert.doesNotMatch(JSON.stringify(stale.result), /března|F_OVZ_SPE/);
}
const categoryPath = "prace/vibrace/ruce/ruce-nova";
assert.equal(resolveGuide(categoryPath, "2026-12-31").preparationOnly, false);
for (const state of [resolveGuide(categoryPath, "2027-01-01"), resolveGuide("#2027/" + categoryPath, "2026-12-14")]) {
  assert.equal(state.preparationOnly, false);
  assert.equal(state.result.service, "vibrace");
  assert.match(JSON.stringify(state.result.duties), /30 kalendářních/);
}
const lighting = "stavba/kolaudace/kolaudaceSvetlo";
for (const [prefix, date] of [["", "2026-12-15"], ["2027/", "2026-12-15"], ["", "2027-01-01"], ["", "2027-12-31"]]) {
  const view = resolveGuide("#" + prefix + lighting, date);
  assert.equal(view.preparationOnly, false);
  assert.equal(view.result.service, "svetlo");
  assert.match(JSON.stringify(view.result.duties), /1,2násobku/);
  assert.match(JSON.stringify(view.result.duties), /závěrečné kontrolní prohlídce/);
  assert.ok(view.result.sources.includes("lightingCheck"));
  assert.equal(view.result.sources.includes("building2027"), view.year2027);
}
assert.equal(resolveGuide("prace/vibrace/ruce", "2027-01-01").question.title, questions.ruce.title);
assert.equal(resolveGuide("2027/emise/zdrojRok/bezPovoleni", "2026-12-15").result.airGuide, false);
assert.equal(resolveGuide("emise/zdrojRok", "2026-12-15").invalid, true);
assert.equal(resolveGuide("2027/" + lighting, "2028-01-01").preparationOnly, true);
assert.equal(resolveGuide("2027/" + lighting + "/navic", "2026-12-15").result, undefined);
for (const exception of ["vojensky", "chov", "mimoSeznam"]) {
  const view = resolveGuide("rocni/" + exception, "2027-04-01");
  assert.ok(!view.result.service && !view.result.enquiry);
}
assert.equal(resolveGuide("emise/hlaseni/evidence/chov", "2027-04-01").preparationOnly, false);

// Walk only choices actually shown, including all intermediate questions.
function walk(hash, date, path = []) {
  const state = resolveGuide(hash, date);
  assert.ok(!state.invalid && !state.preparationOnly && !state.airAvailable, hash);
  assert.deepEqual(state.path, path);
  if (state.result) {
    verifyBrief(state);
    if (/-(zkusebni|stavba|overit)$/.test(path.at(-1))) {
      assert.doesNotMatch(JSON.stringify(state.result), /30 kalendářních|do 10 dnů/, hash);
    }
    if (path.at(-1) === "bezPovoleni") {
      assert.doesNotMatch(JSON.stringify(state.result), /v povolení|podle (Vašeho )?povolení|platné rozhodnutí/i, hash);
    }
    assert.ok(!state.result.airGuide && state.result.answer && state.result.action && state.result.docs, hash);
    for (const ref of state.result.sources) assert.ok(sources[ref]?.href, ref);
    return 1;
  }
  assert.ok(state.question?.options.length > 1, hash);
  let total = 0;
  for (const { next } of visibleOptions(path.at(-1) ?? "start", state.question.options)) {
    assert.ok(!path.includes(next) && next !== "zdroj", hash);
    total += walk(hash + (hash === "#" ? "" : "/") + next, date, [...path, next]);
  }
  return total;
}
// Also follow the actual, context-filtered options in the current year.
// The static visit below still covers legacy fragments that are no longer suggested.
function walkCurrent(hash = "", seen = new Set()) {
  const state = resolveGuide(hash, "2026-12-19");
  assert.ok(!state.invalid && !state.preparationOnly, hash);
  const { path, result, question } = state;
  const id = path.at(-1) ?? "start";
  seen.add(id);
  if (result) {
    verifyBrief(state);
    return 1;
  }
  const options = visibleOptions(id, question.options);
  if (id === "technika" && path.includes("hlukProvoz")) assert.ok(!options.some(o => o.next === "hlukObcan"));
  if (id === "byt") assert.ok(!options.some(o => o.next === "technika"));
  if (id === "provozovna" && path.includes("byt"))
    assert.deepEqual(options.map(o => o.next).sort(), ["hlukObcan", "hoste"]);
  if (id === "prace" && path.includes("vyzvaPrace")) assert.ok(!options.some(o => o.next === "zamestnanec"));
  return options.reduce((total, o) => o.next === "zdroj" ? total : total + walkCurrent([...path,o.next].join("/"), seen), 0);
}
const seen = new Set();
const current = walkCurrent("", seen);
assert.deepEqual(seen, new Set([...Object.keys(questions), ...Object.keys(results)]));
console.log("Aktuálně zobrazené cesty k výsledku: " + current);
const preview = walk("#2027", "2026-12-15");
assert.equal(walk("#", "2027-01-01"), preview);
const afterFiling = walk("#", "2027-04-01");
assert.ok(afterFiling < preview && afterFiling > 0);
assert.equal(walk("#", "2027-12-31"), afterFiling);
console.log("2027: " + preview + " cest v lednu, " + afterFiling + " od dubna, bez obecné přípravy.");
assert.equal(resolveGuide("2027/hluk/byt/hlasy", "2026-12-14").result.service, undefined);
assert.equal(resolveGuide("2027/2027", "2026-12-14").invalid, true);
assert.equal(resolveGuide("2027", "2026-12-14").question.title, questions.start.title);
assert.equal(resolveGuide("vyzva/vyzvaOvzdusi/rocni/podani/obe/obe-vysoky", "2027-02-01").annualResult, true);
// Check the advice actually displayed, independently of catalogue coverage.
const cases = [
  ["prace/zamestnanec", undefined, /místo/],
  ["prace/vysvetleniPrace", "prace", /broušení/],
  ["pomoc/cteniProtokolu/vysvetleniHluk", "hluk", /ventilátoru/],
  ["pomoc/cteniProtokolu/mereni-vysledky", "emise", /řádek protokolu/],
  ["prace/vibrace/stanoviste/stanoviste-kontrola", "vibrace", /cyklu/],
  ["prace/vibrace/stanoviste/vysledekPrace/kategorieNova/kategorieNova-bezi", "vibrace", /stanoviště/],
  ["hluk/hlukProvoz/hlukOpatreni", "hluk", /původní měření/],
  ["hluk/hlukProvoz/technika/hlukFirma", "hluk", /spínáním/],
  ["projekt/eia/zaver/zadani", "zjisteni", /dalšímu posuzování/],
  ["chemie/diisoKurz/diisoKurz-ano", "chemie", /školení/],
  ["prace/teplo/klima", "klima", /větrá/],
  ["stavba/kolaudace/kolaudaceMereni", "kolaudace", /výjezd/],
  ["stavba/hala", "hala", /expozici/],
  ["stavba/kolaudace/kolaudaceVzduch", "prace", /výroba/],
  ["stavba/kolaudace/kolaudacePrace", "hluk", /stroje/],
  ["stavba/kolaudace/kolaudaceKlima", "klima", /větrání/],
  ["stavba/kolaudace/svetloVenku", "svetlo", /za tmy/],
  ["prace/teplo/ochrana", "teplo", /odpočinek/],
  ["prace/ovzdusi/iso/iso-rizika", "iso", /bezpečnostních listech/],
  ["prace/vibrace/ruce/ruce-stavba", "vibrace", /nářadím/],
  ["prace/vibrace/telo/vysledekPrace/kategorieDva/kategorieDva-bezny", "vibrace", /nákladem/],
  ["prace/kategorie/rizikovaDva", "prace", /evidenci rizikových prací/],
  ["hluk/akustika", "akustika", /odpružení/],
  ["hluk/technika/hlukPlan", "studie", /akustického výkonu/],
  ["hluk/technika/hlukObcan/hlukObcan-podnet", undefined, /jednotky/],
  ["hluk/provozovna/hlukObcan/hlukObcan-podnet", undefined, /nakládce/],
  ["hluk/byt/hlasy", undefined, /správce domu/],
  ["hluk/byt/hlukObcan/hlukObcan-podnet", undefined, /jednotky/],
  ["hluk/byt/technika/hlukObcan/hlukObcan-podnet", undefined, /jednotky/],
  ["hluk/byt/provozovna/hlukObcan/hlukObcan-podnet", undefined, /nakládce/],
  ["hluk/byt/konstrukce", undefined, /správcem/],
  ["emise/povoleni/bezPovoleni", "povoleni", /krajský úřad/],
  ["emise/povoleni/rad/rad-prvni", "rad", /poruchy/],
  ["emise/povoleni/posudek", "posudek", /projektovaný stav/],
  ["emise/povoleni/ippc/ippcKontrola", "ippc", /protokoly/],
  ["emise/mereni/mereniDruh/lakovna", "emise", /ředidla/],
  ["emise/hlaseni/pristupIspop", "ispop", /zmocnění/],
  ["emise/hlaseni/ghg/ghg-vyrobek", "ghg", /výrobky/],
  ["emise/hlaseni/overeniEts", undefined, /ověřovatelem/],
  ["projekt/studie/subRozptyl", "rozptyl", /počet jízd/],
  ["projekt/svetloNavrh", "svetloNavrh", /zastínění/],
  ["projekt/studie/svetloNavrh", "svetloNavrh", /okna/],
  ["prace/svetloNavrh", "svetloNavrh", /regály/],
  ["projekt/priprava", "model", /zásobování/],
  ["projekt/studie/dopady", "dopady", /jízd/],
  ["projekt/studie/priloha", "priloha", /hlavního zpracovatele/],
  ["projekt/eia/oznameni", "eia", /kapacity/],
  ["projekt/eia/zjisteni", "zjisteni", /výzvy/],
  ["projekt/eia/zaver/eiaNe", undefined, /právní moc/],
  ["chemie/list/list-novy", "list", /klasifikaci/],
  ["chemie/list/list-prijem", "list", /dodavateli/],
  ["chemie/list/list-etiketa", "chemie", /symboly/],
  ["chemie/skoleni", "skoleni", /obsluhy/]
];
assert.deepEqual(new Set(cases.map(row => row[1]).filter(Boolean)), new Set(Object.keys(routing)));
for (const date of ["2026-12-15", "2027-01-01", "2027-04-01", "2027-12-31"]) {
  for (const [hash, expected, pattern] of cases) {
    const { result, preparationOnly } = resolveGuide(hash, date);
    assert.ok(result && !preparationOnly, hash);
    assert.equal(result.service, expected, hash);
    assert.match([result.action, ...(result.context || []).flat()].join(" "), pattern, hash);
    if (!expected) assert.ok(!result.enquiry, hash);
    else {
      const url = new URL(enquiryLink(result), "https://www.naturchem.cz");
      assert.equal(url.searchParams.get("service"), routing[expected][1], hash);
      assert.ok(isValidContactService(url.searchParams.get("service")), hash);
    }
  }
  const ramp = resolveGuide("prace/svetloVenku", date);
  assert.deepEqual(ramp.result.sources, ["lighting"]);
  assert.doesNotMatch(ramp.result.duties?.flat().join(" ") || "", /kolaudaci/);
  const approval = resolveGuide("stavba/kolaudace/svetloVenku", date);
  assert.deepEqual(approval.result.sources, ["lighting", approval.year2027 ? "building2027" : "building"]);
  assert.match(approval.result.duties.flat().join(" "), /kolaudaci/);
}
const permitPath = "emise/povoleni/kontrolaPovoleni/zdrojRok";
for (const [option, service, pattern] of [
  ["limitVyduchu", "emise", /výduch/],
  ["terminZdroje", "emise", /termín/],
  ["parametrZdroje", "povoleni", /odlučovač/]
]) {
  const hash = permitPath + "/" + option;
  const actual = resolveGuide(hash, "2027-01-01").result;
  assert.equal(actual.service, service);
  assert.match(actual.action + actual.offer, pattern);
  assert.deepEqual(actual, resolveGuide("2027/" + hash, "2026-12-16").result);
  assert.ok(!actual.airGuide);
  assert.ok(resolveGuide(hash, "2026-12-16").invalid);
  const outsideReview = resolveGuide(hash, "2028-01-01");
  assert.ok(outsideReview.invalid && !outsideReview.result);
}
const permitOptions = resolveGuide(permitPath, "2027-01-01").question.options;
assert.ok(permitOptions.some(option => option.next === "provozniPodminky"));
for (const key of ["bezPovoleni", "novyZdroj"]) {
  assert.ok(!permitOptions.some(option => option.next === key));
  assert.equal(resolveGuide(permitPath + "/" + key, "2027-01-01").invalid, true);
}
console.log("Obsah: " + cases.length + " modelových situací ve čtyřech termínech.");

const visits = new Set();
const paired = new Map();
for (const topic of ["ruce", "telo", "stanoviste", "hlukPrace"]) {
  const starts = topic === "hlukPrace" ? ["prace", "hluk"] : ["prace/vibrace"];
  for (const prefix of starts) for (const reason of ["nova", "kontrola", "rizika"]) {
    paired.set(prefix + "/" + topic + "/" + topic + "-" + reason, topic === "hlukPrace" ? "vibrace" : "hluk");
  }
}
function verifyWorkplacePair(steps) {
  const route = steps.join("/");
  const extra = paired.get(route);
  for (const date of ["2026-12-27", "2027-01-01"]) {
    const { result, year2027 } = resolveGuide(route, date);
    assert.equal(workplaceExtra(steps, result), extra, route);
    if (!extra) continue;
    const services = [routing[result.service][1], routing[extra][1]];
    const basic = prepareDraft(result, [], [], year2027, undefined, steps.at(-1));
    assert.deepEqual(basic.services, services.slice(0, 1));
    const both = prepareDraft(result, ["Popis činnosti"], [], year2027, undefined, steps.at(-1), extra);
    assert.deepEqual(both.services, services);
    assert.match(both.message, /hluku i vibrací/);
    const query = new URL(enquiryLink(result, basic.services[0], extra), "https://www.naturchem.cz").search;
    assert.deepEqual([...new URLSearchParams(query).keys()], ["service", "services", "from"]);
    assert.deepEqual(readContactUrlPrefill(query).initialServices, services);
    leaveGuide(both);
    assert.equal(takeGuideDraft(query).initialMessage, both.message);
    assert.equal(takeGuideDraft(query), undefined);
    for (const locale of ["en", "de"]) {
      const state = intlStep(locale, route, date);
      const read = url => readContactUrlPrefill(new URL(url, "https://www.naturchem.cz").search);
      assert.deepEqual(read(state.contactPath).initialServices, basic.services);
      assert.deepEqual(read(state.combinedPath).initialServices, services);
      assert.equal(read(state.combinedPath).initialMessage, "");
      assert.equal(intlStep(locale, route, "2028-01-01").combinedPath, undefined);
    }
  }
  paired.delete(route);
}
const services = new Set();
let count = 0;
let links = 0;
function visit(key, steps) {
  assert.ok(!steps.slice(0, -1).includes(key), "Cycle: " + steps);
  visits.add(key);
  if (key === "zdroj") {
    links++;
    assert.equal(airGuidePath, "/nastroje/pruvodce-stacionarnim-zdrojem/");
    return;
  }
  assert.deepEqual(readGuidePath("#" + steps.join("/")), steps);
  assert.deepEqual(readJourney("#" + steps.join("/")), { path: steps, invalid: false, origin: undefined });
  assert.equal(readJourney("#" + steps.join("/") + "/unknown").invalid, true);
  if (key !== "start" && questions[key]) assert.ok(helpFor(steps).length > 20);
  if (questions[key]) {
    const { options } = questions[key];
    visibleOptions(key, options);
    assert.ok(options.length > 1, key);
    assert.equal(options.length, new Set(options.map(o => o.next)).size);
    for (const option of options) visit(option.next, [...steps, option.next]);
    return;
  }
  for (const date of ["2027-01-01", "2027-04-01"]) {
    const view = resolveGuide(steps.join("/"), date);
    assert.ok(view.result && !view.invalid, steps.join("/"));
    const expired = view.annualResult && date === "2027-04-01";
    assert.equal(view.preparationOnly, expired, key);
    if (expired) assert.equal(view.result.duties, undefined);
    if (expired) continue;
    const topic = steps.find(step => Object.hasOwn(results, step + "-rizika"));
    if (topic) {
      const factor = results[topic + "-rizika"];
      const advice = [view.result.action, ...(view.result.context || []).flat()];
      assert.ok(advice.includes(factor.action), steps.join("/"));
      if (view.result.service) assert.equal(view.result.service, factor.service, steps.join("/"));
    }
    if (steps.includes("vyzva") && key !== "zadani")
      assert.ok(view.result.context?.some(([heading]) => heading === "Výzva úřadu"), steps.join("/"));
  }
  const answer = results[key];
  verifyWorkplacePair(steps);
  verifyBrief(resolveGuide(steps.join("/"), "2026-12-16"));
  assert.ok(answer, steps.join("/"));
  for (const field of ["title", "answer", "rule", "action", "docs", "offer"]) assert.ok(answer[field].trim(), key);
  assert.notEqual(answer.answer, answer.title, key);
  const related = relatedQuestion(key);
  if (related) {
    const target = readGuidePath(related[1]);
    assert.equal(target.join("/"),related[1],key);
    assert.ok(questions[target.at(-1)], key);
  }
  for (const [label, text] of answer.duties ?? []) {
    assert.ok(label.trim() && text.trim() && answer.sources.length > 0, key);
  }
  for (const ref of answer.sources) assert.equal(new URL(sources[ref].href).protocol, "https:");
  count++;

  if (answer.service) {
    const service = getService(answer.service);
    assert.ok(service?.title && service.text, key);
    services.add(service.href);
  }
  if (answer.service || answer.enquiry) {
    const link = new URL(enquiryLink(answer), "https://www.naturchem.cz");
    assert.equal(link.pathname, "/kontakt/");
    assert.equal(link.hash, "#poptavkovy-formular");
    assert.deepEqual([...link.searchParams.keys()], ["service", "from"]);
    const selected = link.searchParams.get("service");
    assert.ok(isValidContactService(selected), key);
    assert.equal(selected, answer.service ? routing[answer.service][1] : "Jiný požadavek", key);
    assert.equal(link.searchParams.get("from"), "pruvodce");
    assert.equal(link.searchParams.has("message"), false);
  } else {
    assert.ok(answer.offer, key);
  }
}
visit("start", []);
assert.equal(paired.size, 0);
assert.deepEqual([...Object.keys(questions), ...Object.keys(results)].filter(key => !visits.has(key)), []);
assert.deepEqual(services, new Set(serviceGroups.flatMap(group => group.items.map(item => item.href))));
assert.match(results["mereni-plan"].answer, /5 pracovních/);
assert.match(results["mereni-protokol"].rule, /60 dnů/);
assert.match(results["mereni-posun"].rule, /předvídatelné/);
assert.match(results["ruce-nova"].duties[0][1], /30 kalendářních/);
assert.match(results["ruce-zmena"].duties[1][1], /bezodkladně/);
assert.match(results["teploBez-stavba"].answer, /nezařazuje/);
assert.doesNotMatch(results["kategorieTri-zkusebni"].rule,/30 kalendářních/);
assert.ok(!results["hlukObcan-podnet"].service && !results["hlukObcan-podnet"].enquiry);
assert.equal(results["hlukObcan-vlastni"].service,"hluk");
assert.equal(results["diisoKurz-ne"].service,undefined);
assert.match(results["diisoKurz-ano"].duties[0][1], /pět let/);
assert.deepEqual(readGuidePath("#prace/kategorie/horko/uvnitr/teploBez/hluk"), ["prace", "kategorie", "horko", "uvnitr", "teploBez"]);
assert.deepEqual(readGuidePath("#prace/hlasy"), ["prace"]);
assert.deepEqual(readGuidePath("#constructor/toString"), []);
assert.deepEqual(readGuidePath("#emise/zdroj"), ["emise"]);
for (const key of ["hlasy", "hoste", "konstrukce", "kategorieJine", "eiaNe", "chov", "vojensky", "mimoSeznam"]) {
  assert.ok(!results[key].service && !results[key].enquiry, key);
}
assert.doesNotMatch(results.bezPovoleni.action + results.bezPovoleni.docs, /v povolení|podle povolení/i);
assert.doesNotMatch(decodeURIComponent(enquiryLink(results.bezPovoleni)), /bez (doloženého )?povolení/);
assert.match(results.ets.offer, /nezajišťujeme/);
for (const [hash, key] of [
  ["hluk/byt/hlasy", "hlasy"],
  ["prace/kategorie/kategorieVic/kategorieSoubeh", "kategorieSoubeh"],
  ["prace/kategorie/kategorieVic/kategorieNova", "kategorieNova"],
  ["prace/kategorie/kategorieVic/kategorieZmena", "kategorieZmena"],
  ["prace/kategorie/horko/uvnitr/teploTeplomer", "teploTeplomer"],
  ["emise/povoleni/bezPovoleni", "bezPovoleni"],
  ["projekt/eia/zamer/novyEia/eiaJedna", "eiaJedna"],
  ["projekt/eia/zamer/novyEia/eiaDva", "eiaDva"],
  ["prace/teplo/horko/venku/teploVenku", "teploVenku"],
  ["prace/kategorie/horko/uvnitr/zaverTeplo/kategorieTri", "kategorieTri"],
  ["emise/hlaseni/evidence/chov", "chov"],
  ["projekt/eia/zaver/eiaAno", "eiaAno"],
  ["projekt/studie/subRozptyl", "subRozptyl"]
]) assert.equal(readGuidePath(hash).at(-1), key);
assert.equal(readJourney("#page-content").invalid, false);
assert.doesNotMatch(JSON.stringify(results.hlukDoklad), /stížnost/i);
assert.match(results.hlukFirma.action, /stížnost/i);
for (const route of [
  "emise/povoleni/kontrolaPovoleni/rozsahPovoleni", "hluk/provozovna/hlukDoklad",
  "vyzva/vyzvaHluk/hlukDoklad", "prace/kategorie/kategorieVic/prvni/prvni-bezny",
  "prace/kategorie/horko/uvnitr/zaverTeplo/teploProtokol-kontrola"
]) {
  const state = readJourney(route);
  assert.ok(!state.invalid && results[state.path.at(-1)], route);
}
for (const [origin, items] of Object.entries(checklists)) {
  assert.equal(readJourney("soubeh/" + origin).invalid, false);
  assert.ok(results[origin]);
  for (const [, target] of items) {
    const state = readJourney("#" + target + "~" + origin);
    assert.deepEqual(state, { path: target.split("/"), invalid: false, origin });
    assert.ok(questions[state.path.at(-1)]);
  }
}
for (const hash of ["#unknown", "#emise~__proto__", "#prace~", "#prace~otevreni~", "#soubeh~otevreni",
  "#hluk/byt/hlasy/more", "#vyzva/prace", "#~prevzeti"]) assert.equal(readJourney(hash).invalid, true, hash);
for (const route of ["vyzva/vyzvaPrace/protokolPrace", "pomoc/zadani", "prace/vibrace/ruce/ruce-kontrola",
  "vyzva/vyzvaOvzdusi", "soubeh/prevzeti", "pomoc/vyzva/vyzvaHluk", "projekt/studie/subRozptyl~otevreni"])
  assert.equal(readJourney(route).invalid, false, route);
for (const dir of [".", "../pruvodce-stacionarnim-zdrojem", "../pruvodce-plynovou-kotelnou"]) {
  const page = fs.readFileSync(path.resolve(folder, dir, "page.tsx"), "utf8");
  assert.doesNotMatch(page, /NODE_ENV|náhled|k odborné revizi/i);
  assert.match(page, /locale !== "cs".*notFound\(\)/);
  if (dir === ".") {
    assert.match(page, /path: "\/nastroje\/pruvodce"/);
    assert.match(page, /locale === "en" \|\| locale === "de".*DutyGuideIntl/);
    assert.doesNotMatch(page, /availableLocales: \["cs"\]/);
    assert.match(page, /pageMetadata\(\{\s*locale,/);
    assert.doesNotMatch(page, /index: false/);
  } else assert.match(page, /index: false/);
}
const hero = fs.readFileSync(path.resolve(__dirname, "../src/components/HomeHeroSection.tsx"), "utf8");
assert.match(hero, /locale === "cs" \? \(\s*<a[^>]*href=\{dutyGuidePath\}/);
assert.equal(load(path.resolve(__dirname, "../src/lib/duty-guide-path.ts")).dutyGuidePath, "/nastroje/pruvodce/");
console.log("Navigace: " + Object.keys(questions).length + " otázek, " + count + " cest k " + Object.keys(results).length + " výsledkům, " + services.size + " služeb, " + links + " cest do průvodce zdrojem.");
require("./verify_guide_screens.js");
