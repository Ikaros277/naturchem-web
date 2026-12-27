/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const createLoader = require("./lib/load-typescript.js");

// Exercise the real delegated click handler and gtag wrapper entirely offline.
// The URL fixture contains a marker, never a real person's data.
const root = path.resolve(__dirname, "..");
const mark = "SYNTHETIC-PREFILL-NO-PERSONAL-DATA";
const source = "/poradna/provozni-rad-zdroje-znecistovani-ovzdusi/";
const origin = "https://www.naturchem.cz";
const consent = { statistics: true, marketing: false, necessary: true, updatedAt: "2026-11-27T00:00:00Z" };
const events = [];
let listen;
let activeConsent = true;

process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = "G-OFFLINE-NOT-A-REAL-ID";
global.fetch = () => { throw new Error("Network access is forbidden in this test"); };

const load = createLoader({
  react: { useEffect: callback => callback() },
  "@/components/CookieConsentBanner": { useCookieConsentState: () => consent }
});
const { COOKIE_CONSENT_KEY, COOKIE_CONSENT_VERSION } = load(path.join(root, "src/lib/cookie-consent.ts"));
const { OutboundLinkTelemetry } = load(path.join(root, "src/components/OutboundLinkTelemetry.tsx"));
const { readContactSelection } = load(path.join(root, "src/lib/contact-url-prefill.ts"));
const { serviceInterest } = load(path.join(root, "src/lib/service-interest.ts"));
const { CONTACT_SERVICE_OPTIONS } = load(path.join(root, "src/lib/contact-services.ts"));

class TestElement {}
class TestAnchor extends TestElement {
  constructor(href, isButton) {
    super();
    this.href = href;
    this.dataset = {};
    this.textContent = "Test link";
    this.classList = { contains: name => name === "button" && isButton };
  }
  getAttribute(name) { return name === "href" ? this.href : null; }
  closest(selector) { return selector === "a[href]" ? this : null; }
}
global.Element = TestElement;
global.HTMLAnchorElement = TestAnchor;
global.document = {
  addEventListener(name, callback, capture) {
    assert.equal(name, "click");
    assert.equal(capture, true);
    listen = callback;
  },
  removeEventListener() {}
};
global.window = {
  location: { href: origin + source, pathname: source },
  localStorage: { getItem(key) {
    assert.equal(key, COOKIE_CONSENT_KEY);
    return JSON.stringify({ ...consent, statistics: activeConsent, version: COOKIE_CONSENT_VERSION });
  } },
  gtag: (...args) => events.push(args)
};
OutboundLinkTelemetry();
assert.equal(typeof listen, "function");

function click(href, isButton = true, hreflang = "") {
  const anchor = new TestAnchor(href, isButton);
  anchor.hreflang = hreflang;
  events.length = 0;
  listen({ target: anchor });
  assert.equal(anchor.href, href, "Leave actual navigation and prefill untouched");
  return events.map(([command, event, params]) => {
    assert.equal(command, "event");
    assert.equal(params.page_path, global.window.location.pathname);
    return { event, params };
  });
}

const anchor = "#poptavkovy-formular";
const service = "Provozní řády";
const selection = "service=" + encodeURIComponent(service) + "&category=studie";
const fixtures = [
  ["/kontakt/?" + selection + "&message=" + mark + anchor, "/kontakt/?" + selection + anchor],
  [origin + "/en/kontakt/?utm_source=example&m%65ssage=" + mark + "&" + selection + "&MESSAGE=" + mark + "&message=" + mark + anchor, origin + "/en/kontakt/?utm_source=example&" + selection + anchor],
  ["/de/kontakt/?message=" + mark + "&" + selection + anchor, "/de/kontakt/?" + selection + anchor],
  ["/cs/kontakt/?" + selection + anchor, "/cs/kontakt/?" + selection + anchor]
];
for (const [href, expected] of fixtures) {
  const payload = click(href);
  assert.deepEqual(payload.map(({ event }) => event), ["click_inquiry_cta", "click_cta"]);
  assert.ok(payload.every(({ params }) => params.link_url === expected), "Both click events must only receive the redacted link");
  assert.equal(payload[0].params.service_interest, service);
  assert.equal(payload[0].params.inquiry_category, "studie");
  assert.ok(!JSON.stringify(payload).includes(mark));
}

const onlyPrefill = click("/de/kontakt?message=" + mark);
assert.deepEqual(onlyPrefill.map(({ event }) => event), ["click_cta"]);
assert.equal(onlyPrefill[0].params.link_url, "/de/kontakt");
assert.equal(click("/kontakt/?message=" + mark + anchor)[0].params.link_url, "/kontakt/" + anchor);

for (const locale of ["", "/en", "/de"]) {
  const form = locale + "/kontakt/?";
  for (const [selection, expected, category, analyticsLabel] of [
    [{service: "Měření vibrací", services: "Měření hluku a akustika,Měření vibrací"}, ["Měření vibrací", "Měření hluku a akustika"], "mereni"],
    [{service: "Měření hluku", services: "Měření vibrací"}, ["Měření hluku a akustika", "Měření vibrací"], "mereni", "Měření vibrací | Měření hluku a akustika"],
    [{service: "Měření hluku", services: "Pracovní prostředí,Měření vibrací"}, ["Měření hluku a akustika", "Měření pracovního prostředí", "Měření vibrací"], "mereni", "vibrace.hluk.PP"],
    [{service: "Pracovní prostředí"}, ["Měření pracovního prostředí"], "mereni"],
    [{service: "Povolení provozu"}, ["Povolení provozu zdroje"], "eia"],
    [{service: "Hlukové studie", services: "Rozptylové studie"}, ["Hlukové studie", "Rozptylové studie"], "studie"],
    [{service: "Měření emisí", services: "Provozní řády"}, ["Měření emisí", "Provozní řády"], "kombinace"],
    [{service: "Měření vibrací", services: "Hlukové studie", category: "nevim"}, ["Měření vibrací", "Hlukové studie"], "kombinace"],
    [{service: "Bezpečnostní listy"}, ["Bezpečnostní listy"], "chemie"],
    [{service: "Chemické látky v provozu"}, ["Chemické látky v provozu"], "chemie"],
    [{service: "Školení chemického zákona / chemické legislativy"}, ["Školení chemického zákona / chemické legislativy"], "skoleni"],
    [{category: "kombinace"}, [], undefined],
    [{sector: "Lakovny"}, ["Měření emisí", "Měření pracovního prostředí"], "mereni", "emise.PP"],
    [{category: "pristroj"}, [], "pristroj"],
    [{category: mark, service: mark, sector: mark, services: mark}, [], undefined],
    [{service: "Měření vibrací", services: mark + ",Měření osvětlení"}, ["Měření vibrací", "Měření osvětlení"], "mereni"],
  ]) {
    const url = form + new URLSearchParams({ ...selection, message: mark }) + anchor;
    const events = click(url, false);
    assert.deepEqual(events.map(e => e.event), ["click_inquiry_cta"]);
    assert.deepEqual(readContactSelection(new URL(url, origin).searchParams).initialServices, expected);
    assert.equal(events[0].params.service_interest, analyticsLabel ?? (expected.join(" | ") || undefined));
    assert.equal(events[0].params.service_count, expected.length);
    assert.equal(events[0].params.inquiry_category, category);
    assert.ok(!JSON.stringify(events).includes(mark), "Private text cannot become a metric or analytic URL");
  }
}

// Long, user-selected combinations must retain every service, in either order.
const services = Object.freeze([...CONTACT_SERVICE_OPTIONS, "EIA, posudky a poradenství",
  "Odborný posudek a provozní řád", "ISPOP a GHG", "Nejsem si jistý"]);
const widest = serviceInterest(services);
assert.ok(encodeURIComponent(widest).length <= 100);
assert.equal(new Set(widest.split(".")).size, services.length);
assert.equal(serviceInterest([...services].reverse()), widest);
assert.equal(serviceInterest([mark, "Měření vibrací", "Měření vibrací"]), "Měření vibrací");
const pairs = new Set();
for (const [i, first] of services.entries()) {
  assert.equal(serviceInterest([first]), first);
  for (const second of services.slice(i + 1)) {
    const pair = serviceInterest(Object.freeze([first, second]));
    assert.equal(serviceInterest([second, first]), pair);
    assert.ok(encodeURIComponent(pair).length <= 100);
    assert.ok(!pairs.has(pair));
    pairs.add(pair);
  }
}

for (const [href, kind] of [
  ["/sluzby/pracovni-prostredi/?utm_source=example", "click_cta"],
  ["/dokumenty/example.pdf?rev=2", "file_download"],
  ["/dokumenty/podklady-mereni/prehled-smeny-vibrace.xlsx", "file_download"],
  ["mailto:fixture@example.invalid", "click_email"],
  ["tel:+420000000000", "click_phone"],
  ["https://example.invalid/kontakt/?message=unrelated" + anchor, "click_cta"]
]) {
  const payload = click(href);
  assert.deepEqual(payload.map(({ event }) => event), [kind]);
  assert.equal(payload[0].params.link_url, href);
}

for (const locale of ["", "/de", "/en"]) {
  const form = locale + "/kontakt/";
  const params = "?service=" + encodeURIComponent("Měření vibrací") + "&district=ta&message=" + mark;
  global.window.location = new URL(origin + form + params);
  assert.deepEqual(click(anchor).map(e => e.event), ["click_inquiry_cta", "click_cta"]);
  global.window.location.hash = anchor;
  const repeat = click(anchor);
  assert.deepEqual(repeat.map(e => e.event), ["click_cta"], "A return to the same form is not a new entry");
  assert.ok(!JSON.stringify(repeat).includes(mark));
  const target = locale === "/de" ? "/en" : "/de";
  assert.deepEqual(click(target + "/kontakt/" + params + anchor, false, target.slice(1)), [], "Changing languages does not begin a new enquiry");
}
global.window.location = new URL(origin + source);
activeConsent = false;
assert.deepEqual(click(fixtures[0][0]), [], "A revoked choice must still suppress both events");
console.log("PASS analytics link privacy: contact message omitted from both click events, CS/EN/DE, stable service/campaign parameters, unchanged navigation, consent and other link telemetry; no network");
