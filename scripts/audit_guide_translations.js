/* eslint-disable @typescript-eslint/no-require-imports */
// Review-only. Does not publish the drafts or expose any untranslated legal answers.
const assert = require("node:assert/strict");
const path = require("node:path");
const load = require("./lib/load-typescript.js")();
const folder = path.resolve(__dirname, "../src/app/[locale]/nastroje/pruvodce");
const { choiceMenu } = load(path.join(folder, "choices.ts"));
const { helpFor } = load(path.join(folder, "journey.ts"));
const { resolveGuide } = load(path.join(folder, "period.ts"));
const { customerGuidance } = load(path.join(folder, "customer-guidance.ts"));
const { sources, sourceHref, routing } = load(path.join(folder, "results.ts"));
const { intlStep } = load(path.join(folder, "intl-step.ts"));
const { readContactUrlPrefill } = load(path.resolve(__dirname, "../src/lib/contact-url-prefill.ts"));
const { guideText, localizeGuideMenu } = load(path.resolve(__dirname, "../src/lib/i18n/duty-guide/menu.ts"));
const dates = ["2026-12-20", "2026-12-20 → 2027", "2027-01-01", "2027-04-01", "2027-12-31"];
const locales = ["cs", "en", "de"];
const review = {}, terminals = new Set(), strings = new Set();
const { translatedPair: pairFor, localizeGuidance } = load(path.resolve(__dirname, "../src/lib/i18n/duty-guide/guidance.ts"));
const coveredIds = new Set([
  "agregat",
  "akustika",
  "bezPovoleni",
  "bioplyn",
  "chemProvoz",
  "chlad-kontrola",
  "chlad-nova",
  "chlad-overit",
  "chlad-protokol",
  "chlad-rizika",
  "chlad-stavba",
  "chlad-zmena",
  "chov",
  "diisoKurz-ano",
  "diisoKurz-ne",
  "diisoKurz-neznam",
  "dopady",
  "doprava",
  "drevo",
  "eiaAno",
  "eiaDva",
  "eiaJedna",
  "eiaMaly",
  "eiaNe",
  "eiaNovy",
  "eiaZmena",
  "ets",
  "ghg-dotaznik",
  "ghg-firma",
  "ghg-vyrobek",
  "hala",
  "hlasy",
  "hlukDoklad",
  "hlukFirma",
  "hlukNejasny",
  "hlukObcan-podnet",
  "hlukObcan-vlastni",
  "hlukOpatreni",
  "hlukPlan",
  "hlukPrace-kontrola",
  "hlukPrace-nova",
  "hlukPrace-overit",
  "hlukPrace-protokol",
  "hlukPrace-rizika",
  "hlukPrace-stavba",
  "hlukPrace-zmena",
  "hoste",
  "ippcKontrola",
  "ippcNove",
  "ippcZmena",
  "iso-kontrola",
  "iso-nova",
  "iso-overit",
  "iso-protokol",
  "iso-rizika",
  "iso-stavba",
  "iso-zmena",
  "jinyFaktor",
  "kategorieDva-bezny",
  "kategorieDva-chybi",
  "kategorieDva-overit",
  "kategorieDva-zkusebni",
  "kategorieJine",
  "kategorieNova-bezi",
  "kategorieNova-bezny",
  "kategorieNova-overit",
  "kategorieNova-priprava",
  "kategorieNova-zkusebni",
  "kategorieSoubeh-kontrola",
  "kategorieSoubeh-nova",
  "kategorieSoubeh-overit",
  "kategorieSoubeh-protokol",
  "kategorieSoubeh-rizika",
  "kategorieSoubeh-stavba",
  "kategorieSoubeh-zmena",
  "kategorieTri-bezny",
  "kategorieTri-chybi",
  "kategorieTri-overit",
  "kategorieTri-zkusebni",
  "kategorieZmena-bezny",
  "kategorieZmena-doba",
  "kategorieZmena-overit",
  "kategorieZmena-technologie",
  "kategorieZmena-zkusebni",
  "klima",
  "kolaudaceHluk",
  "kolaudaceKlima",
  "kolaudaceMereni",
  "kolaudaceNevim",
  "kolaudacePrace",
  "kolaudaceSvetlo",
  "kolaudaceVzduch",
  "konstrukce",
  "kontrolaCizp",
  "konzultace",
  "kotel",
  "kovy",
  "lakovna",
  "limitVyduchu",
  "list-etiketa",
  "list-novy",
  "list-prijem",
  "list-revize",
  "mereni-plan",
  "mereni-porucha",
  "mereni-posun",
  "mereni-protokol",
  "mereni-vysledky",
  "mimoSeznam",
  "natura",
  "nejasnaEvidence",
  "neznamKod",
  "novyZdroj",
  "obe-neznamy",
  "obe-nizky",
  "obe-vysoky",
  "oboji-kontrola",
  "oboji-nova",
  "oboji-overit",
  "oboji-protokol",
  "oboji-rizika",
  "oboji-stavba",
  "oboji-zmena",
  "ochrana",
  "oprava",
  "ostatni",
  "otevreni",
  "overeniEts",
  "oznameni",
  "parametrZdroje",
  "podPrahem",
  "poplatek-neznamy",
  "poplatek-nizky",
  "poplatek-vysoky",
  "posouzeni-kontrola",
  "posouzeni-nova",
  "posouzeni-overit",
  "posouzeni-protokol",
  "posouzeni-rizika",
  "posouzeni-stavba",
  "posouzeni-zmena",
  "posudek",
  "prach-kontrola",
  "prach-nova",
  "prach-overit",
  "prach-protokol",
  "prach-rizika",
  "prach-stavba",
  "prach-zmena",
  "prestavba",
  "prevzeti",
  "priloha",
  "priprava",
  "pristupIspop",
  "protokolPrace",
  "provozniPodminky",
  "prvni-bezny",
  "prvni-overit",
  "prvni-zkusebni",
  "rad-aktualizace",
  "rad-potreba",
  "rad-prvni",
  "rizikovaDva",
  "rozptylZadani",
  "rozptylZakon",
  "rozsahPovoleni",
  "ruce-kontrola",
  "ruce-nova",
  "ruce-overit",
  "ruce-protokol",
  "ruce-rizika",
  "ruce-stavba",
  "ruce-zmena",
  "skoleni",
  "spe",
  "spe26",
  "stanoviste-kontrola",
  "stanoviste-nova",
  "stanoviste-overit",
  "stanoviste-protokol",
  "stanoviste-rizika",
  "stanoviste-stavba",
  "stanoviste-zmena",
  "stavbaHluk",
  "stridani-kontrola",
  "stridani-nova",
  "stridani-overit",
  "stridani-protokol",
  "stridani-rizika",
  "stridani-stavba",
  "stridani-zmena",
  "subHluk",
  "subRozptyl",
  "susarna",
  "svetlo",
  "svetloNavrh",
  "svetloVenku",
  "telo-kontrola",
  "telo-nova",
  "telo-overit",
  "telo-protokol",
  "telo-rizika",
  "telo-stavba",
  "telo-zmena",
  "teploBez-kontrola",
  "teploBez-nova",
  "teploBez-overit",
  "teploBez-rizika",
  "teploBez-stavba",
  "teploBez-zmena",
  "teploProtokol-kontrola",
  "teploProtokol-nova",
  "teploProtokol-overit",
  "teploProtokol-rizika",
  "teploProtokol-stavba",
  "teploProtokol-zmena",
  "teploTeplomer-kontrola",
  "teploTeplomer-nova",
  "teploTeplomer-overit",
  "teploTeplomer-rizika",
  "teploTeplomer-stavba",
  "teploTeplomer-zmena",
  "teploVenkovniProtokol-kontrola",
  "teploVenkovniProtokol-nova",
  "teploVenkovniProtokol-overit",
  "teploVenkovniProtokol-rizika",
  "teploVenkovniProtokol-stavba",
  "teploVenkovniProtokol-zmena",
  "teploVenku-kontrola",
  "teploVenku-nova",
  "teploVenku-overit",
  "teploVenku-rizika",
  "teploVenku-stavba",
  "teploVenku-zmena",
  "teploZmena-bezny",
  "teploZmena-doba",
  "teploZmena-overit",
  "teploZmena-technologie",
  "teploZmena-zkusebni",
  "terminZdroje",
  "uzemiAno",
  "vojensky",
  "vypary-kontrola",
  "vypary-nova",
  "vypary-overit",
  "vypary-protokol",
  "vypary-rizika",
  "vypary-stavba",
  "vypary-zmena",
  "vysvetleniHluk",
  "vysvetleniPrace",
  "zadani",
  "zamestnanec",
  "zjisteni",
  "zkusebni",
  "zmenaZdroje"
]);
const coverage = new Set();
// The Czech copy spells out category numbers; the other two locales use digits.
const normalizedSource = s => s.replace(/první kategorie/gi, "1 kategorie")
  .replace(/druhá kategorie/gi, "2 kategorie").replace(/třetí nebo čtvrtou kategorii/gi, "3 nebo 4 kategorii");
const numbers = s => (s.replaceAll(",", ".").match(/\d+(?:\.\d+)?/g) || []);
// A matching numeral is not sufficient. A missed qualifier changes the
// threshold or deadline even when all other tokens still agree.
const qualifiers = [
  [/nejméně|alespoň/iu, /at least/iu, /mindestens/iu],
  [/méně než/iu, /less than|under |below/iu, /unter |weniger als/iu],
  [/neprodleně|bezodkladně/iu, /without delay|immediately/iu, /unverzüglich/iu],
  [/pracovní(?:ch)? (?:dn|den)/iu, /working day/iu, /Arbeitstag/iu],
  [/kalendářních dn/iu, /calendar days/iu, /Kalendertag/iu],
  [/nejpozději/iu, /latest|no later/iu, /spätestens/iu]
];
function checkMeaning(source, text, index) {
  for (const [cs, en, de] of qualifiers) {
    if (cs.test(source)) assert.match(text, index ? de : en, source);
  }
  assert.deepEqual(text.match(/F_OVZ_\w+/g), source.match(/F_OVZ_\w+/g), source);
}
// Guard particularly easy-to-mistranslate terms in draft compliance answers.
const conditions = require("../src/lib/i18n/duty-guide/conditions.json");
const fs = require("node:fs");
const origins = require("./lib/duty-translation-origins.json");
const originals = new Set();
for (const [file, entries] of Object.entries(origins)) {
  const contents = fs.readFileSync(path.resolve(__dirname, "..", file), "utf8").replace(/\s+/gu, " ");
  for (const source of entries) {
    assert.ok(contents.includes(source), "Review changed Czech text in " + file + ": " + source);
    originals.add(source);
  }
}
assert.deepEqual(originals, new Set(Object.keys(conditions)), "Every conditional translation needs a source");
for (const [source, translations] of Object.entries(conditions)) {
  assert.equal(translations.length, 2, source);
  for (const [i, translation] of translations.entries()) {
    assert.ok(translation.trim(), source);
    assert.deepEqual(numbers(translation), numbers(source), source);
    checkMeaning(source, translation, i);
    if (/příkon/iu.test(source)) {
      assert.match(translation, i ? /Feuerungswärmeleistung|Leistungsaufnahme/u : /\binput(s)?\b/i, source);
    }
    if (/výjimk/iu.test(source)) {
      assert.match(translation, i ? /Ausnahm/u : /exempt|except/i, source);
    }
    if (/neprodleně/iu.test(source)) {
      assert.match(translation, i ? /unverzüglich/iu : /without delay|immediately/i, source);
    }
  }
}
let visits = 0, leaves = 0;
const shape = items => items.map(item => [item.next, !!item.followUp?.returnLabel, item.followUp && shape(item.followUp.items)]);
function distinct(items, locale, id) {
  assert.equal(new Set(items.map(o => o.label)).size, items.length, locale + " duplicate labels at " + id);
  for (const item of items) if (item.followUp) distinct(item.followUp.items, locale, id);
}
const dutyCopy = require("../src/lib/i18n/duty-guide/duties.json");
const usedDuties = new Set(), variants = new Set(), allCopy = new Set(), missingCopy = new Set();
function inspectResult(result, id) {
  variants.add(JSON.stringify(result));
  for (const [field, value] of Object.entries(result)) {
    if (["service", "sources", "airGuide"].includes(field) || value == null) continue;
    if (field === "authorityIndex") {
      assert.equal(result.context[value][0], "Výzva úřadu", id);
      continue;
    }
    if (field === "workplaceExample") {
      assert.match(value.factor, /^[a-zA-Z]+$/, id);
      assert.ok(result.context[value.index]?.[1], id);
      continue;
    }
    for (const text of [value].flat(3)) {
      assert.equal(typeof text, "string", id + ": unexpected field " + field);
      allCopy.add(text);
      const translated = pairFor(text, field);
      if (!translated) missingCopy.add(text);
      else {
        assert.equal(translated.length, 2, text);
        for (const [i, s] of translated.entries()) {
          checkMeaning(text, s, i);
          assert.ok(s.trim());
          assert.deepEqual(numbers(s), numbers(text), text);
        }
      }
      if (field !== "duties" && field !== "dutiesTitle") continue;
      usedDuties.add(text);
      const pair = dutyCopy[text];
      assert.ok(pair?.length === 2, id + ": untranslated duty " + text);
      pair.forEach((s, i) => {
        assert.ok(s.trim(), id);
        assert.deepEqual(numbers(s), numbers(text), id + ": " + text);
        assert.deepEqual(s.match(/F_OVZ_\w+/g), text.match(/F_OVZ_\w+/g), id);
        if (/neprodleně|bezodkladně/iu.test(text)) assert.match(s, i ? /unverzüglich/iu : /without delay/i, id);
        if (/nejméně|alespoň/iu.test(text)) assert.match(s, i ? /mindestens/iu : /at least/i, id);
      });
    }
  }
}
function visit(route, date) {
  const [day, planning] = date.split(" → ");
  const hash = [...(planning ? [planning] : []), ...route].join("/");
  const state = resolveGuide(hash, day), id = route.at(-1) ?? "start";
  assert.equal(state.planning, !!planning);
  assert.ok(!state.invalid && route.length < 26, date + " " + route.join("/"));
  if (state.result) {
    terminals.add(id);
    inspectResult(state.result, id);
    if (coveredIds.has(id)) {
      const fields = ["answer", "rule", "dutiesTitle", "duties", "context", "action", "docs", "offer", "enquiry", "contactLabel"];
      // Only neutral intake and design advice may omit legal sources.
      if (!state.result.sources.length) {
        assert.ok(["zadani", "svetloNavrh", "konzultace"].includes(id), id + ": missing regulatory source");
        assert.ok(!state.result.duties?.length, id + ": legal duties without a source");
      }
      const refs = state.result.sources.map(key => {
        const href = sourceHref(key, state.canPlan && state.year2027 && !state.annualResult);
        assert.equal(new URL(href).protocol, "https:", key);
        assert.ok(sources[key].label.trim(), key);
        return { label: sources[key].label, href };
      });
      review[date][route.join("/")] = locales.map(lang => {
        const outcome = localizeGuidance(lang, state.result);
        assert.equal(outcome.service, state.result.service);
        assert.equal(outcome.airGuide, state.result.airGuide);
        assert.deepEqual(outcome.sources, state.result.sources);
        assert.equal(outcome.duties?.length, state.result.duties?.length);
        assert.equal(outcome.context?.length, state.result.context?.length);
        const presented = state.preparationOnly ? outcome : customerGuidance(lang, state.path, outcome);
        if (lang !== "cs" && !state.preparationOnly && !state.limited) {
          const view = intlStep(lang, hash, day);
          assert.deepEqual(view.outcome, presented, lang + " " + hash);
          assert.deepEqual(view.citations.map(({ label, href }) => ({ label, href })), refs);
          const contact = new URL(view.contactPath, "https://www.naturchem.cz");
          assert.equal(contact.hash, "#poptavkovy-formular");
          assert.deepEqual([...contact.searchParams.keys()], presented.service ? ["service"] : []);
          if (presented.service) {
            const selected = readContactUrlPrefill(contact.search).initialServices;
            assert.deepEqual(selected, [routing[presented.service][1]], lang + " " + hash);
          }
        }
        for (const key of ["sources", "duties", "service", "enquiry", "contactLabel"])
          assert.deepEqual(presented[key], outcome[key], lang + " " + hash);
        const figures = result => [result.answer, result.action, result.rule, result.offer, result.docs,
          ...(result.context ?? []).flat()].join(" ").match(/\d+(?:[.,]\d+)?/g) ?? [];
        const shown = figures(presented);
        for (const figure of figures(outcome))
          assert.ok(shown.includes(figure), lang + " " + hash + " missing " + figure);
        if (outcome.authorityIndex !== undefined)
          assert.ok(presented.context?.length && presented.docs, hash);
        assert.ok(presented.action && presented.rule && presented.offer && presented.docs, hash);
        for (const [label,body] of presented.context ?? []) assert.ok(label && body, hash);
        return {
          title: presented.title, refs,
          help: fields.flatMap(field => {
            const value = presented[field];
            if (field === "duties" || field === "context") return (value || []).map(([title, detail]) =>
              title + ": " + detail);
            return value;
          }).filter(Boolean).join("\n\n"),
          menu: []
        };
      });
      coverage.add(id);
    }
    leaves++;
    return;
  }
  visits++;
  const { question } = state;
  const items = choiceMenu(id, question.options);
  const assistance = route.length ? helpFor(route) : "";
  const translations = locales.map(lang => {
    const tx = text => {
      if (!text) return "";
      strings.add(text);
      const value = guideText(lang, text);
      assert.deepEqual(numbers(value), numbers(lang === "cs" ? text : normalizedSource(text)), lang + " " + text);
      if (lang !== "cs") checkMeaning(text, value, lang === "de" ? 1 : 0);
      return value;
    };
    const menu = localizeGuideMenu(lang, items);
    if (lang !== "cs" && !state.limited) {
      const step = intlStep(lang, hash, day);
      assert.deepEqual(step.items, menu, lang + " " + hash);
      assert.equal(step.question.title, tx(question.title), lang + " " + hash);
    }
    assert.deepEqual(shape(menu), shape(items), "Changed destination: " + id);
    distinct(menu, lang, id);
    for (const item of [...items, ...question.options]) {
      tx(item.label); tx(item.note);
      if (item.followUp) { tx(item.followUp.title); tx(item.followUp.returnLabel); }
    }
    return { title: tx(question.title), help: tx(question.help), assistance: tx(assistance), menu };
  });
  const key = route.join("/");
  review[date][key] = translations;
  for (const option of question.options) {
    if (option.next !== "zdroj") visit([...route, option.next], date);
  }
}
for (const date of dates) {
  review[date] = {};
  visit([], date);
}
assert.deepEqual(coverage, coveredIds);
// A new route can reuse existing wording. Counting unique strings alone would
// then pass even though the destination is missing from the review preview.
assert.deepEqual(coverage, terminals, "Every reachable result must be reviewed, including shared answers.");
const [current, planned] = dates;
let reportingPaths = 0;
for (const [route, localized] of Object.entries(review[planned])) {
  if (route.split("/").includes("rocni") && localized[0].refs) {
    assert.deepEqual(localized, review[current][route], "Planning changed annual filing: " + route);
    reportingPaths++;
  }
}
assert.ok(reportingPaths > 0, "Annual filing paths were not tested");
assert.deepEqual(usedDuties, new Set(Object.keys(dutyCopy)));
const stats = { locales, dates, visits, coveredResultIds: coverage.size, leaves,
  distinctTerminalIds: terminals.size, strings: strings.size, resultVariants: variants.size,
  dutyTexts: usedDuties.size, resultTexts: allCopy.size, missingResultTexts: missingCopy.size };
if (require.main === module) console.log(stats);
if (process.argv.includes("--release")) {
  assert.equal(missingCopy.size, 0, "Incomplete translations: do not publish the guide.");
}
module.exports = { review, dates, stats };
