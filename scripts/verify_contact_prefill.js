/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..");
const moduleCache = new Map();

function resolveTypeScriptModule(specifier, parentFile) {
  let candidate;

  if (specifier.startsWith("@/")) {
    candidate = path.join(projectRoot, "src", specifier.slice(2));
  } else if (specifier.startsWith("./") || specifier.startsWith("../")) {
    candidate = path.resolve(path.dirname(parentFile), specifier);
  } else {
    return null;
  }

  for (const extension of ["", ".ts", ".tsx"]) {
    const filePath = `${candidate}${extension}`;
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return filePath;
  }

  return null;
}

function loadTypeScriptModule(filePath) {
  const resolvedPath = path.resolve(filePath);
  if (moduleCache.has(resolvedPath)) return moduleCache.get(resolvedPath).exports;

  const source = fs.readFileSync(resolvedPath, "utf8");
  const output = ts.transpileModule(source, {
    fileName: resolvedPath,
    compilerOptions: {
      esModuleInterop: true,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020
    }
  }).outputText;
  const loadedModule = { exports: {} };
  moduleCache.set(resolvedPath, loadedModule);

  const localRequire = (specifier) => {
    const localPath = resolveTypeScriptModule(specifier, resolvedPath);
    return localPath ? loadTypeScriptModule(localPath) : require(specifier);
  };
  const execute = new Function(
    "require",
    "module",
    "exports",
    "__filename",
    "__dirname",
    output
  );
  execute(localRequire, loadedModule, loadedModule.exports, resolvedPath, path.dirname(resolvedPath));

  return loadedModule.exports;
}

const { readContactUrlPrefill } = loadTypeScriptModule(
  path.join(projectRoot, "src", "lib", "contact-url-prefill.ts")
);
const { contactCategoryUrl, contactUrl } = loadTypeScriptModule(
  path.join(projectRoot, "src", "lib", "contact-url.ts")
);
const {
  getPriorityContactServiceChoices,
  includeInitialContactServiceChoices
} = loadTypeScriptModule(
  path.join(projectRoot, "src", "lib", "i18n", "contact-inquiry-i18n.ts")
);

for (const [label, expected, category] of [
  ["Měření hluku", "Měření hluku a akustika", "mereni"],
  ["Hlukové studie", "Hlukové studie", "studie"],
  ["Pracovní prostředí", "Měření pracovního prostředí", "mereni"],
  ["Povolení provozu", "Povolení provozu zdroje", "eia"]
]) {
  const prefill = readContactUrlPrefill("?service=" + encodeURIComponent(label));
  assert.deepEqual(prefill.initialServices, [expected], label);
  assert.equal(prefill.initialCategory, category);
  assert.equal(prefill.initialMessage, "");
  const choices = includeInitialContactServiceChoices("cs", getPriorityContactServiceChoices("cs"), prefill.initialServices);
  assert.equal(choices.filter(choice => choice.value === expected).length, 1);
}
for (const language of ["", "-en", "-de"]) {
  const data = loadTypeScriptModule(path.join(projectRoot, "src/lib/dedicated-service-pages" + language + ".ts"));
  const catalog = data.dedicatedServicePages ?? data.dedicatedServicePagesEn ?? data.dedicatedServicePagesDe;
  for (const [slug, expected, category] of [
    ["vypocty-osvetleni", "Výpočty osvětlení", "studie"],
    ["modelove-vypocty", "Modelové výpočty", "studie"],
    ["imisni-dopady", "Imisní a hlukové dopady záměrů", "studie"],
    ["povoleni-provozu", "Povolení provozu zdroje", "eia"],
    ["technicke-prilohy", "Technické přílohy pro investory", "eia"]
  ]) {
    const target = new URL(contactUrl(catalog[slug].contactService), "https://www.naturchem.cz");
    const result = readContactUrlPrefill(target.search);
    assert.deepEqual(result.initialServices, [expected], slug + language);
    assert.equal(result.initialCategory, category);
  }
}

const combined = readContactUrlPrefill(new URLSearchParams({
  service: "Měření hluku",
  services: "Měření hluku a akustika, Pracovní prostředí",
  message: "Nová hala"
}).toString());
assert.deepEqual(combined.initialServices, ["Měření hluku a akustika", "Měření pracovního prostředí"]);
assert.equal(combined.initialMessage, "Nová hala");
const exactBrief = "Kotelna A+B, 50% výkonu, označení %20";
const exactUrl = new URL(contactUrl("Měření emisí", exactBrief), "https://www.naturchem.cz");
assert.equal(readContactUrlPrefill(exactUrl.search).initialMessage, exactBrief);
assert.deepEqual(readContactUrlPrefill("?service=constructor&sector=toString").initialServices, []);
assert.deepEqual(readContactUrlPrefill("?service=Lakovny").initialServices, ["Měření emisí", "Měření pracovního prostředí"]);
assert.deepEqual(readContactUrlPrefill("?service=Hluk").initialServices, []);

const operatingRules = readContactUrlPrefill(
  "?service=Provozn%C3%AD%20%C5%99%C3%A1dy"
);
assert.deepEqual(operatingRules.initialServices, ["Provozní řády"]);
assert.equal(operatingRules.initialCategory, "studie");
assert.equal(operatingRules.initialMessage, "");

const eia = readContactUrlPrefill(
  "?service=EIA%20a%20ozn%C3%A1men%C3%AD%20z%C3%A1m%C4%9Bru"
);
assert.deepEqual(eia.initialServices, ["EIA a oznámení záměru"]);
assert.equal(eia.initialCategory, "eia");
assert.equal(eia.initialMessage, "");

const visibleEiaChoices = includeInitialContactServiceChoices(
  "cs",
  getPriorityContactServiceChoices("cs"),
  eia.initialServices
);
assert.equal(visibleEiaChoices[0].value, "EIA a oznámení záměru");
assert.equal(visibleEiaChoices[0].label, "EIA a oznámení záměru");
assert.equal(
  visibleEiaChoices.filter((choice) => choice.value === "EIA a oznámení záměru").length,
  1
);
assert.equal(
  includeInitialContactServiceChoices(
    "en",
    getPriorityContactServiceChoices("en"),
    eia.initialServices
  )[0].label,
  "EIA and notification of intent"
);
assert.equal(
  includeInitialContactServiceChoices(
    "de",
    getPriorityContactServiceChoices("de"),
    eia.initialServices
  )[0].label,
  "UVP und Projektanzeige in Tschechien"
);

const coldStress = readContactUrlPrefill(
  "?service=M%C4%9B%C5%99en%C3%AD%20tepeln%C3%A9%20a%20chladov%C3%A9%20z%C3%A1t%C4%9B%C5%BEe"
);
assert.deepEqual(coldStress.initialServices, ["Měření tepelné a chladové zátěže"]);
assert.equal(coldStress.initialCategory, "mereni");
assert.equal(
  includeInitialContactServiceChoices(
    "en",
    getPriorityContactServiceChoices("en"),
    coldStress.initialServices
  )[0].label,
  "Heat and cold stress measurement"
);
assert.equal(
  includeInitialContactServiceChoices(
    "de",
    getPriorityContactServiceChoices("de"),
    coldStress.initialServices
  )[0].label,
  "Messung von Wärme- und Kältebelastung"
);

const productMessage = "Poptávka přístroje: FID detektor";
const productUrl = contactCategoryUrl("pristroj", productMessage);
const parsedProductUrl = new URL(productUrl, "https://www.naturchem.cz");
assert.equal(parsedProductUrl.pathname, "/kontakt");
assert.equal(parsedProductUrl.searchParams.get("category"), "pristroj");
assert.equal(parsedProductUrl.searchParams.get("message"), productMessage);
assert.equal(parsedProductUrl.hash, "#poptavkovy-formular");

const productPrefill = readContactUrlPrefill(parsedProductUrl.search);
assert.deepEqual(productPrefill.initialServices, []);
assert.equal(productPrefill.initialCategory, "pristroj");
assert.equal(productPrefill.initialMessage, productMessage);

const cappedMessage = readContactUrlPrefill(`?message=${"x".repeat(1200)}`);
assert.equal(cappedMessage.initialMessage.length, 1000);

console.log("PASS contact URL prefill checks");
