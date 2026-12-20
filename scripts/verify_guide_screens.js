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
  "next/dynamic": () => ({ contact }) => contact(["Nemám platné povolení"], true),
  "@/lib/gtag": {},
  "@/components/ServiceDrawing": { ServiceDrawing: () => null },
  "@/components/ServiceIcon": { ServiceIcon: () => null },
  "./guide.module.css": {},
  "../pruvodce-plynovou-kotelnou/guide.module.css": {}
});
const { DutyGuide } = load(path.join(folder, "DutyGuide.tsx"));
const { resolveGuide } = load(path.join(folder, "period.ts"));
const { choiceMenu } = load(path.join(folder, "choices.ts"));
const { getService, routing } = load(path.join(folder, "results.ts"));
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
    const key = view.path.at(-1) ?? "start";
    for (const item of choiceMenu(key, view.question.options)) {
      assert.ok(html.includes(item.label), hash + ": " + item.label);
      const screen = item.followUp ? render(date, hash + "!" + item.next) : html;
      for (const child of item.followUp?.items ?? [item]) {
        assert.ok(screen.includes(child.label), hash + ": " + child.label);
        if (child.next !== "zdroj") visit(date, [...view.path, child.next].join("/"));
      }
    }
    return;
  }
  total++;
  const result = view.result;
  assert.ok(result && html.includes(result.answer) && html.includes(result.action), hash);
  assert.equal(html.includes("#poptavkovy-formular"), !!(result.service || result.enquiry), hash);
  if (result.service) {
    seen.add(result.service);
    assert.ok(html.includes(getService(result.service).href + "/"), hash);
  }
  const first = sectionsFor(view.path, result)[0];
  if (first) assert.ok(html.includes(first.title), hash);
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
  for (const date of ["2026-12-19", "2027-01-01", "2027-04-01"]) {
    seen.clear();
    visit(date);
    assert.deepEqual([...seen].sort(), Object.keys(routing).sort(), date);
  }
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
