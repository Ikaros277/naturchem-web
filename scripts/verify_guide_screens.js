/* eslint-disable @typescript-eslint/no-require-imports */
// Render the same Czech interface the visitor gets, not just the raw result object.
// Deliberately omit the browser, analytics, illustrations and remote requests.
const assert = require("node:assert/strict");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const folder = path.resolve(__dirname, "../src/app/[locale]/nastroje/pruvodce");
let snapshot;
let checking = false;
const load = require("./lib/load-typescript.js")({
  react: {
    ...React,
    useSyncExternalStore: () => snapshot,
    useState: initial => React.useState(initial === false && checking ? true : initial)
  },
  "next/link": ({ children, href }) => React.createElement("a", { href }, children),
  "next/dynamic": () => ({ contact }) => contact(["Nemám platné povolení"], true, "Pomůžeme určit kód zdroje."),
  "@/lib/gtag": {},
  "@/components/ServiceDrawing": { ServiceDrawing: () => null },
  "@/components/ServiceIcon": { ServiceIcon: () => null },
  "./guide.module.css": {},
  "./workplace-choice.module.css": {},
  "../pruvodce-plynovou-kotelnou/guide.module.css": {}
});
const { DutyGuide } = load(path.join(folder, "DutyGuide.tsx"));
const { resolveGuide } = load(path.join(folder, "period.ts"));
const { customerGuidance, decisionBasis } = load(path.join(folder, "customer-guidance.ts"));
const { customerScreen } = load(path.join(folder, "customer-menu.ts"));
const { getService, routing } = load(path.join(folder, "results.ts"));
const { withPicks, nextQuestions, draftHref } = load(path.join(folder, "GuideChoices.tsx"));
for (const locale of ["cs", "en", "de"]) {
  const options = nextQuestions(locale, "kontrolaCizp")[0].options;
  const draft = withPicks({services:["ISPOP"], message:"test"}, options.filter(o => o.service === "emise"), locale, "kontrolaCizp");
  assert.deepEqual([...draft.services], ["Měření emisí"]);
  assert.ok(draft.message.includes(options.find(o => o.service === "emise").label));
  const target = new URL(draftHref(draft,locale), "https://www.naturchem.cz");
  assert.equal(target.searchParams.get("service"), draft.services[0]);
  assert.equal(target.searchParams.get("from"), "pruvodce");
  assert.ok(!target.searchParams.has("message"));
}
const { sectionsFor } = load(path.join(folder, "brief.ts"));
function render(date, hash) {
  snapshot = date + "#" + hash;
  const html = renderToStaticMarkup(React.createElement(DutyGuide));
  assert.equal((html.match(/<h1\b/g) || []).length, 1, hash);
  assert.doesNotMatch(html, /undefined|\[object Object\]|Tento odkaz na průvodce není platný/, hash);
  return html;
}
const { AirGuidePeriod } = load(path.join(folder, "../pruvodce-stacionarnim-zdrojem/AirGuidePeriod.tsx"));
function standalone(date) {
  snapshot = date;
  return renderToStaticMarkup(React.createElement(AirGuidePeriod, null, "original-screening"));
}
assert.doesNotMatch(standalone(""), /original-screening/);
assert.match(standalone("2026-12-31"), /original-screening/);
for (const day of ["2027-01-01", "2027-12-31"]) {
  const panel = standalone(day);
  assert.doesNotMatch(panel, /original-screening/);
  const target = panel.match(/href="\/nastroje\/pruvodce\/#([^"]+)"/)?.[1];
  assert.ok(target, day);
  const view = resolveGuide(target, day);
  assert.ok(!view.invalid && view.year2027 && view.question, day);
  for (const id of ["neznamKod", "bezPovoleni", "novyZdroj", "limitVyduchu", "terminZdroje", "provozniPodminky"])
    assert.ok(view.question.options.some(item => item.next === id), id);
}
assert.doesNotMatch(standalone("2028-01-01"), /original-screening|zdrojRok/);
assert.match(standalone("2028-01-01"), /#poptavkovy-formular/);
const seen = new Set();
let total = 0;
function visit(date, hash = "") {
  const view = resolveGuide(hash, date);
  const html = render(date, hash);
  if (view.question) {
    const panels = new Set();
    function checkPanel(section, output) {
      if (panels.has(section)) return;
      panels.add(section);
      const screen = customerScreen(view, section);
      assert.ok(output.includes(screen.title), hash + ": " + screen.title);
      if (screen.quick) assert.ok(output.includes(screen.quick.title),hash);
      for (const item of [...screen.items, ...(screen.extra ? [screen.extra] : []), ...(screen.quick?.links ?? [])]) {
        assert.ok(output.includes(item.label), hash + ": " + item.label);
        if (item.panel && !item.via) checkPanel(item.panel, render(date, hash + "!" + item.panel));
      }
    }
    checkPanel("", html);
    // Keep checking every original deep link as well as the new UI.
    for (const o of view.question.options) {
      if (o.next !== "zdroj") visit(date, [...view.path,o.next].join("/"));
    }
    return;
  }
  total++;
  const result = view.preparationOnly ? view.result : customerGuidance("cs", view.path, view.result);
  assert.ok(result && html.includes(result.answer) && html.includes(result.action), hash);
  assert.ok(html.includes(result.rule), hash);
  assert.deepEqual(result.duties, view.result.duties, hash);
  assert.doesNotMatch(html, /data-guide-download|Stáhnout výsledek v PDF/);
  if ((result.service || result.enquiry) && !view.preparationOnly) {
    assert.notEqual(result.action, result.rule, hash + " lacks a concrete step");
    if (view.result.context) for (const [, tip] of view.result.context)
      assert.ok(result.context.some(([, shown]) => shown === tip), hash + " lost context");
    const advice = [result.answer,result.action,result.rule,result.offer,result.docs,...(result.context??[]).flat()].join(" ");
    assert.doesNotMatch(advice, /(?:stanovte|zjistěte|určete|zadejte) (?:počet )?variant|(?:vyhledejte|najděte|porovnejte|ověřte|zkontrolujte)[^.!?]{0,60}(?:rozhodnutí|povolení|protokol)/iu,hash);
  }
  for (const text of [result.offer,result.docs]) assert.ok(html.includes(text),hash);
  if (view.path.at(-1) !== "zmenaZdroje") assert.doesNotMatch(html, /zda původní stroj odvezete/, hash);
  if (view.path.at(-1) === "mereni-porucha") assert.doesNotMatch(html, /Před výjezdem porovnejte/, hash);
  for (const [, body] of [...(result.duties ?? []), ...(result.context ?? [])])
    assert.ok(html.includes(body), hash);
  if (!view.preparationOnly) assert.ok(html.indexOf(result.action) <= html.indexOf(result.rule), hash);
  assert.equal(html.includes("#poptavkovy-formular"), !!(result.service || result.enquiry), hash);
  if (result.service) {
    seen.add(result.service);
    assert.ok(html.includes(getService(result.service).href + "/"), hash);
  }
  const first = sectionsFor(view.path, result)[0];
  if (first) assert.ok(html.includes(first.title) && html.indexOf(result.action) < html.indexOf(first.title), hash);
  if (view.path.includes("stanoviste")) assert.doesNotMatch(html, /jízdu s nákladem|U řidiče|pájení|slévárně/);
  if (view.path.at(-1) === "zamestnanec") assert.doesNotMatch(html, /objednat měření|Poptat měření|návrh zadání/i);
  if (view.path.at(-1) === "vysvetleniHluk") assert.match(html, /jak-cist-merici-protokol/);
  if (view.path.includes("eia")) assert.doesNotMatch(html, /Spadá záměr pod EIA\?/);
  if (view.path.at(-1) === "pristupIspop") {
    assert.match(html, /Po přihlášení nevidím firmu/);
    assert.doesNotMatch(html, /Co potřebujete při přípravě hlášení zohlednit/);
  }
  if (view.path.includes("ovzdusi") && view.path.includes("posouzeni"))
    assert.match(html, /Výběr látek pro měření/, hash);
}
// Client scenarios: distinguish an identified duty from an open question.
// Check the visible guidance, not only the underlying legal records.
const scenarios = [
  ["rocni/podani/poplatek/poplatek-nizky","ispop",/před.*snížením/,/přiznání podávat nemusíte/],
  ["rocni/podani/poplatek/poplatek-vysoky","ispop",/50 000/,/podejte řádné/i],
  ["rocni/podani/poplatek/poplatek-neznamy","ispop",/nelze vyloučit/,/rozpis/],
  ["rocni/chov",null,/kotelnu/,/samotn/i],
  ["emise/zdrojRok/neznamKod","povoleni",/tepelný příkon/,/rozpouštědel/],
  ["emise/zdrojRok/terminZdroje","emise",/datum protokolu/,/skutečná data/],
  ["emise/zdrojRok/limitVyduchu","emise",/jednotku/,/kyslíku/],
  ["emise/zdrojRok/bezPovoleni","povoleni",/bez odkladu/,/integrované/],
  ["emise/mereni/mereniDruh/lakovna","emise",/čištění/,/odsávání/],
  ["emise/mereni/mereniDruh/kotel","emise",/komín/,/současně/],
  ["emise/mereni/mereni-protokol","emise",/autorizovaná osoba/,/60 dn/],
  ["emise/mereni/mereni-porucha","emise",/poruše/,/České inspekce/],
  ["emise/povoleni/ippc/ippcZmena","ippc",/kapacita/,/životní prostředí/],
  ["emise/povoleni/rad/rad-potreba","rad",/sloupce C/,/výjimky/],
  ["emise/hlaseni/overeniEts",null,/akreditovan/,/neposkytujeme/],
  ["projekt/ghg/ghg-vyrobek","ghg",/expedicí/,/jednotku/],
  ["soubeh/kategorieSoubeh/kategorieSoubeh-nova","prace",/překrývat/,/broušení/],
  ["prace/ovzdusi/prach/prach-nova","prace",/povrchovou úpravu/,/odsáváním/],
  ["prace/vibrace/ruce/ruce-protokol","vibrace",/protokolu/,/běžícím nářadím/],
  ["prace/teplo/chlad/chlad-zmena","teplo",/pásmy/,/před změnou/],
  ["prace/teplo/horko/uvnitr/teploBez/teploBez-overit","teplo",/zkoušení stroje/,/užívání stavby/],
  ["prace/teplo/horko/uvnitr/teploBez/teploBez-stavba","teplo",/jeden rok/,/ochranná opatření/],
  ["prace/kategorie/kategorieVic/kategorieTri/kategorieTri-chybi","prace",/chybějící výsledky/,/30 kalendářních/],
  ["prace/svetloNavrh","svetloNavrh",/výkres/,/světlo/],
  ["prace/teplo/klima","klima",/pracovní místa/,/podmínky/],
  ["hluk/technika/hlukPlan","studie",/v noci/,/akustického výkonu/],
  ["hluk/hlukNejasny","hluk",/zvuk/,/ustává/],
  ["hluk/byt/hlasy",null,/neobjednávejte/,/soused/],
  ["projekt/eia/zamer/eiaZmena","eia",/kapacitu před změnou/,/dopravních tras/],
  ["projekt/eia/zamer/novyEia/eiaNovy","eia",/kapacity/,/jednotkách/],
  ["projekt/eia/zamer/novyEia/eiaDva","zjisteni",/§ 6 odst. 3/,/přeshraniční/],
  ["projekt/eia/zamer/novyEia/podlimit/uzemi/uzemiAno","zjisteni",/alespoň 25 %/,/ochranném pásmu/],
  ["projekt/eia/zamer/novyEia/podlimit/jineVlivy/podPrahem",null,/z tohoto bodu/i,/další položky/],
  ["emise/rozptyl/rozptylZakon","rozptyl",/druh řízení/,/výjimkách/],
  ["stavba/kolaudace/kolaudaceNevim","kolaudace",/projektanta/,/provozní režim/],
  ["vyzva/kolaudace/kolaudacePrace","hluk",/profesím/,/lhůt|termín/],
  ["chemie/diisoKurz/diisoKurz-neznam","chemie",/dodavatele/,/tužidla/],
  ["chemie/diisoKurz/diisoKurz-ne",null,/v součtu/,/ostatní výrobky/],
  ["chemie/list/list-prijem","list",/dodavateli/,/etikety/],
  ["chemie/list/list-etiketa","chemie",/oddílem 2/,/symboly/],
  ["vyzva/zadani","consult",/lhůt/,/dokument/],
  ["emise/kontrolaCizp","consult",/inspekce/,/období/],
  ["soubeh/prestavba","consult",/směn/,/dopravy/],
  ["soubeh/prevzeti","consult",/provozovatele/,/předání/],
  ["pomoc/konzultace","consult",/doklad/,/příčinu/]
];
for (const [hash, service, ...checks] of scenarios) {
  const view = resolveGuide(hash, "2027-01-01");
  assert.ok(view.result && !view.invalid && !view.preparationOnly, hash);
  const r = customerGuidance("cs", view.path, view.result);
  assert.equal(r.service ?? (r.enquiry ? "consult" : null), service, hash);
  const labels = view.path.map((key,i) => view.graph[view.path[i-1] ?? "start"].options.find(o => o.next === key).label);
  const text = [decisionBasis(view.path,labels,"cs"),r.answer,r.action,r.rule,r.offer,...(r.context??[]).flat(),...(r.duties??[]).flat()].join(" ");
  for (const pattern of checks) assert.match(text,pattern,hash + " " + pattern);
  if (hash.endsWith("mereni-protokol")) assert.doesNotMatch(text,/směn/);
}
for (const locale of ["cs","en","de"]) {
  const topics = section => nextQuestions(locale,"zadani",["vyzva",section,"zadani"])[0].options.map(x=>x.service);
  assert.deepEqual(topics("vyzvaHluk"), ["hluk","studie","hluk"]);
  assert.deepEqual(topics("vyzvaOvzdusi"), ["ispop","emise","povoleni"]);
  assert.ok(topics("vyzvaProjekt").includes("eia"));
  assert.ok(topics("vyzvaPrace").includes("vibrace"));
}
console.log("PASS customer scenarios:",scenarios.length);
const previousWindow = global.window;
try {
  global.window = { history: { state: {} } };
  // A field visit must reflect the selected job, including jobs that share a service.
  const measurements = [
    ["prace/ovzdusi/prach/prach-nova", /odsávání/i, /přes filtr/],
    ["prace/ovzdusi/vypary/vypary-zmena", /ředidel/, /odebíráme vzduch/],
    ["prace/ovzdusi/iso/iso-nova", /tužidla/, /diisokyanáty/],
    ["hluk/hlukPrace/hlukPrace-nova", /přesuny/, /ucha pracovníka/],
    ["prace/vibrace/ruce/ruce-nova", /nástavce/, /u rukojeti/],
    ["prace/vibrace/telo/telo-nova", /trasu/, /na sedadle/],
    ["prace/vibrace/stanoviste/stanoviste-nova", /rychlosti/, /pracovník stojí/],
    ["prace/vibrace/oboji/oboji-nova", /nářadí/, /pod nohy/],
    ["prace/teplo/horko/uvnitr/teploBez/teploBez-nova", /ochladit/, /sálavé teplo/],
    ["prace/teplo/horko/venku/teploVenku/teploVenku-nova", /stínu/, /kulový teploměr/],
    ["prace/teplo/chlad/chlad-zmena", /zahřát/, /pobyt v chladu/],
    ["prace/teplo/klima", /průvan/, /proudění vzduchu/],
    ["prace/svetlo", /ovládání/, /pultu/],
    ["prace/svetloVenku", /za tmy/, /přístřešku/],
    ["stavba/kolaudace/kolaudaceHluk", /soukromém/, /před oknem/],
    ["stavba/kolaudace/kolaudacePrace", /přesuny/, /ucha pracovníka/],
    ["soubeh/kategorieSoubeh/kategorieSoubeh-nova", /stroje/, /současně/],
    ["emise/mereni/mereniDruh/kotel", /bezpečný přístup/, /spalinách/]
  ];
  for (const [hash, preparation, method] of measurements) {
    const page = render("2027-01-02", hash);
    const steps = page.match(/<ol[^>]*><li><h2>Co si připravit.*?<\/ol>/s)?.[0];
    assert.ok(steps, hash);
    assert.match(steps.split("<details")[0], preparation, hash);
    assert.match(steps.split("Jak měření probíhá")[1].split("Co udělat s výsledkem")[0], method, hash);
    if (hash.endsWith("-nova") || hash.endsWith("-zmena")) {
      assert.match(steps, /30 kalendářních dnů/, hash);
      assert.ok(page.indexOf("Podrobnosti ke kategorizaci práce") > page.indexOf(steps), hash);
    }
  }
  const { intlStep } = load(path.join(folder, "intl-step.ts"));
  for (const [locale, method, deadline] of [
    ["en", /through a filter/, /30 calendar days/],
    ["de", /durch einen Filter/, /30 Kalendertage/]
  ]) {
    const { plan } = intlStep(locale, "prace/ovzdusi/prach/prach-nova", "2027-01-02");
    assert.ok(plan.detail && !plan.priority);
    assert.match(plan.method, method);
    assert.match(plan.next, deadline);
  }
  assert.match(render("2027-01-02", "prace/vibrace/telo/telo-protokol"), /vozidlo, trasa, zatížení/);
  const hands = render("2027-01-02", "prace/vibrace/ruce/ruce-nova");
  assert.match(hands, /Změříme vibrace přenášené na ruce/);
  assert.match(hands, /všemi stroji a nástroji/);
  assert.match(hands, /jedné směny.*15 pracovních dnů.*Kratší i delší/s);
  assert.match(hands, /118,0 až 127,9 dB.*128 až 134 dB.*nad 134 dB/s);
  assert.match(hands, /třetí kategorie pro konkrétní faktor.*Samotná čtvrtá kategorie.*4 %.*1 600 Kč/s);
  assert.doesNotMatch(hands, /104,0 až 113,9 dB/);
  const fixed = render("2027-01-02", "prace/vibrace/stanoviste/stanoviste-kontrola");
  assert.match(fixed, /104,0 až 113,9 dB/);
  assert.doesNotMatch(fixed, /Rozlište dobu u běžícího stroje|128 až 134 dB/);
  for (const hash of ["prace/ovzdusi/prach/prach-nova","hluk/hlukPrace/hlukPrace-nova","prace/vibrace/ruce/ruce-stavba"])
    assert.doesNotMatch(render("2027-01-02", hash), /324\/2025/);
  const eia = render("2027-01-02", "projekt/eia/zamer/novyEia/eiaDva");
  assert.match(eia, /Termín našich podkladů k EIA/);
  assert.doesNotMatch(eia, /15 pracovních dnů/);
  assert.match(render("2027-01-02", "hluk/technika/hlukPlan"), /15 pracovních dnů od dodání všech podkladů/);
  assert.doesNotMatch(render("2027-01-02", "hluk/byt/hlasy"), /Termín zakázky/);
  const report = render("2027-01-02", "prace/ovzdusi/prach/prach-protokol");
  assert.match(report, /Rozsah měření.*Jak by doměření probíhalo.*přes filtr/s);
  for (const hash of ["hluk/technika/hlukPlan","hluk/byt/hlasy","prace/svetloNavrh","emise/mereni/mereni-protokol",
    "prace/kategorie/kategorieVic/kategorieDva/kategorieDva-bezny"]) {
    assert.doesNotMatch(render("2027-01-02", hash), /Jak měření probíhá|Jak by doměření probíhalo|Podrobnosti ke kategorizaci práce/);
  }
  console.log("PASS measurement steps:", measurements.length, "visits, existing report and 5 exclusions");
  assert.match(render("2026-12-31", ""), /checked=""[^>]*value="2026"/);
  assert.match(render("2026-12-31", "2027"), /checked=""[^>]*value="2027"/);
  assert.match(render("2026-12-31", "2027/emise"), /Znám kód zdroje z platného povolení/);
  assert.doesNotMatch(render("2027-01-01",""), /name="guide-year"/);
  assert.doesNotMatch(render("2026-12-31","2027/rocni"), /Pravidla pro rok 2027|16\. 12\. 2026/);
  for (const route of ["", "emise", "emise/kontrolaCizp"]) {
    const page = render("2027-01-01", route);
    assert.match(page, /Pravidla pro rok 2027/);
    assert.doesNotMatch(page.split("<footer")[0], /16\. 12\. 2026/);
    assert.match(page, /<footer[^>]*>.*16\. 12\. 2026/s);
  }
  assert.doesNotMatch(render("2026-12-31","prace/teplo/horko/uvnitr!bezHodnoceni"), /Máme protokol s hodnocením tepelné zátěže/);
  assert.match(render("2026-12-31","prace/teplo/horko/uvnitr/zaverTeplo/teploProtokol!teploProtokol-stavba"), /Na jak dlouho/);
  for (const date of ["2026-12-19", "2027-01-01", "2027-04-01"]) {
    seen.clear();
    visit(date);
    assert.deepEqual([...seen].sort(), Object.keys(routing).sort(), date);
  }
  const phases = ["nova", "zmena", "kontrola", "protokol"].map(phase => {
    const html = render("2026-12-21", "prace/vibrace/ruce/ruce-" + phase);
    assert.match(html,/brusiče/);
    const v=resolveGuide("prace/vibrace/ruce/ruce-"+phase,"2026-12-21");
    return customerGuidance("cs",v.path,v.result).action;
  });
  assert.equal(new Set(phases).size, phases.length);
  assert.match(phases[3], /protokolu/);
  const complaint = render("2026-12-21", "hluk/provozovna/hlukObcan/hlukObcan-podnet");
  assert.doesNotMatch(complaint, /#poptavkovy-formular/);
  assert.match(complaint, /hygienick(?:ou stanici|é stanici)/);
  checking = true;
  for (const key of ["limitVyduchu", "terminZdroje", "provozniPodminky"]) {
    const html = render("2027-01-01", "emise/zdrojRok/" + key);
    assert.match(html, /Probrat povolení/);
    assert.doesNotMatch(html, /Vyhledejte v rozhodnutí|Ověřte interval|Přiřaďte každému|Vašeho povolení/);
  }
} finally {
  if (previousWindow === undefined) delete global.window;
  else global.window = previousWindow;
}
console.log("Obsah obrazovek: " + total + " průchodů ve třech termínech, " + seen.size + " služeb.");
require("./verify_customer_menu.js");
