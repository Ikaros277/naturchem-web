/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");

// Verify the optional paired enquiry separately so callers can keep checking
// both primary links (hero and quote panel) for vibration alone.
module.exports = function checkFieldInquiry(html, readPrefill, lang = "cs") {
  const panel = html.match(/<aside\b[^>]*id="podklady"[^>]*>[\s\S]*?<\/aside>/)?.[0];
  assert.ok(panel, "Missing vibration quote panel");
  assert.equal((html.match(/data-joint-workplace-inquiry/g) ?? []).length, 1);
  const links = [...panel.matchAll(/<a\b[^>]*href="([^"]*kontakt[^"]*)"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.equal(links.length, 2, "One single and one paired offer in the panel");
  const [link, href, label] = links[1];
  assert.match(link, /data-joint-workplace-inquiry/);
  assert.ok(panel.replace(/<details\b[\s\S]*?<\/details>/g, "").includes(link), "Joint option outside disclosures");
  const url = new URL(href.replaceAll("&amp;", "&"), "https://www.naturchem.cz");
  const prefix = lang === "cs" ? "" : "/" + lang;
  assert.equal(url.origin + url.pathname + url.hash, "https://www.naturchem.cz" + prefix + "/kontakt/#poptavkovy-formular");
  const prefill = readPrefill(url.search);
  assert.equal(prefill.initialCategory, "mereni");
  assert.deepEqual(prefill.initialServices, ["Měření vibrací", "Měření hluku a akustika"]);
  assert.match(label, {cs: /měření hluku a vibrací/, en: /noise and vibration measurements/, de: /Lärm- und Vibrationsmessung/}[lang]);
  assert.match(prefill.initialMessage, {
    cs: /měření na pracovišti.*pracovní pozice.*směny/,
    en: /workplace measurements.*job roles.*shift/,
    de: /Messungen am Arbeitsplatz.*Tätigkeiten.*Schichtablauf/,
  }[lang]);
  assert.doesNotMatch(prefill.initialMessage, /hluk|vibr|noise|lärm|schwingung/i, "Either service may be removed by the customer");
  if (lang === "cs") {
    const cases = [...html.matchAll(/<details\b[^>]*data-practice-case="lesni-provoz-hluk-vibrace"[^>]*>[\s\S]*?<\/details>/g)];
    assert.equal(cases.length, 1);
    assert.doesNotMatch(cases[0][0], /^<details[^>]*\sopen\b|href="\/(?:sluzby\/mereni-vibraci|kontakt)\//);
  }
  return html.replace(panel, panel.replace(link, ""));
};
