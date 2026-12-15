/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const load = require("./lib/load-typescript.js")();
const { buildAirDuties, nextDutyQuestion, normalizeAirAmount } = load(path.resolve(__dirname, "../src/lib/air-operator-rules.ts"));
const { annexSourceCodes, annexSourceRows, annexRowsFor, annexRowsInSector, sourceSectors, knownSourceCode } = load(path.resolve(__dirname, "../src/lib/air-source-codes.ts"));
const { airSources, normalizeAirDate, dryGrindingDustLimit } = load(path.resolve(__dirname, "../src/lib/air-regulation-sources.ts"));
const { evaluateEligibility, eligibilityQuestion, annexEligibilityRules, rowKey } = load(path.resolve(__dirname, "../src/lib/air-annex-eligibility.ts"));
const { decreeReferencesFor } = load(path.resolve(__dirname, "../src/lib/air-decree-crosswalk.ts"));
const { unlistedSourceDuties } = load(path.resolve(__dirname, "../src/lib/air-unlisted-source.ts"));
const { arrangeAirReport, airEnquiryLink } = load(path.resolve(__dirname, "../src/lib/air-duty-report.ts"));

const DATE = "2026-11-21";
const fixture = (code, amount, other = {}) => ({ code, amount, label: "Synthetic verified case", basis: "screening", ...other });
const running = { stage: "running", permit: "standard", controlProcess: "no" };
const combustion = { ...running, fuel: "gas", use: "ordinary", hours500: "over", age: "newer", abatement: "none", parameterInterval: "no" };
const paint = { ...running, outlet: "yes", solvents: "ordinary", periodicMethod: "default", abatement: "carbon", monitorPermit: "specified", parameterInterval: "no",
  solventUse: "yes", tocTreatment: "yes", tocFlow: "9000", monitorFan: "no" };
const box = (source, answers, id, date = DATE) => {
  const value = buildAirDuties(source, answers, date).find(item => item.id === id);
  assert.ok(value, id);
  return value;
};

assert.equal(annexSourceCodes.size, 160);
const booth = fixture("9.8", 2_000_000, { basis: "permit" });
const boothLink = new URL(airEnquiryLink(booth.code), "https://www.naturchem.cz");
assert.equal(boothLink.pathname, "/kontakt/");
assert.equal(boothLink.hash, "#poptavkovy-formular");
assert.deepEqual([...boothLink.searchParams.keys()], ["service", "message"]);
assert.ok(boothLink.searchParams.get("message").includes("9.8"));
const havePermit = box(booth, { ...running, permit: "unknown" }, "classification");
assert.equal(havePermit.items.length, 3);
assert.match(havePermit.items[0].text, /rozpouštědel/);
assert.match(box(booth, paint, "records").schedule.at(-1).when, /31. března/);
assert.match(box(booth, paint, "notification").schedule[2].task, /autorizovaná osoba/);
assert.equal(box(booth, { ...paint, periodicMethod: "calc" }, "notification").schedule, undefined);
assert.equal(box(fixture("8"), running, "records").schedule, undefined);
assert.equal(annexSourceRows.length, 173);
assert.equal(sourceSectors.length, 13);
assert.equal(sourceSectors.flatMap(x => annexRowsInSector(x.id)).length, 173);
assert.deepEqual(annexRowsFor("6.8")[0].slice(2), ["X", "", "X"]);
assert.equal(knownSourceCode("6. 8."), "6.8");
assert.deepEqual(annexRowsFor("1.1").map(row => row.slice(2)), [["X", "gas", ""], ["X", "X", "X"]]);
assert.deepEqual(annexRowsFor("13")[0].slice(2), ["type", "type", "type"]);
assert.equal(knownSourceCode(" 9.11. "), "9.11");
assert.equal(knownSourceCode("8."), "8");
assert.equal(knownSourceCode("4.6.7"), "4.6.7");
assert.equal(knownSourceCode("13"), "13");
assert.equal(knownSourceCode("5.12"), undefined);
assert.equal(knownSourceCode("1.01"), undefined);
assert.equal(normalizeAirAmount("0,6", 6), "600000");
assert.equal(normalizeAirAmount("5,000001", 6), "5000001");
assert.equal(normalizeAirAmount("1 500", 3), "1500000");
assert.equal(normalizeAirAmount("-500", 3), undefined);
assert.equal(normalizeAirAmount("0,0000001", 6), undefined);
assert.equal(normalizeAirAmount("1 500", 0), "1500");
assert.equal(normalizeAirAmount("1,1", 0), undefined);
assert.equal(normalizeAirDate("2028-02-29"), "2028-02-29");
assert.equal(normalizeAirDate("2027-02-29"), undefined);
assert.equal(normalizeAirDate("2027-11-31"), undefined);
assert.equal(normalizeAirDate("2028-1-1"), undefined);
assert.equal(normalizeAirDate("31.12.2027"), undefined);
assert.equal(dryGrindingDustLimit("2027-12-31"), 50);
assert.equal(dryGrindingDustLimit("2028-01-01"), 20);

const smallBoiler = fixture("1.1", 800_000, { gasBoiler: true });
assert.match(box(smallBoiler, combustion, "periodic").headline, /výpočtem/);
assert.match(box(smallBoiler, combustion, "initial").text, /4 měsíců/);
assert.match(box(smallBoiler, { ...combustion, hours500: "within" }, "limits").text, /2\.1\.2/);
assert.match(box(smallBoiler, combustion, "limits").headline, /100 mg\/m³ · CO 50/);
assert.match(box(fixture("1.1", 1_200_000), combustion, "periodic").headline, /3 kalendářní roky/);
assert.match(box(fixture("1.1", 1_200_000), { ...combustion, age: "older" }, "limits").text, /3\.1\.2/);
assert.match(box(fixture("1.1", 5_000_001), combustion, "periodic").headline, /za kalendářní rok/);
assert.equal(box(fixture("1.1", 1_000_000), combustion, "periodic").state, "review");
assert.match(box(fixture("1.1", 300_000), combustion, "limits").headline, /300 kW/);
assert.equal(box(fixture("1.1", 50_000_000), combustion, "limits").state, "review");

const engine = fixture("1.2", 1_200_000);
const reserve = { ...combustion, fuel: "diesel", use: "reserve", hours300: "under", hours500: "within" };
assert.match(box(engine, reserve, "periodic").headline, /§ 6 odst\. 8/);
assert.match(box(engine, reserve, "initial").headline, /povolené zálohy/);
assert.equal(box(engine, reserve, "limits").state, "permit");
assert.equal(box(engine, { ...reserve, hours300: "exact" }, "limits").state, "review");
assert.equal(box(engine, { ...reserve, permit: "unknown" }, "periodic").state, "review");
assert.equal(box(engine, { ...reserve, use: "backupUnknown" }, "periodic").state, "review");
assert.match(box(engine, { ...combustion, fuel: "diesel" }, "limits").headline, /400 mg\/m³ · CO 450/);

assert.match(box(fixture("9.8", 800_000), paint, "limits").headline, /100 mg\/m³/);
assert.match(box(fixture("9.8", 800_000), paint, "periodic").headline, /3 kalendářní roky/);
assert.match(box(fixture("9.8", 4_999_999), paint, "monitor").headline, /pod hranicí 5 t/);
assert.match(box(fixture("9.8", 5_000_000), paint, "monitor").headline, /hmotnost nebo odezva detektoru VOC/);
assert.match(box(fixture("9.8", 5_000_000), paint, "periodic").headline, /3 kalendářní roky/);
assert.match(box(fixture("9.8", 5_000_001), paint, "limits").headline, /50 mg\/m³ · VOCF 20 %/);
assert.match(box(fixture("9.8", 5_000_001), paint, "periodic").headline, /za kalendářní rok/);
assert.match(box(fixture("9.8", 80_000_000), { ...paint, tocFlow: "10000" }, "periodic").headline, /za kalendářní rok/);
assert.match(box(fixture("9.8", 80_000_000), { ...paint, tocFlow: "10001" }, "periodic").headline, /^Kontinuální měření TOC$/);
assert.match(box(fixture("9.8", 80_000_000), { ...paint, stage: "new", permit: "missing", targetDate: DATE, tocFlow: "12000" }, "periodic").headline, /^Kontinuální měření TOC$/);
assert.equal(box(fixture("9.8", 80_000_000), { ...paint, tocFlow: "unknown" }, "periodic").state, "review");
assert.equal(nextDutyQuestion(fixture("9.8", 80_000_000), { ...paint, tocFlow: undefined }).field, "tocFlow");
assert.match(box(fixture("9.8", 5_000_000), { ...paint, monitorFan: "yes", fanFlow: "no" }, "monitor").items[0].text, /zaznamenávejte také příkon/);
assert.match(box(fixture("9.8", 5_000_000), { ...paint, monitorFan: "yes", fanFlow: "yes" }, "monitor").items[0].text, /uplatní výjimka/);
assert.match(box(fixture("9.8", 5_000_001), { ...paint, parameterInterval: "yes" }, "periodic").text, /bod 11/);
assert.equal(box(fixture("9.8", 5_000_001), { ...paint, parameterInterval: "unknown" }, "periodic").state, "review");
assert.equal(nextDutyQuestion(fixture("9.8", 5_000_001), { ...paint, parameterInterval: undefined }).field, "parameterInterval");
assert.equal(box(fixture("9.8", 800_000), { ...paint, solvents: "unknown" }, "limits").state, "review");
assert.equal(box(fixture("9.8", 800_000), { ...paint, outlet: "no" }, "periodic").state, "review");
assert.equal(box(fixture("9.8", 800_000), { ...paint, periodicMethod: "calc" }, "periodic").state, "permit");
assert.equal(box(fixture("9.9", 200_000_000), paint, "limits").headline.endsWith("20 %"), true);
assert.equal(box(fixture("9.9", 200_000_001), paint, "limits").headline.endsWith("15 %"), true);
const cleaning = { ...paint, cleaningMix: "over30" };
assert.equal(box(fixture("9.6", 2_000_000), cleaning, "limits").state, "permit");
assert.match(box(fixture("9.6", 2_000_001), cleaning, "limits").headline, /75 mg/);
assert.match(box(fixture("9.6", 10_000_000), cleaning, "limits").headline, /20 %/);
assert.match(box(fixture("9.6", 10_000_001), cleaning, "limits").headline, /15 %/);
assert.equal(box(fixture("9.6", 10_000_001), { ...cleaning, cleaningMix: "within30" }, "limits").state, "permit");
const composite = { ...paint, compositeFinish: "yes", compositeSolventAmount: "5000000", compositeDustOutlet: "separate", compositeDustMethod: "default" };
assert.match(box(fixture("9.19", 5_000_000), composite, "limits").headline, /VOCE 180 kg\/t · TZL 3/);
assert.match(box(fixture("9.19", 5_000_001), composite, "limits").headline, /VOCE 140/);
assert.match(box(fixture("9.19", 25_000_000), { ...composite, compositeSolventAmount: "20000000" }, "periodic").headline, /3 kalendářní roky/);
assert.match(box(fixture("9.19", 25_000_000), { ...composite, compositeSolventAmount: "20000001" }, "periodic").headline, /za kalendářní rok/);
assert.match(box(fixture("9.19", 25_000_000), { ...composite, compositeSolventAmount: "600000" }, "periodic").headline, /3 kalendářní roky/);
assert.match(box(fixture("9.19", 25_000_000), { ...composite, compositeSolventAmount: "599999" }, "periodic").headline, /za kalendářní rok/);
assert.equal(box(fixture("9.19", 25_000_000), { ...composite, compositeSolventAmount: "unknown" }, "periodic").state, "review");
assert.match(box(fixture("9.19", 200_000_000), composite, "limits").headline, /VOCE 100/);
assert.match(box(fixture("9.19", 200_000_001), composite, "limits").headline, /VOCE 80/);
assert.match(box(fixture("9.19", 20_000_000), { ...composite, compositeSolventAmount: "4999999" }, "monitor").headline, /pod hranicí 5 t/);
assert.match(box(fixture("9.19", 20_000_000), composite, "monitor").headline, /odezva detektoru/);
assert.equal(nextDutyQuestion(fixture("9.19", 20_000_000), { ...composite, compositeSolventAmount: undefined }).field, "compositeSolventAmount");
assert.equal(nextDutyQuestion(fixture("9.19", 20_000_000), { ...composite, compositeDustOutlet: undefined }).field, "compositeDustOutlet");
assert.equal(nextDutyQuestion(fixture("9.19", 20_000_000), { ...composite, compositeDustMethod: undefined }).field, "compositeDustMethod");
const selectedScope = (source, a, id) => {
  const result = box(source, a, "limits").scopes?.find(item => item.id === id);
  assert.ok(result, id);
  return result;
};
const compSource = fixture("9.19", 25_000_000);
const compContinuous = { ...composite, tocFlow: "12000", periodicMethod: undefined };
assert.equal(nextDutyQuestion(compSource, compContinuous), undefined);
assert.match(selectedScope(compSource, compContinuous, "compositeToc").method, /^Kontinuální měření TOC/);
assert.match(selectedScope(compSource, compContinuous, "compositeVoc").limit, /^100 kg\/t/);
assert.match(selectedScope(compSource, compContinuous, "compositeDust").method, /jednou za 3 kalendářní roky/);
assert.match(selectedScope(compSource, { ...compContinuous, compositeSolventAmount: "20500000" }, "compositeDust").method, /jednou za kalendářní rok/);
assert.match(selectedScope(compSource, { ...compContinuous, compositeDustMethod: "continuous" }, "compositeDust").method, /kontinuální měření TZL/);
assert.equal(selectedScope(compSource, { ...compContinuous, compositeDustMethod: "unknown" }, "compositeDust").state, "review");
assert.equal(selectedScope(compSource, { ...compContinuous, compositeDustOutlet: "other" }, "compositeDust").state, "review");
assert.match(selectedScope(compSource, { ...composite, outlet: "unknown" }, "compositeDust").limit, /3 mg\/m³/);
assert.equal(selectedScope(compSource, { ...composite, outlet: "unknown" }, "compositeToc").state, "review");
assert.equal(box(compSource, { ...composite, compositeFinish: "no" }, "limits").scopes.some(item => item.id === "compositeDust"), false);
assert.equal(box(compSource, { ...composite, permit: "unknown" }, "limits").scopes, undefined);
assert.equal(box(compSource, { ...composite, permit: "integrated" }, "limits").scopes, undefined);
assert.match(selectedScope(fixture("9.8", 6_000_000), paint, "fugitive").detail, /Interval měření TOC zde neplatí/);
assert.equal(selectedScope(fixture("9.9", 6_000_000), paint, "tocDrying").limit, "50 mg/m³");
assert.equal(selectedScope(fixture("9.9", 6_000_000), paint, "tocCoating").limit, "75 mg/m³");
assert.equal(box(fixture("9.11", 9_999_999), { ...running, outlet: "yes", heat: "yes" }, "limits").state, "review");
assert.match(box(fixture("9.11", 10_000_000), { ...running, outlet: "yes", heat: "yes" }, "limits").headline, /TOC 50/);

assert.equal(box(fixture("4.13", 100_000), { ...running, outlet: "yes", metalProcess: "wet" }, "limits").state, "review");
assert.match(box(fixture("4.13", 100_000), { ...running, outlet: "yes", metalProcess: "dry" }, "limits").headline, /TZL 50/);
assert.equal(box(fixture("4.14", 1_000_000), { ...running, outlet: "yes", metalProcess: "resistance" }, "periodic").state, "review");
assert.match(box(fixture("4.14", 1_000_000), { ...running, outlet: "yes", metalProcess: "non-resistance" }, "periodic").headline, /výpočtem/);
const wood = { ...running, outlet: "yes", metalProcess: "wood-sand", abatement: "fabric", monitorPermit: "specified", sideOutlet: "no", monitorFan: "no" };
assert.match(box(fixture("7.7", 1_500_000), wood, "limits").headline, /TZL 5/);
assert.match(box(fixture("7.7", 1_500_000), wood, "monitor").text, /povinnost nepřetržitého/);
assert.match(box(fixture("7.7", 1_499_999), wood, "monitor").headline, /individuální podmínky/);
assert.match(box(fixture("7.7", 1_500_000), { ...wood, metalProcess: "wood-dry" }, "limits").headline, /TOC 250/);
assert.match(box(fixture("7.7", 1_500_000), { ...wood, sideOutlet: "yes", sideEmission: "yes" }, "monitor").headline, /Výjimka pro zadaný vedlejší výduch/);
assert.equal(box(fixture("7.7", 1_500_000), { ...wood, sideOutlet: "yes", sideEmission: "no" }, "monitor").state, "rule");
assert.match(box(fixture("7.7", 1_500_000), { ...wood, monitorFan: "yes", fanFlow: "no", fanRecordedExemption: "yes" }, "monitor").items[0].text, /uplatní výjimka/);
const livestock = box(fixture("8"), running, "records");
assert.equal(livestock.state, "rule");
assert.match(livestock.text, /odst\. 4.*písm\. a\) a e\)/);
assert.ok(livestock.sources.includes("lawLivestock"));
assert.equal(box(fixture("2.1", undefined, { basis: "permit" }), running, "limits").state, "review");
assert.match(box(fixture("5.11"), running, "periodic").headline, /výpočtem/);
assert.match(box(fixture("5.14"), { ...running, asphaltVariant: "plant", outlet: "yes", parameterInterval: "no" }, "limits").headline, /20 · NOₓ 400 · CO 600/);
assert.equal(box(fixture("5.14"), { ...running, asphaltVariant: "mixer", outlet: "yes" }, "limits").state, "permit");
assert.equal(box(fixture("1.1", 320_000, { aggregate: true }), combustion, "limits").state, "review");
assert.equal(box(fixture("1.1", 320_000, { aggregate: true }), combustion, "periodic").state, "review");
const newPlant = { stage: "new", permit: "missing", targetDate: DATE };
const study = (s, a) => box(s, a, "application").items.find(x => x.label.startsWith("Rozptylová")).text;
const operation = (s, a) => box(s, a, "application").items[0].text;
const minDistance = (s, a) => box(s, a, "application").items.find(x => x.label.startsWith("Minimální"))?.text;
assert.match(study(fixture("1.1", 5_000_000, { gasBoiler: true }), newPlant), /výjimku.*místním podmínkám/);
assert.doesNotMatch(study(fixture("1.1", 5_000_001, { gasBoiler: true }), newPlant), /výjimku podle/);
assert.match(study(fixture("1.2", 5_000_000), { ...reserve, stage: "new", targetDate: DATE, hours300: "exact" }), /výjimku.*místním podmínkám/);
assert.match(study(fixture("1.2", 5_000_000), { ...reserve, stage: "new", targetDate: DATE, hours300: "over" }), /prověřte rozptylovou studii/);
assert.match(operation(fixture("1.1", 5_000_000), running), /označený není/);
assert.match(operation(fixture("1.1", 5_000_001), running), /součástí povolení/);
assert.match(operation(fixture("4.12", undefined, { basis: "permit" }), running), /varianta či kapacita/);
assert.equal(nextDutyQuestion(fixture("4.12", undefined, { basis: "permit" }), running).field, "annexVariant");
assert.match(operation(fixture("4.12", undefined, { basis: "permit" }), { ...running, annexVariant: "1" }), /součástí povolení/);
assert.match(operation(fixture("13"), running), /relevantní/);
assert.match(minDistance(fixture("6.8"), newPlant), /200 m/);
assert.match(minDistance(fixture("5.14"), { ...newPlant, asphaltVariant: "plant" }), /400 m/);
assert.match(minDistance(fixture("5.14"), { ...newPlant, asphaltVariant: "other" }), /jen pro obalovnu/);
assert.match(minDistance(fixture("9.8"), { stage: "change", targetDate: DATE, changeEffect: "increase", permit: "standard" }), /změně povolení již povoleného zdroje.*5 minimální vzdálenosti neuplatní/);
assert.match(minDistance(fixture("2.2"), { ...newPlant, distanceScope: "no" }), /nepoužije/);
assert.match(minDistance(fixture("2.2"), { ...newPlant, distanceScope: "yes" }), /300 m/);
assert.equal(nextDutyQuestion(fixture("6.5"), newPlant).field, "annexVariant");
assert.equal(nextDutyQuestion(fixture("6.5"), { ...newPlant, annexVariant: "0" }).field, "distanceScope");
assert.equal(box(fixture("2.2", undefined, { basis: "candidate" }), newPlant, "classification").state, "review");
assert.match(box(fixture("2.1"), { ...running, permit: "integrated", permitMethod: "continuous" }, "periodic").headline, /Kontinuální/);
for (const code of ["2.1", "2.10"]) {
  assert.match(box(fixture(code), newPlant, "initial").headline, /3 měsíce/);
  assert.doesNotMatch(box(fixture(code), newPlant, "initial").text, /4 měsíc/);
  assert.match(box(fixture(code), { ...running, wasteAge: "first", wasteException: "hf" }, "periodic").items[0].text, /čtyřikrát/);
  assert.match(box(fixture(code), { ...running, wasteAge: "later", wasteException: "none" }, "periodic").items[0].text, /Dvakrát/);
}
const bigGas = { ...combustion, individualCombustion: "yes", backupLarge: "no", largeFuel: "yes" };
assert.match(box(fixture("1.1", 50_000_000), bigGas, "periodic").headline, /velkého spalovacího zdroje/);
assert.doesNotMatch(box(fixture("1.1", 70_000_000), { ...bigGas, backupLarge: "yes", largeHours: "yes" }, "periodic").headline, /Kontinuální/);
assert.match(box(fixture("1.1", 100_000_000), { ...bigGas, backupLarge: "yes", largeHours: "yes" }, "periodic").headline, /Kontinuální/);
assert.match(box(fixture("1.1", 100_000_000), { ...bigGas, individualCombustion: "no", largeAggregation: "included" }, "periodic").text, /potvrzené skupiny/);
assert.equal(box(fixture("1.1", 100_000_000), { ...bigGas, individualCombustion: "no", largeAggregation: "excluded" }, "periodic").state, "review");
assert.match(box(fixture("5.1.2"), { ...running, cementProcess: "yes", continuousPollutant: "nox", continuousFlow: "15001" }, "periodic").headline, /Kontinuální/);
assert.equal(box(fixture("5.1.2"), { ...running, cementProcess: "yes", continuousPollutant: "nox", continuousFlow: "15000" }, "periodic").state, "review");
assert.match(box(fixture("6.22"), running, "periodic").headline, /oxidu titaničitého/);
assert.match(box(fixture("4.4"), { ...running, controlProcess: "yes", continuousPollutant: "co", continuousFlow: "50000001" }, "periodic").headline, /Kontinuální/);

assert.match(box(fixture("9.1", 15_000_000), paint, "limits").headline, /50 mg\/m³/);
assert.match(box(fixture("9.1", 15_000_001), paint, "limits").headline, /20 mg\/m³ · VOCF 30/);
assert.match(box(fixture("9.1", 15_000_000), paint, "periodic").headline, /3 kalendářní roky/);
assert.match(box(fixture("9.3", 30_000_000), { ...paint, printingMode: "screen" }, "limits").headline, /25 %/);
assert.match(box(fixture("9.3", 30_000_001), { ...paint, printingMode: "screen" }, "limits").headline, /20 %/);
assert.equal(box(fixture("9.3", 15_000_001), paint, "limits").state, "review");
assert.match(box(fixture("9.7", 100_000), paint, "limits").headline, /20 g\/kg/);
assert.match(box(fixture("9.7", 100_000), paint, "periodic").headline, /výpočtem/);
assert.match(box(fixture("9.15", 5_000_001), { ...paint, wireSize: "yes" }, "limits").headline, /10 g\/kg/);
assert.match(box(fixture("9.15", 5_000_001), { ...paint, wireSize: "no" }, "limits").headline, /5 g\/kg/);
assert.match(box(fixture("9.16", 200_000_001), { ...paint, recoveredSolvents: "yes" }, "limits").headline, /100 mg\/m³ · VOCF 15/);
assert.equal(box(fixture("9.17", 10_000_000), { ...paint, creosote: "yes" }, "limits").state, "review");
assert.match(box(fixture("9.17", 200_000_001), { ...paint, creosote: "no" }, "limits").headline, /35 %/);
assert.match(box(fixture("9.18", 5_000_001), { ...paint, laminateCut: "yes" }, "limits").headline, /30 g\/m².*3 mg\/m³/);
assert.match(box(fixture("9.20", 1_000_000_001), paint, "limits").headline, /VOCF 3 %/);
assert.equal(box(fixture("9.21", 5_000_000), paint, "limits").state, "permit");
assert.match(box(fixture("9.22", 50_000_001), { ...paint, recoveredSolvents: "no" }, "limits").headline, /TOC 20/);
assert.match(box(fixture("9.23", 15_000_001), { ...paint, recoveredSolvents: "yes" }, "limits").headline, /TOC 150/);
assert.match(box(fixture("9.24", 10_000_001), { ...paint, oilProduct: "soya" }, "limits").headline, /0,8 kg\/t/);

const candidate = (key) => {
  const annexRow = annexSourceRows.findIndex((_, index) => rowKey(index) === key);
  assert.ok(annexRow >= 0, key);
  return fixture(annexSourceRows[annexRow][0], undefined, { basis: "candidate", annexRow });
};
const screening = { eligibilityScope: "single" };
assert.equal(box(candidate("5.11"), { ...running, ...screening, "eligibility:dailyVolume": "25000" }, "periodic").headline,
  box(fixture("5.11", 25_000), running, "periodic").headline);
assert.match(box(candidate("5.11"), { ...newPlant, ...screening, "eligibility:dailyVolume": "25000", controlProcess: "no" }, "periodic").text, /výpočtem/);
assert.deepEqual(buildAirDuties(candidate("5.11"), { ...running, ...screening, "eligibility:dailyVolume": "24999" }, DATE).map(x => x.id), ["classification"]);
assert.equal(eligibilityQuestion(candidate("4.13"), screening).field, "eligibility:electric");
assert.equal(evaluateEligibility(candidate("4.13"), { ...screening, "eligibility:electric": "80000" }).status, "outside");
assert.deepEqual(buildAirDuties(candidate("4.13"), { ...paint, ...screening, "eligibility:electric": "80000", metalProcess: "dry" }, DATE).map(x => x.id), ["classification"]);
assert.match(box(candidate("4.13"), { ...running, ...screening, "eligibility:electric": "100000", metalProcess: "dry", outlet: "yes" }, "limits").headline, /50 mg/);
assert.equal(evaluateEligibility(candidate("4.14"), { ...screening, "eligibility:electric": "999999" }).status, "outside");
assert.equal(evaluateEligibility(candidate("4.14"), { ...screening, "eligibility:electric": "1000000" }).status, "confirmed");
assert.equal(eligibilityQuestion(candidate("6.25"), { ...screening, "eligibility:storage": "999999", "eligibility:annualTurnover": "unknown" }).field, "eligibility:annualHandling");
assert.equal(evaluateEligibility(candidate("6.25"), { ...screening, "eligibility:storage": "999999", "eligibility:annualTurnover": "unknown", "eligibility:annualHandling": "10000000" }).status, "confirmed");
assert.equal(evaluateEligibility(candidate("2.2"), { ...screening, "eligibility:dailyIntake": "9000000", "eligibility:landfillMass": "unknown" }).status, "unknown");
assert.equal(evaluateEligibility(candidate("11.8"), { ...screening, eligibilityOtherCode: "clear", "eligibility:legalEmissions": "400000" }).status, "outside");
assert.equal(evaluateEligibility(candidate("11.8"), { ...screening, eligibilityOtherCode: "clear", "eligibility:legalEmissions": "400001" }).status, "confirmed");
assert.equal(evaluateEligibility(candidate("7.11:2"), { ...screening, "eligibility:dailyMass": "10000000" }).status, "overlap");
assert.equal(evaluateEligibility(candidate("9.10"), { ...screening, eligibilityVariant: "new", "eligibility:solvent": "15000000" }).status, "overlap");
assert.equal(evaluateEligibility(candidate("13"), { ...screening, eligibilityOtherCode: "clear", eligibilityVariant: "requested" }).status, "confirmed");
assert.equal(evaluateEligibility(candidate("13"), { ...screening, eligibilityOtherCode: "clear", eligibilityVariant: "no" }).status, "outside");
assert.equal(evaluateEligibility(candidate("4.12:1"), { ...screening, eligibilityVariant: "noBath" }).status, "confirmed");
assert.equal(Object.keys(annexEligibilityRules).length, 80);
const missingNumeric = annexSourceRows.flatMap(([code, description], index) =>
  /\d+\s+(?:MW|kW|kg|t|tun|m[²³]|hl|ekvivalentních obyvatel)(?:\b|\s)/u.test(description) &&
  !["9.5", "9.10"].includes(code) && !annexEligibilityRules[rowKey(index)] ? [code] : []);
assert.deepEqual(missingNumeric, []);
assert.ok(decreeReferencesFor("9.12").caution);
assert.ok(decreeReferencesFor("4.13").links.some(x => x.href.endsWith("#pril_8-bod_8-bod_3")));
// Annex 8: check the scope of the limit before applying § 3(3), (6) or (7).
const annex8 = { ...running, annex8Basis: "decree", parameterInterval: "no" };
const periodFor = (code, answers = annex8, source = fixture(code)) => box(source, answers, "periodic");
assert.equal(nextDutyQuestion(fixture("5.6"), running).field, "annex8Basis");
assert.equal(nextDutyQuestion(fixture("5.6"), annex8).field, "annex8GlassCapacity");
assert.equal(periodFor("5.6").state, "review");
assert.match(periodFor("5.6", { ...annex8, annex8GlassCapacity: normalizeAirAmount("50", 6) }).headline, /výpočtem/);
assert.match(periodFor("5.6", { ...annex8, annex8GlassCapacity: normalizeAirAmount("50,000001", 6) }).headline, /3 kalendářní roky/);
assert.match(box(fixture("5.6"), { ...annex8, annex8GlassCapacity: "50000000" }, "limits").headline, /^HF 5 mg\/m³$/);
assert.equal(box(fixture("5.6"), { ...annex8, continuousPollutant: "chlorine" }, "limits").state, "review");
assert.equal(box(fixture("5.6"), { ...annex8, stage: "running", permit: "missing" }, "limits").state, "review");
const permitOnlyGlass = periodFor("5.6", { ...running, annex8Basis: "permitOnly" });
assert.equal(permitOnlyGlass.state, "permit");
assert.match(permitOnlyGlass.text, /§ 3 odst. 7/);
assert.equal(periodFor("5.6", { ...newPlant, controlProcess: "no", annex8Basis: "permitOnly" }).state, "review");
assert.match(periodFor("5.3", { ...annex8, annex8GlassCapacity: "150000000" }).headline, /3 kalendářní roky/);
assert.match(periodFor("5.3", { ...annex8, annex8GlassCapacity: "150000001" }).headline, /za kalendářní rok/);
assert.equal(nextDutyQuestion(fixture("4.5", 2_000_000), annex8).field, "annex8ThermalOutput");
assert.equal(periodFor("4.5", annex8, fixture("4.5", 2_000_000)).state, "review");
assert.match(periodFor("4.5", { ...annex8, annex8ThermalOutput: "1000000" }).headline, /3 kalendářní roky/);
assert.match(periodFor("4.5", { ...annex8, annex8ThermalOutput: "5000000" }).headline, /3 kalendářní roky/);
assert.match(periodFor("4.5", { ...annex8, annex8ThermalOutput: "5000001" }).headline, /za kalendářní rok/);
assert.match(periodFor("4.6.2", { ...annex8, annex8ThermalOutput: "300000" }).headline, /3 kalendářní roky/);
assert.match(periodFor("4.12", { ...annex8, annexVariant: "0" }).headline, /3 kalendářní roky/);
assert.match(periodFor("4.12", { ...annex8, annexVariant: "1" }).headline, /za kalendářní rok/);
assert.equal(periodFor("4.12").state, "review");
for (const code of ["2.5", "3.2", "4.6.1", "4.8.1", "6.11", "7.17"])
  assert.match(periodFor(code).headline, /výpočtem/, code);
for (const code of ["3.3", "5.1.1", "5.5"])
  assert.match(periodFor(code, { ...annex8, cementProcess: "no" }).headline, /3 kalendářní roky/, code);
assert.equal(periodFor("6.11", { ...annex8, controlProcess: "yes", continuousPollutant: "chlorine", continuousFlow: "4000001" }).headline.startsWith("Kontinuální"), true);
assert.equal(periodFor("6.11", { ...annex8, controlProcess: "yes", continuousPollutant: "dust", continuousFlow: "1000000" }).state, "review");
assert.equal(periodFor("5.6", { ...annex8, permit: "integrated", permitMethod: "spot" }).state, "permit");
assert.equal(periodFor("2.5", annex8, fixture("2.5", undefined, { aggregate: true })).state, "review");
for (const [code, label] of [["2.5", "TOC 50"], ["3.2", "NOₓ 400"], ["3.3", "TZL 20"], ["6.11", "Cl₂ 3"]]) {
  assert.equal(box(fixture(code), running, "limits").state, "review");
  assert.ok(box(fixture(code), annex8, "limits").headline.includes(label), code);
}
// A confirmed Annex 2 code says nothing about unknown permit conditions.
const uncheckedPaint = fixture("9.8", 4_000_000);
const unread = { ...paint, permit: "unknown" };
assert.equal(box(uncheckedPaint, unread, "periodic").state, "review");
assert.equal(box(uncheckedPaint, unread, "limits").state, "review");
assert.equal(box(uncheckedPaint, unread, "monitor").state, "review");
assert.equal(box(uncheckedPaint, { ...unread, tocFlow: "12000" }, "periodic").statutoryContinuous, true);
const noPermit = { ...paint, permit: "missing" };
const stopped = buildAirDuties(uncheckedPaint, noPermit, DATE);
assert.equal(stopped[0].id, "permitNext");
assert.equal(stopped.find(x => x.id === "limits").state, "review");
assert.ok(!stopped.some(x => ["periodic", "monitor", "records", "notification"].includes(x.id)));
assert.equal(box(uncheckedPaint, { ...noPermit, tocFlow: "12000" }, "periodic").statutoryContinuous, true);
assert.equal(nextDutyQuestion(fixture("5.6"), { stage: "change" }).field, "permitPresence");
assert.equal(nextDutyQuestion(fixture("5.6"), { stage: "change", permitPresence: "yes" }).field, "permit");
assert.equal(nextDutyQuestion(fixture("5.6"), { stage: "change", permitPresence: "yes", permit: "standard" }).field, "targetDate");
assert.equal(nextDutyQuestion(fixture("5.6"), { stage: "change", permitPresence: "yes", permit: "standard", targetDate: DATE }).field, "changeEffect");
assert.equal(nextDutyQuestion(fixture("5.6"), { stage: "change", permitPresence: "no" }), undefined);
assert.equal(nextDutyQuestion(fixture("5.6"), { stage: "change", permit: "missing" }), undefined);
const projectGas = buildAirDuties(smallBoiler, { ...combustion, ...newPlant }, DATE);
assert.equal(projectGas[0].id, "permitNext");
assert.match(projectGas.find(x => x.id === "limits").headline, /100 mg\/m³/);
assert.match(projectGas.find(x => x.id === "limits").text, /podkladech k žádosti/);
assert.ok(!projectGas.some(x => x.state === "permit"));
for (const targetDate of ["2027-01-01", "unknown", "2026-02-30", undefined]) {
  const deferred = { ...newPlant, targetDate };
  const after = buildAirDuties(fixture("2.10"), deferred, DATE);
  assert.deepEqual(after.map(x => x.id), ["permitNext", "version"]);
  assert.ok(after[0].sources.includes("decreeLatest"));
  assert.match(after[0].items[1].text, /jiné nebo neznámé datum/);
}
assert.equal(nextDutyQuestion(smallBoiler, { stage: "new", permitPresence: "no" }).field, "targetDate");
for (const permit of ["standard", "specific", "integrated", "unknown"]) for (const stage of ["new", "change"]) {
  assert.equal(nextDutyQuestion(smallBoiler, { stage, permit }).date, true);
  for (const targetDate of ["unknown", "2026-02-30", "2027-01-01"])
    assert.deepEqual(buildAirDuties(smallBoiler, { ...combustion, stage, permit, targetDate }, DATE).map(x => x.id), ["version"]);
}
const dryProject = { ...newPlant, controlProcess: "no", metalProcess: "dry", outlet: "yes" };
const dryGrinder = fixture("4.13", 100_000);
assert.equal(nextDutyQuestion(dryGrinder, dryProject), undefined);
assert.match(box(dryGrinder, dryProject, "periodic").headline, /výpočtem/);
assert.match(box(dryGrinder, dryProject, "monitor").text, /při výpočtu/i);
for (const permit of ["missing", "standard"]) for (const [targetDate, value] of [["2027-01-01", 50], ["2027-12-31", 50], ["2028-01-01", 20]]) {
  const forecast = { ...dryProject, targetDate, permit };
  assert.equal(nextDutyQuestion(dryGrinder, { ...forecast, metalProcess: undefined, outlet: undefined }).field, "metalProcess");
  assert.equal(nextDutyQuestion(dryGrinder, { ...forecast, outlet: undefined }).field, "outlet");
  assert.match(box(dryGrinder, forecast, "limits").headline, new RegExp("TZL " + value + " mg"));
  assert.ok(!buildAirDuties(dryGrinder, forecast, DATE).some(x => x.id === "periodic"));
  assert.ok(!buildAirDuties(dryGrinder, { ...forecast, metalProcess: "wet" }, DATE).some(x => x.id === "limits"));
  assert.ok(!buildAirDuties(dryGrinder, { ...forecast, outlet: "unknown" }, DATE).some(x => x.id === "limits"));
  assert.ok(!buildAirDuties({ ...dryGrinder, aggregate: true }, forecast, DATE).some(x => x.id === "limits"));
  assert.ok(!buildAirDuties({ ...dryGrinder, amount: 99999 }, forecast, DATE).some(x => x.id === "limits"));
}
const dryWood = fixture("7.7", 1_500_000);
const dryWoodProject = { ...dryProject, metalProcess: "wood-sand" };
const dustQuestion = nextDutyQuestion(dryWood, dryWoodProject);
assert.equal(dustQuestion.field, "abatement");
assert.deepEqual(dustQuestion.options.map(x => x.value), ["none", "fabric", "electrostatic", "liquidDust", "dustLevel", "multiple", "unknown"]);
const unsupportedCode = fixture("2.10", undefined, { basis: "permit" });
assert.deepEqual(buildAirDuties(unsupportedCode, newPlant, DATE).map(x => x.id), ["permitNext", "limits"]);
assert.deepEqual(buildAirDuties(unsupportedCode, { stage: "running", permit: "unconfirmed" }, DATE).map(x => x.id), ["permitNext", "limits"]);
assert.deepEqual(buildAirDuties(unsupportedCode, { stage: "running", permit: "unknown" }, DATE).map(x => x.id), ["classification"]);
assert.equal(nextDutyQuestion(fixture("1.1"), { ...running, permit: "unknown" }).field, "amount");
assert.equal(box(fixture("4.12"), { ...annex8, annexVariant: "unknown" }, "limits").state, "review");
assert.equal(box(fixture("4.12"), { ...annex8, annexVariant: "unknown" }, "periodic").state, "review");
assert.equal(periodFor("5.3", { ...annex8, annex8GlassCapacity: "150000001", parameterInterval: "unknown" }).state, "review");

const spot = box(fixture("1.1", 55_000_000), { ...running, largeFuel: "no" }, "specialSpot");
assert.ok(spot.sources.includes("lawAnnex4Spot") && spot.sources.includes("decreeAnnex4Spot"));
assert.match(spot.items[1].text, /uhlí.*rtuť.*jednou za kalendářní rok/);
assert.ok(!buildAirDuties(fixture("1.1", 55_000_000, { gasBoiler: true }), combustion, DATE).some(x => x.id === "specialSpot"));
assert.ok(!buildAirDuties(fixture("1.1", 49_999_999), running, DATE).some(x => x.id === "specialSpot"));
assert.match(box(fixture("5.1.2"), running, "specialSpot").text, /nad 500 t\/den/);
assert.match(box(fixture("4.3.2"), running, "specialSpot").text, /nad 2,5 t\/h/);
const largeSpot = box(fixture("1.2", 50_000_000), { ...running, individualCombustion: "no" }, "periodic");
assert.ok(largeSpot.sources.includes("decreeLargeSpot"));
assert.match(largeSpot.items[0].text, /dvakrát za kalendářní rok.*nejméně jednou za 6 měsíců.*nejdříve po 3 měsících/);

const model = arrangeAirReport(buildAirDuties(fixture("5.6"), { ...annex8, annex8GlassCapacity: "50000000" }, DATE), "running");
assert.equal(model.lead.id, "periodic");
assert.match(model.lead.headline, /výpočtem/);
assert.ok(!model.findings.some(x => x.state !== "rule") && model.findings.some(x => x.id === "limits"));
assert.deepEqual(arrangeAirReport(buildAirDuties(smallBoiler, combustion, "2027-01-01"), "running").unresolved, []);
assert.ok(unlistedSourceDuties(false, DATE, "solidWater", 10_000, "no").some(x => x.items?.some(i => /tři roky/.test(i.text))));
assert.ok(!unlistedSourceDuties(false, DATE, "solidWater", 9999, "no").some(x => x.items?.some(i => /tři roky/.test(i.text))));
assert.ok(unlistedSourceDuties(false, DATE, "solidWater", 300_000, "yes").some(x => x.id === "solid" && !x.items.some(y => /přílohy č\. 11/.test(y.text))));
assert.equal(box(smallBoiler, combustion, "limits", "2026-12-31").state, "rule");
assert.deepEqual(buildAirDuties(smallBoiler, combustion, "2027-01-01").map(x => x.id), ["version"]);

// Exercise every known code and every catalogue row across varying answers.
let seed = 97513;
const select = (length) => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) % length);
const allSources = [...[...annexSourceCodes].map(code => fixture(code, undefined, { basis: "permit" })),
  ...annexSourceRows.map((row, index) => fixture(row[0], undefined, { basis: "candidate", annexRow: index }))];
for (const source of allSources) {
  const code = source.code;
  for (let scenario = 0; scenario < 12; scenario++) {
    const a = {};
    let step;
    let questions = 0;
    while ((step = nextDutyQuestion(source, a))) {
      assert.ok(++questions <= 29, "question cycle: " + code);
      assert.equal(a[step.field], undefined, "question repeated: " + step.field);
      if (step.options) assert.equal(new Set(step.options.map(x => x.value)).size, step.options.length, "duplicate option: " + step.field);
      a[step.field] = step.date ? [DATE, "2026-12-31", "2027-01-01", "2028-01-01", "unknown"][select(5)] :
        step.units ? (["unknown", "299999", "5000000", "1500000", "800000", "1200000"][select(6)])
        : step.options[select(step.options.length)].value;
    }
    const report = buildAirDuties(source, a, DATE);
    assert.equal(new Set(report.map(x => x.id)).size, report.length);
    assert.ok(report.length === (report.some(x => x.id === "specialSpot") ? 9 : 8) ||
      ["permitNext", "version"].includes(report[0].id) || report[0].id === "classification" && report.length === 1);
    assert.ok(report.every(x => x.sources.length && x.sources.every(ref => airSources[ref]?.href.startsWith("https://"))));
    const grouped = arrangeAirReport(report, a.stage);
    assert.equal(new Set([grouped.lead, ...grouped.findings, ...grouped.unresolved, ...grouped.other]).size, report.length);
    assert.ok(grouped.findings.every(x => x.state === "rule") && grouped.unresolved.every(x => x.state !== "rule"));
    assert.ok(decreeReferencesFor(code).links.every(link => link.href.startsWith("https://e-sbirka.gov.cz/sb/2012/415/2026-07-01")));
  }
}

// Every code × every permit state × every source phase in both entry modes.
// The oracle covers contextual instructions, not the validity of an actual permit.
const forbiddenWhenAbsent = /(?:ve výroku (?:vydaného|platného) rozhodnutí|porovnejte (?:je )?s (?:platným )?povolením|(?:ověřte|hledejte|zkontrolujte) [^.!?]{0,45} v (?:platném )?povolení|podle vámi uvedeného povolení)/iu;
const permitQuestions = new Set(["changeEffect", "parameterInterval", "permitMethod", "periodicMethod", "monitorPermit", "monitorMeasured", "wasteException"]);
const stages = ["new", "running", "change", "unknown"];
const permits = ["missing", "unconfirmed", "unknown", "standard", "specific", "integrated"];
let contexts = 0;
let checkedProjects = 0;
for (const source of allSources) for (const stage of stages) for (const permit of permits) {
  const a = { stage, permit };
  const noExisting = permit === "missing" || permit === "unconfirmed";
  let step;
  let count = 0;
  while ((step = nextDutyQuestion(source, a))) {
    assert.ok(++count <= 29 && a[step.field] === undefined, "context loop " + source.code + " " + step.field);
    if (noExisting) {
      assert.ok(!permitQuestions.has(step.field), source.code + " " + stage + " " + step.field);
      for (const value of [step.title, step.help, ...(step.options?.map(x => x.label) ?? [])])
        assert.doesNotMatch(value, forbiddenWhenAbsent, source.code + " " + stage + " " + step.field);
    }
    if (step.field.startsWith("eligibility:")) {
      const threshold = annexEligibilityRules[rowKey(source.annexRow)]?.find(x => "eligibility:" + x[0] === step.field);
      const value = threshold ? (threshold[1] ?? (threshold[3] ? threshold[3] / 2 : 0)) : .6;
      a[step.field] = String(Math.round(value * 10 ** step.units[0].decimals) + (threshold?.[2] === "gt" ? 1 : 0));
    } else if (step.date) a[step.field] = DATE;
    else if (step.field === "eligibilityVariant" && source.code === "13") a[step.field] = "requested";
    else if (step.field === "controlProcess" || step.field === "tocTreatment") a[step.field] = "no";
    else a[step.field] = step.units ? "800000" : step.options[0].value;
  }
  const report = buildAirDuties(source, a, DATE);
  const grouped = arrangeAirReport(report, stage);
  if (stage !== "running" || noExisting || permit === "unknown" || source.code === "8" || source.aggregate)
    assert.ok(!report.some(item => item.schedule), source.code + " " + stage + " " + permit);
  assert.equal(new Set([grouped.lead, ...grouped.findings, ...grouped.unresolved, ...grouped.other]).size, report.length);
  if (noExisting && report[0].id !== "classification") {
    assert.equal(grouped.lead.id, "permitNext", source.code);
    assert.ok(!report.some(x => x.state === "permit"), source.code);
    if (source.basis === "permit") assert.deepEqual(report.map(x => x.id), ["permitNext", "limits"], source.code);
    for (const item of report) for (const value of [item.headline, item.text, item.brief ?? "", ...(item.items?.map(x => x.text) ?? [])])
      assert.doesNotMatch(value, forbiddenWhenAbsent, source.code + " " + stage + " " + item.id);
    if (stage === "new" && source.basis === "candidate" && permit === "missing") checkedProjects++;
  }
  contexts++;
}
assert.ok(checkedProjects >= 165, "eligible catalogue rows tested as proposals: " + checkedProjects);
console.log("PASS operator guide: 173 legal rows, 160 codes, " + (allSources.length * 12) + " adaptive paths and " + contexts + " permit/phase checks; no existing-document assumptions in unpermitted branches");
