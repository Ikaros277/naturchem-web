/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("node:path");
const fs = require("node:fs");
// Reuse publication rules outside Next's server cache. Never include draft previews.
process.env.NODE_ENV = "production";
const load = require("./lib/load-typescript")({ "next/cache": { unstable_cache: fn => fn } });
async function generate() {
  const entries = await load(path.resolve("src/app/sitemap.ts")).default();
  const paths = new Set(entries.map(entry => new URL(entry.url).pathname));
  for (const locale of ["", "/en", "/de"]) {
    for (const slug of ["ochrana-osobnich-udaju", "zasady-cookies", "redakce"]) paths.add(locale + "/" + slug + "/");
  }
  const allowed = [...paths].filter(p => !/^\/(?:en\/|de\/)?(?:kontakt|dotaznik-spokojenosti|admin|api|jihocesky-kraj|nastroje\/(?!jak-cist-merici-protokol\/$).+)(?:\/|$)/.test(p));
  if (!allowed.includes("/") || allowed.length < 50) throw Error("Incomplete public page list");
  fs.writeFileSync("src/lib/clarity-paths.json", JSON.stringify(allowed.sort(), null, 2) + "\n");
  console.log("Clarity public pages:", allowed.length);
}
generate().catch(error => { console.error(error); process.exitCode = 1; });
