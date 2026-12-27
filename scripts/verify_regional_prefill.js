/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
let state;
let releaseSelection;
const load = require("./lib/load-typescript")({
  "next/link": { default: "Link" },
  "next/navigation": { usePathname: () => global.window.location.pathname },
  "@/lib/i18n/locale-context": {
    useLocale: () => global.window.location.pathname.match(/^\/(en|de)\//)?.[1] || "cs",
    useTranslations: () => ({})
  },
  "./region.module.css": {},
  "./header-inquiry-cta.module.css": {},
  react: {
    createContext: () => ({ Provider: "wrap" }),
    // Run selection changes including cleanup, but not the initial browser history restore.
    useEffect: (run, deps) => {
      if (!deps?.length) return;
      releaseSelection?.();
      releaseSelection = run();
    },
    useSyncExternalStore: (_, snapshot) => snapshot(),
    useState: () => [state, (value) => { state = value; }]
  }
});
const source = path.join(__dirname, "../src");
const { DistrictEnquiry } = load(path.join(source, "app/[locale]/jihocesky-kraj/DistrictEnquiry.tsx"));
const { readContactUrlPrefill } = load(path.join(source, "lib/contact-url-prefill.ts"));
const { getContactLinkAnalytics } = load(path.join(source, "lib/inquiry-cta-analytics.ts"));
const { LanguageSwitcher } = load(path.join(source, "components/LanguageSwitcher.tsx"));
const { HeaderInquiryCta } = load(path.join(source, "components/HeaderInquiryCta.tsx"));
const { localizeHref } = load(path.join(source, "lib/i18n/navigation.ts"));
const { LocaleLink } = load(path.join(source, "lib/i18n/locale-link.tsx"));
const headerLink = (locale, className, pathname = "/jihocesky-kraj/") =>
  localizeHref(HeaderInquiryCta({ pathname, labels: {}, className }).props.href, locale);
function switchHref(target) {
  const html = renderToStaticMarkup(React.createElement(LanguageSwitcher));
  const link = html.match(/<a\b[^>]+>/g).find(a => a.toLowerCase().includes('hreflang="' + target + '"'));
  return link.match(/\bhref="([^"]+)"/)[1].replaceAll("&amp;", "&");
}
const origin = "https://www.naturchem.cz";
global.window = { history: { replaceState(data) { this.state = data; } } };
const { forkliftBrief } = load(path.join(source, "lib/i18n/forklift-enquiry.ts"));
for (const [locale, message] of Object.entries(forkliftBrief)) {
  const service = "Měření vibrací";
  const request = new URL(localizeHref("/kontakt#poptavkovy-formular", locale), origin);
  request.search = new URLSearchParams({ service, message });
  global.window.location = request;
  for (const [other, expected] of Object.entries(forkliftBrief)) {
    if (other === locale) continue;
    const switched = new URL(switchHref(other), origin);
    assert.equal(switched.pathname + switched.hash, localizeHref("/kontakt#poptavkovy-formular", other));
    const prefill = readContactUrlPrefill(switched.search);
    assert.deepEqual(prefill.initialServices, [service]);
    assert.equal(prefill.initialMessage, expected);
    const hit = getContactLinkAnalytics(switched.href, origin + "/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny/");
    assert.doesNotMatch(hit.linkUrl, /message=/);
    assert.ok(!JSON.stringify(hit).includes(expected));
  }
  const target = locale === "de" ? "cs" : "de";
  for (const fields of [
    { service, message: message + " A+B 20%" }, { service, message: " " + message },
    { service: "Měření hluku", message }, { service, services: "Měření hluku", message },
    { service, message, district: "cb" }, { service, message, from: "pruvodce" }
  ]) {
    request.search = new URLSearchParams(fields);
    assert.equal(new URL(switchHref(target), origin).searchParams.get("message"), fields.message);
  }
  request.search = new URLSearchParams({ service, message });
  request.searchParams.append("service", "Měření hluku");
  assert.equal(new URL(switchHref(target), origin).searchParams.get("message"), message);
}
const nodes = n => Array.isArray(n) ? n.flatMap(nodes) : n?.props ? [n, ...nodes(n.props.children)] : [];

for (const query of ["", "district=Praha", "district=ta&district=cb", "from=pruvodce&district=ta", "location=anything"]) {
  assert.equal(readContactUrlPrefill(query).initialDistrict, undefined);
}
const districts = ["České Budějovice", "Český Krumlov", "Jindřichův Hradec", "Písek", "Prachatice", "Strakonice", "Tábor"];
for (const query of ["district=Praha", "district=ta&district=cb", "district=ta&from=pruvodce", "location=anything"]) {
  global.window.location = new URL("/kontakt/?" + query, origin);
  assert.equal(switchHref("de"), "/de/kontakt/");
}
for (const locale of ["cs", "en", "de"]) {
  const start = localizeHref("/jihocesky-kraj/", locale);
  global.window.location = new URL(start, origin);
  // A client-only route change lets the browser leave the form via Back
  // without invoking the existing beforeunload warning for unsent changes.
  for (const target of ["/kontakt", "/kontakt#poptavkovy-formular", "/kontakt?service=Měření%20vibrací#poptavkovy-formular"]) {
    const anchor = LocaleLink({ href: target, scroll: false, prefetch: false });
    assert.equal(anchor.type, "a");
    assert.equal(anchor.props.href, localizeHref(target, locale));
    assert.ok(!("prefetch" in anchor.props || "scroll" in anchor.props));
  }
  for (const target of ["/sluzby/mereni-vibraci/", "/kontaktni-mista", "#poptavka"]) {
    const clientLink = LocaleLink({ href: target, scroll: false });
    assert.notEqual(clientLink.type, "a");
    assert.equal(clientLink.props.scroll, false);
  }
  const view = () => nodes(DistrictEnquiry({ locale }));
  const buttons = () => view().filter(n => n.type === "button");
  state = { district: "", selected: [] };
  assert.deepEqual(buttons().map(b => b.props.children), districts);
  for (const district of [undefined, ...districts]) {
    const toggle = () => buttons().find(b => b.props.children === district).props.onClick();
    if (district) toggle();
    const links = view().filter(n => n.props.href?.includes("#poptavkovy-formular"));
    assert.equal(links.length, 4);
    const neutral = localizeHref("/kontakt#poptavkovy-formular", locale);
    const checkHeader = () => {
      const current = view().findLast(n => n.props.href?.includes("#poptavkovy-formular")).props.href;
      for (const variant of ["nav-cta-main", "nav-mobile-cta"]) {
        assert.equal(headerLink(locale, variant), state.district || state.selected.length ? current : neutral);
        assert.equal(headerLink(locale, variant, "/sluzby/mereni-emisi/"), neutral);
      }
    };
    checkHeader();
    for (const link of links) {
      assert.equal(link.type, "a", "Use a separate document for contact form entries");
      const url = new URL(link.props.href, origin);
      const request = readContactUrlPrefill(url.search);
      assert.equal(request.initialDistrict, district);
      global.window.location = url;
      for (const other of ["cs", "en", "de"].filter(lang => lang !== locale)) {
        const next = new URL(switchHref(other), origin);
        assert.equal(next.pathname, (other === "cs" ? "" : "/" + other) + "/kontakt/");
        assert.equal(next.hash, "#poptavkovy-formular");
        assert.deepEqual(readContactUrlPrefill(next.search), request);
      }
      if (district) assert.ok(!request.initialMessage.includes(district));
      const hit = getContactLinkAnalytics(url.href, origin + "/jihocesky-kraj/");
      const tracked = new URL(hit.linkUrl);
      assert.ok(!tracked.searchParams.has("district") && !tracked.searchParams.has("message"));
      assert.equal(hit.inquiryParams.service_interest, request.initialServices.join(" | ") || undefined);
      assert.equal(hit.inquiryParams.inquiry_category, request.initialCategory);
      if (request.initialServices.includes("Provozní řády") && request.initialServices.includes("Měření emisí")) {
        assert.equal(request.initialCategory, "kombinace");
      }
    }
    const change = label => {
      view().find(n => n.type === "label" && n.props.children.includes(label)).props.children[0].props.onChange();
      checkHeader();
    };
    const noise = { cs: "Měření hluku", en: "Noise measurement", de: "Lärmmessung" }[locale];
    const vibration = { cs: "Vibrace", en: "Vibration", de: "Vibrationen" }[locale];
    change(vibration);
    change(noise);
    const selected = new URL(headerLink(locale, "nav-mobile-cta"), origin);
    const request = readContactUrlPrefill(selected.search);
    assert.deepEqual(request.initialServices, ["Měření vibrací", "Měření hluku a akustika"]);
    assert.equal(request.initialDistrict, district);
    const hit = getContactLinkAnalytics(selected.href, origin + "/jihocesky-kraj/");
    assert.equal(hit.inquiryParams.service_count, 2);
    assert.doesNotMatch(hit.linkUrl, /district=|message=/);
    releaseSelection();
    assert.equal(headerLink(locale, "nav-cta-main"), neutral);
    change(vibration);
    change(noise);
    if (district) toggle();
    checkHeader();
    assert.equal(state.district, "");
  }
}
delete global.window;
console.log("PASS regional enquiry links, both header actions, selection cleanup, optional district and analytics privacy (CS/EN/DE)");
