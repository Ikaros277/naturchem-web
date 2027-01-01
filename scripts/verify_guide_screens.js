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
const { customerGuidance } = load(path.join(folder, "customer-guidance.ts"));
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
const previousWindow = global.window;
try {
  global.window = { history: { state: {} } };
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
