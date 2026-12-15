/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const createLoader = require("./lib/load-typescript.js");
const { assessSource, getSourceQuantity, sourceFamilies, sourceRules } = createLoader()(
  path.resolve(__dirname, "../src/lib/stationary-source-guide.ts")
);

const date = "2026-11-21";
const read = (value, unit, unknown = false) => ({ value, unit, unknown });
const answer = (family, technology, quantity) => ({ family, technology, scope: "single", quantity });
const classify = (family, technology, value, unit) => assessSource(answer(family, technology, read(value, unit)), date);
const evaluated = [
  ["combustion", "gas-boiler", "299,999", "300", "kW", "1.1"],
  ["combustion", "other-boiler", "299,999", "300", "kW", "1.1"],
  ["combustion", "piston-engine", "299,999", "300", "kW", "1.2"],
  ["combustion", "gas-turbine", "0,299999", "0,3", "MW", "1.3"],
  ["surfaces", "wet-metal", "599,999", "600", "kg/rok", "9.8"],
  ["surfaces", "wet-wood", "0,599999", "0,6", "t/rok", "9.9"],
  ["surfaces", "cleaning", "0,599999", "0,6", "t/rok", "9.6"],
  ["surfaces", "composites", "599,999", "600", "kg/rok", "9.19"],
  ["metal", "grind", "99,999", "100", "kW", "4.13"],
  ["metal", "weld", "0,999999", "1", "MW", "4.14"],
  ["wood", "wood-processing", "149,999", "150", "m³/rok", "7.7"],
  ["waste", "crush", "24,999", "25", "m³/den", "5.11"],
  ["waste", "store", "2999,999", "3000", "m²", "12.1"],
  ["waste", "water", "9999", "10000", "EO", "2.7"],
  ["farming", "animals", "4,999999", "5", "t/rok", "8"]
];

for (const [group, technology, below, boundary, unit, code] of evaluated) {
  const low = classify(group, technology, below, unit);
  const reached = classify(group, technology, boundary, unit);
  assert.deepEqual([low.kind, low.rule.code], ["below", code]);
  assert.deepEqual([reached.kind, reached.rule.code], ["listed", code]);
}
assert.equal(classify("surfaces", "wet-metal", "0", "kg/rok").kind, "below");
assert.equal(classify("surfaces", "wet-metal", "0,8", "t/rok").rule.code, "9.8");
assert.equal(assessSource(answer("surfaces", "powder"), date).rule.code, "9.11");
assert.equal(classify("combustion", "gas-boiler", "300", "kW").rule.gasBoiler, true);
assert.equal(assessSource(answer("waste", "asphalt"), date).rule.code, "5.14");
assert.equal(assessSource(answer("waste", "biological"), date).rule.code, "2.4");
assert.equal(assessSource(answer("glass", "chemical-finish"), date).rule.code, "5.6");
assert.deepEqual(assessSource({}, date), { kind: "question", step: "family" });
assert.deepEqual(assessSource({ family: "metal", technology: "wet-wood" }, date), { kind: "question", step: "technology" });
assert.deepEqual(assessSource({ family: "metal", technology: "weld" }, date), { kind: "question", step: "scope" });
assert.deepEqual(assessSource(answer("metal", "weld"), date), { kind: "question", step: "quantity" });
for (const scope of ["multiple", "unknown"]) {
  assert.deepEqual(assessSource({ ...answer("surfaces", "powder"), scope }, date), { kind: "review", reason: "combine", family: "surfaces" });
}
const sum = (group, tech, values, unit, extra = {}) => assessSource({ family: group, technology: tech, scope: "multiple", relation: "parallel",
  exhaust: "shared", quantity: read(values, unit), ...extra }, date);
assert.deepEqual([sum("combustion", "gas-boiler", "120\n180", "kW").amount, sum("combustion", "gas-boiler", "120\n180", "kW").aggregate], [300000, true]);
assert.equal(sum("combustion", "gas-boiler", "120\n180", "kW", { exhaust: undefined }).step, "exhaust");
assert.equal(sum("combustion", "gas-boiler", "300\n100", "kW").reason, "mixedThreshold");
assert.equal(sum("combustion", "gas-boiler", "25\n25", "MW").reason, "largeCombustion");
assert.equal(sum("combustion", "gas-boiler", "180\n180", "kW", { exhaust: "separate" }).reason, "noSum");
assert.equal(sum("wood", "wood-processing", "100\n100", "m³/rok", { relation: "linked" }).reason, "noSum");
assert.equal(sum("wood", "wood-processing", "100\n100", "m³/rok", { exhaust: undefined }).kind, "listed");
assert.equal(sum("surfaces", "wet-metal", "0,6\n0,1", "t/rok", { exhaust: undefined }).kind, "listed");
assert.equal(sum("surfaces", "wet-metal", "0,8", "t/rok").step, "quantity");
assert.equal(sum("surfaces", "wet-metal", "0,8\nwrong", "t/rok").step, "quantity");
assert.equal(classify("waste", "compost", "10", "t").rule.code, "2.3");
assert.equal(classify("waste", "compost", "9,999", "t").step, "quantityAlt");
const byEither = (tech, primary, alt) => assessSource({ ...answer("waste", tech, primary), quantityAlt: alt }, date);
assert.equal(byEither("compost", read("9,999", "t"), read("150", "t/rok")).thresholdLabel, "150 t/rok");
assert.equal(byEither("compost", read("9,999", "t"), read("149,999", "t/rok")).kind, "below");
assert.equal(byEither("compost", read("", "t", true), read("149,999", "t/rok")).reason, "missing");
assert.equal(byEither("landfill", read("", "t/den", true), read("25 000", "t")).rule.code, "2.2");
assert.equal(byEither("landfill", read("9,999", "t/den"), read("24999,999", "t")).kind, "below");
assert.deepEqual(assessSource(answer("surfaces", "wet-metal", read("", "kg/rok", true)), date), { kind: "review", reason: "missing", family: "surfaces" });
assert.deepEqual(classify("surfaces", "wet-metal", "600", "kW"), { kind: "question", step: "quantity" });
assert.deepEqual(classify("metal", "grind", "-700", "kW"), { kind: "question", step: "quantity" });
assert.deepEqual(assessSource(answer("surfaces", "powder"), "2027-01-01"), { kind: "review", reason: "date", family: "surfaces" });
assert.deepEqual(Object.keys(getSourceQuantity({ family: "wood", technology: "wood-processing" }).units), ["m³/rok"]);
assert.equal(getSourceQuantity({ family: "surfaces", technology: "powder" }), undefined);
for (const [family, descriptor] of Object.entries(sourceFamilies)) {
  for (const option of descriptor.options) {
    if (option.target === "review") assert.deepEqual(assessSource({ family, technology: option.id }, date), { kind: "review", reason: "coverage", family });
  }
}
assert.equal(evaluated.length + 6, Object.keys(sourceRules).length);
console.log("PASS stationary source guide: exact boundaries and units, threshold alternatives, aggregation exceptions, unknown inputs and review cutoff");
