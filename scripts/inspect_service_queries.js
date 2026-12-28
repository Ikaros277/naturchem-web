#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */
"use strict";
// Local read-only inspection. No issue, e-mail, scheduled run or change to the website.
// node scripts/inspect_service_queries.js [28|56|84]
const lib = require("./lib/monitoring");
const services = require("../monitoring/service-queries-cs.json");
const regions = ["jihočeský kraj", "jižní čechy", "české budějovice", "praha", "plzeň", "jihlava"];
const normalize = value => value.trim().replace(/\s+/g, " ").toLocaleLowerCase("cs");

function summarize(rows) {
  const values = new Map(rows.map(row => [normalize(row.keys[0]), row]));
  const counts = { top10: 0, outside: 0, missing: 0 };
  for (const [main] of Object.values(services)) {
    const row = values.get(normalize(main));
    if (!row?.impressions || !(row.position > 0)) counts.missing++;
    else if (row.position <= 10) counts.top10++;
    else counts.outside++;
  }
  return { counts, values };
}

// Keep page-level impressions separate: more than one URL may be shown per search.
function report(data) {
  const before = summarize(data.before);
  const now = summarize(data.now);
  const stat = row => row?.impressions && row.position > 0
    ? row.clicks + "/" + row.impressions + "/" + row.position.toFixed(1) + (row.impressions < 20 ? "*" : "")
    : "—";
  const lines = ["Průměrná pozice hlavních dotazů: do 10 / nad 10 / bez dat",
    [before, now].map(s => Object.values(s.counts).join(" / ")).join(" → "),
    "Kliknutí/zobrazení/pozice dříve → nyní. * méně než 20 zobrazení; — chybí data.",
    "M = mobil, PC = počítač v novějším období. URL řazeny podle zobrazení, ✓ = cílový detail."];
  for (const [slug, phrases] of Object.entries(services)) {
    const path = "/sluzby/" + slug + "/";
    lines.push("\n" + path);
    const targets = new Set(phrases.map(normalize));
    for (const phrase of targets) {
      const row = now.values.get(phrase);
      const old = before.values.get(phrase);
      if (!old && !row && phrase !== normalize(phrases[0])) continue;
      const on = type => stat(data.devices.find(r => normalize(r.keys[0]) === phrase && r.keys[1].toUpperCase() === type));
      const pages = data.pages.filter(r => normalize(r.keys[0]) === phrase)
        .sort((a,b) => b.impressions - a.impressions).slice(0, 4)
        .map(r => {
          const url = new URL(r.keys[1]).pathname;
          return (url === path ? "✓ " : "") + url + " " + stat(r);
        });
      lines.push("  " + phrase + ": " + stat(old) + " → " + stat(row) + " | M " + on("MOBILE") + " PC " + on("DESKTOP"));
      if (pages.length) lines.push("    " + pages.join(" · "));
    }
    for (const region of regions) {
      for (const phrase of targets) {
        for (const local of [phrase + " " + region, region + " " + phrase]) {
          if (before.values.has(local) || now.values.has(local)) {
            lines.push("  Místní dotaz " + local + ": " + stat(before.values.get(local)) + " → " + stat(now.values.get(local)));
          }
        }
      }
    }
  }
  return lines.join("\n");
}

async function inspect() {
  const length = Number(process.argv[2] ?? "28");
  if (![28, 56, 84].includes(length)) throw new Error("Zvolte 28, 56 nebo 84 dní.");
  if (!process.env.GSC_SERVICE_ACCOUNT_JSON) throw new Error("Chybí místní přístup do Search Console; žádná data nebyla načtena.");
  const token = await lib.getAccessToken(JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON));
  const { current, previous } = lib.reportWindows(new Date(), 3, length);
  const local = "(" + regions.join("|") + ")";
  const phrases = Object.values(services).flat().map(normalize);
  const match = "(?i)^(" + local + " )?(" + phrases.join("|") + ")( " + local + ")?$";
  const read = (range, dimensions) => lib.searchAnalytics(token, process.env.GSC_PROPERTY || "sc-domain:naturchem.cz", {
    ...range, type: "web", dataState: "final", dimensions, rowLimit: 25000,
    dimensionFilterGroups: [{ filters: [
      { dimension: "country", operator: "equals", expression: "cze" },
      { dimension: "query", operator: "includingRegex", expression: match }
    ] }]
  });
  const [before, now, devices, pages] = await Promise.all([
    read(previous, ["query"]), read(current, ["query"]),
    read(current, ["query", "device"]), read(current, ["query", "page"])
  ]);
  console.log("Česko, web, " + previous.startDate + " – " + previous.endDate + " / " + current.startDate + " – " + current.endDate);
  console.log(report({ before, now, devices, pages }));
}

if (require.main === module) inspect().catch(() => {
  console.error("Zprávu nelze načíst. Ověřte přístup do Search Console a délku období (28, 56 nebo 84 dní).");
  process.exitCode = 1;
});
module.exports = { summarize, report };
