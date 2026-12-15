/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");
const createLoader = require("./lib/load-typescript.js");
const { assessBoiler, boilerRules, czechGuideDate, parseThermalInputWatts } = createLoader()(
  path.resolve(__dirname, "../src/lib/boiler-guide.ts")
);

const day = "2026-11-20";
const power = (value, unit = "kW") => ({ value, unit, unknown: false });
const regular = {
  source: "single",
  power: power("800"),
  commissioning: "newer",
  operation: "regular",
  permit: "yes"
};
const evaluate = (changes) => assessBoiler({ ...regular, ...changes }, day);
const reviewLimits = (changes, reason) => {
  const result = evaluate(changes);
  assert.equal(result.kind, "listed");
  assert.equal(result.code, "1.1");
  assert.deepEqual(result.limits, { kind: "review", reason });
};

assert.equal(parseThermalInputWatts("0,300", "MW"), 300_000);
assert.equal(parseThermalInputWatts("300.000", "kW"), 300_000);
assert.equal(parseThermalInputWatts(" 1 250,5 ", "kW"), 1_250_500);
assert.equal(parseThermalInputWatts("0.299999", "MW"), 299_999);
assert.equal(parseThermalInputWatts("300,0000", "kW"), 300_000);
for (const bad of ["", "0", "-500", "6e3", "0 3", "1,2.3", "0,0000001", "1 2 3", "Infinity", "9007199254740992"]) {
  assert.equal(parseThermalInputWatts(bad, "MW"), undefined, bad);
}

assert.deepEqual(assessBoiler({}, day), { kind: "question", question: "source" });
assert.deepEqual(assessBoiler({ source: "single" }, day), { kind: "question", question: "power" });
assert.deepEqual(evaluate({ power: power("800 kW") }), { kind: "question", question: "power", invalidPower: true });
assert.deepEqual(evaluate({ commissioning: undefined }), { kind: "question", question: "commissioning" });
assert.deepEqual(evaluate({ operation: undefined }), { kind: "question", question: "operation" });
assert.deepEqual(evaluate({ permit: undefined }), { kind: "question", question: "permit" });

assert.deepEqual(evaluate({ power: power("299,999") }), { kind: "below-threshold", watts: 299_999 });
reviewLimits({ power: power("0,3", "MW") }, "exact-threshold");
assert.equal(evaluate({ power: power("300,001") }).limits.conditionalNox, true);
assert.equal(evaluate({ power: power("999,999") }).limits.conditionalNox, true);
assert.equal(evaluate({ power: power("1", "MW") }).limits.conditionalNox, false);
assert.equal(evaluate({ power: power("5000") }).limits.conditionalNox, false);
assert.deepEqual(evaluate({ power: power("5,000001", "MW") }), { kind: "review", reason: "too-large", watts: 5_000_001 });

assert.deepEqual(evaluate({ power: { ...power("800"), unknown: true } }), { kind: "review", reason: "power-unknown" });
assert.deepEqual(evaluate({ source: "multiple" }), { kind: "review", reason: "multiple" });
assert.deepEqual(evaluate({ source: "other" }), { kind: "review", reason: "other" });
assert.deepEqual(evaluate({ source: "unsure" }), { kind: "review", reason: "source-unknown" });
reviewLimits({ commissioning: "older" }, "older");
reviewLimits({ commissioning: "planned" }, "planned");
reviewLimits({ commissioning: "unknown" }, "commissioning-unknown");
reviewLimits({ operation: "special" }, "special");
reviewLimits({ operation: "unknown" }, "operation-unknown");

for (const permit of ["yes", "no", "unknown"]) {
  assert.deepEqual(evaluate({ permit }), {
    kind: "listed", code: "1.1", watts: 800_000,
    limits: { kind: "standard", conditionalNox: true, permit }
  });
}
assert.deepEqual(boilerRules.limits, { nox: 100, co: 50, referenceOxygen: 3, conditionalNox: 200 });
assert.equal(assessBoiler(regular, "2026-11-30").limits.kind, "standard");
for (const date of ["2026-11-19", "2027-01-01"]) {
  assert.deepEqual(assessBoiler(regular, date), { kind: "review", reason: "date" });
}
assert.equal(czechGuideDate(new Date("2026-11-30T22:59:59Z")), "2026-11-30");
assert.equal(czechGuideDate(new Date("2026-11-30T23:00:00Z")), "2026-12-01");

console.log("PASS boiler guide: staged questions, power units, exact boundaries, scope and unknown inputs, permit separation, NOx footnote and Prague review cutoff");
