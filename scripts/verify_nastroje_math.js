/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const path = require("node:path");

const load = require("./lib/load-typescript.js")();
const math = load(path.resolve(__dirname, "../src/lib/nastroje/math.ts"));

function near(actual, expected, tolerance, message) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `${message}: expected ${expected} ± ${tolerance}, got ${actual}`
  );
}

function nearEach(actual, expected, tolerance, message) {
  assert.equal(actual.length, expected.length, `${message}: length`);
  actual.forEach((value, i) => near(value, expected[i], tolerance, `${message} [${i}]`));
}

assert.ok(Number.isNaN(math.parseDecimalInput("1 2")));
assert.equal(math.parseDecimalInput("1 234,5"), 1234.5);
assert.ok("error" in math.recalculateToReferenceO2(1e308, 20, 3));
assert.ok("error" in math.subtractSoundLevelDb(0, -1e-16));
near(math.soundLevelContributions([180, -20]).items[0].totalWithoutDb, -20, 1e-9, "quiet residual");
assert.equal(math.maekawaInsertionLossDb({
  source: {x: 0, y: 5}, receiver: {x: 60, y: 5}, barrierA: {x: 30, y: 0}, barrierB: {x: 30, y: 10},
  sourceHeightM: 1, receiverHeightM: 1, barrierHeightM: 0, frequencyHz: 125
}).value, 0);

// 1) O2 reference: 100 mg/m3 at 8.5 % O2 -> 3 % O2, factor (21-3)/(21-8.5) = 1.44
const o2 = math.recalculateToReferenceO2(100, 8.5, 3);
assert.ok("value" in o2, "O2 recalculation must succeed");
near(o2.factor, 1.44, 1e-9, "O2 factor");
near(o2.value, 144, 1e-9, "O2 recalculated concentration");
assert.ok("error" in math.recalculateToReferenceO2(100, 21, 3), "O2 = 21 % must be rejected");
assert.ok("error" in math.recalculateToReferenceO2(-1, 8.5, 3), "Negative concentration must be rejected");
// Measured O2 below the reference: factor < 1, the corrected value is lower than the measured one.
near(math.recalculateToReferenceO2(100, 2, 3).factor, 18 / 19, 1e-12, "O2 factor below 1");
near(math.recalculateToReferenceO2(100, 3, 3).factor, 1, 1e-12, "O2 factor equal to 1");

// Empty or malformed input must not silently become 0 (Number("") === 0 gave 0 mg/m3 or O2 = 0 %).
assert.ok(Number.isNaN(math.parseDecimalInput("")), "Empty input is NaN, not 0");
assert.ok(Number.isNaN(math.parseDecimalInput("   ")), "Blank input is NaN, not 0");
assert.ok(Number.isNaN(math.parseDecimalInput("1,2,3")), "Two decimal separators are rejected");
assert.ok(Number.isNaN(math.parseDecimalInput("12 dB")), "Trailing text is rejected");
assert.equal(math.parseDecimalInput("8,5"), 8.5, "Decimal comma");
assert.equal(math.parseDecimalInput(" 8.5 "), 8.5, "Decimal point");
assert.equal(math.parseDecimalInput("4 500"), 4500, "Space as thousands separator");
assert.equal(math.parseDecimalInput("4\u00a0500,5"), 4500.5, "No-break space as thousands separator");
assert.equal(math.parseDecimalInput("-3"), -3, "Negative number");
assert.equal(math.recalculateToReferenceO2(math.parseDecimalInput(""), 8.5, 3).field, "concentration", "Empty concentration flagged");
assert.equal(math.recalculateToReferenceO2(120, math.parseDecimalInput(""), 3).field, "measuredO2", "Empty measured O2 flagged");
assert.equal(math.recalculateToReferenceO2(120, 8.5, math.parseDecimalInput("")).field, "referenceO2", "Empty reference O2 flagged");

// Mass flow = measured concentration × actual dry flow (both at the measured O2).
// The former wiring multiplied the corrected 172.8 mg/m3 by the actual flow: 777.6 g/h instead of 540 g/h.
const o2Flow = math.evaluateO2Recalculation({
  measuredConcentration: 120,
  measuredO2: 8.5,
  referenceO2: 3,
  mgPerM3PerUnit: 1,
  actualDryFlowM3PerH: 4500,
  operatingHoursPerYear: 6000
});
assert.ok("referenceValue" in o2Flow, "O2 evaluation must succeed");
near(o2Flow.referenceValue, 172.8, 1e-9, "Corrected concentration");
near(o2Flow.massFlowGPerH, 540, 1e-9, "Mass flow from the measured concentration");
const flowAtReferenceO2 = 4500 * (21 - 8.5) / (21 - 3);
near(o2Flow.referenceValue * flowAtReferenceO2 / 1000, o2Flow.massFlowGPerH, 1e-9, "c_ref · V_ref = c_m · V_m");
near(o2Flow.annualEmissionKg, 3240, 1e-9, "Annual emission 0.54 kg/h × 6000 h");
near(o2Flow.o2SensitivityPct, 100 * (math.recalculateToReferenceO2(120, 8.6, 3).value / 172.8 - 1), 1e-9, "Exact +0.1 percentage point");
const corrected = (measuredO2, measuredConcentration = 1) => math.evaluateO2Recalculation({
  unit: "ppm", measuredConcentration, measuredO2, referenceO2: 3, mgPerM3PerUnit: 1.25,
  actualDryFlowM3PerH: 100, operatingHoursPerYear: 8785
});
near(corrected(20.8).o2SensitivityPct, 100, 1e-9, "20.8 to 20.9 doubles the value");
assert.equal(corrected(20.9).o2SensitivityPct, null);
assert.equal(corrected(8).annualEmissionKg, null);
assert.ok("error" in corrected(20, 60000));
assert.ok("error" in corrected(1, 1000001));
assert.deepEqual(math.parseLevelInputs(["40",""], ["1","2"]).invalidRows, [1]);
assert.deepEqual(math.parseLevelInputs(["40",""], ["1",""]).blankRows, [1]);
assert.ok("error" in math.timeWeightedLevelDb([60],[3],0));

// ppm → mg/m3 at 273.15 K and 101.325 kPa: c = ppm · M / 22.414.
near(math.ppmToMgPerM3(1, 46.0055), 2.0525, 0.0005, "NOx as NO2, 1 ppm");
near(math.ppmToMgPerM3(1, 28.0101), 1.2497, 0.0005, "CO, 1 ppm");
near(math.ppmToMgPerM3(1, 64.0638), 2.8582, 0.0005, "SO2, 1 ppm");
assert.equal(math.ppmToMgPerM3(1, 0), null, "Molar mass must be positive");
const o2Ppm = math.evaluateO2Recalculation({
  measuredConcentration: 100,
  measuredO2: 8.5,
  referenceO2: 3,
  mgPerM3PerUnit: math.ppmToMgPerM3(1, 46.0055),
  actualDryFlowM3PerH: 4500,
  operatingHoursPerYear: null
});
near(o2Ppm.referenceValue, 144, 1e-9, "Corrected value stays in ppm");
near(o2Ppm.referenceMgPerM3, 144 * 46.0055 / 22.414, 1e-9, "Corrected value in mg/m3");
near(o2Ppm.massFlowGPerH, 100 * 46.0055 / 22.414 * 4.5, 1e-9, "Mass flow from ppm uses mg/m3");
assert.equal(o2Ppm.annualEmissionKg, null, "No annual emission without operating hours");
// The former UI printed "ppm × m3/h" as a mass flow; without a molar mass there is no mass flow.
const o2PpmUnknown = math.evaluateO2Recalculation({
  measuredConcentration: 100,
  measuredO2: 8.5,
  referenceO2: 3,
  mgPerM3PerUnit: null,
  actualDryFlowM3PerH: 4500,
  operatingHoursPerYear: 6000
});
assert.equal(o2PpmUnknown.massFlowGPerH, null, "No mass flow from ppm without molar mass");
assert.equal(o2PpmUnknown.referenceMgPerM3, null, "No mg/m3 value without molar mass");

// 2) Energy sum: 50 + 50 dB = 53.01 dB
const sum = math.sumSoundLevelsDb([50, 50]);
assert.ok("value" in sum, "Sum must succeed");
near(sum.value, 53.0103, 0.001, "50 dB + 50 dB");
const sumFar = math.sumSoundLevelsDb([60, 40]);
near(sumFar.value, 60.0432, 0.001, "60 dB + 40 dB");

// 3) Subtraction: 55 dB total minus 50 dB part = 53.35 dB
const sub = math.subtractSoundLevelDb(55, 50);
assert.ok("value" in sub, "Subtraction must succeed");
near(sub.value, 53.349, 0.01, "55 dB - 50 dB");
assert.ok("error" in math.subtractSoundLevelDb(50, 55), "Part above total must be rejected");

// Energetic average of equal levels stays equal
const avg = math.averageSoundLevelsDb([50, 50]);
near(avg.value, 50, 1e-9, "Average of equal levels");
near(math.averageSoundLevelsDb([48, 45]).value, 46.754, 0.001, "Average of 48 and 45 dB");
near(math.averageSoundLevelsDb([62, 65, 68]).value, 65.665, 0.001, "Energetic average is above the arithmetic 65 dB");
near(math.sumSoundLevelsDb([60, 50]).value, 60.4139, 0.0005, "10 dB weaker source adds 0.41 dB");
near(math.sumSoundLevelsDb([50, 50, 50, 50]).value, 56.0206, 0.0005, "Four equal sources add 6.02 dB");

// Level rows: a blank row is skipped, not counted as 0 dB (it pulled the 48/45 dB average down to 44.99 dB).
const rowsBlank = math.parseLevelInputs(["48", "", "45"]);
assert.deepEqual(rowsBlank.levels, [48, 45], "Blank row skipped");
assert.deepEqual(rowsBlank.rowIndex, [0, 2], "Levels keep their row index for labels");
assert.deepEqual(rowsBlank.blankRows, [1], "Blank row reported");
assert.deepEqual(rowsBlank.invalidRows, [], "No invalid row");
near(math.averageSoundLevelsDb(rowsBlank.levels).value, 46.754, 0.001, "Average ignores the blank row");
const rowsInvalid = math.parseLevelInputs(["48", "abc", "45,5"]);
assert.deepEqual(rowsInvalid.invalidRows, [1], "Text row reported, not silently dropped");
assert.deepEqual(rowsInvalid.levels, [48, 45.5], "Decimal comma accepted");

// Out-of-range input is rejected everywhere (average and subtraction returned Infinity for 4000 dB).
assert.ok("error" in math.averageSoundLevelsDb([4000]), "Average range check");
assert.ok("error" in math.subtractSoundLevelDb(4000, 10), "Subtraction range check");
assert.ok("error" in math.subtractSoundLevelDb(50, 50), "Equal levels leave no remainder");
assert.ok("error" in math.subtractSoundLevelDb(50, 50.03), "Part slightly above total is rejected");

// Contributions: share of energy, distance to the loudest source and the total without each source.
const contrib = math.soundLevelContributions([48, 45]);
near(contrib.totalDb, 49.7643, 0.0005, "Contribution total");
assert.equal(contrib.loudestIndex, 0, "Loudest source");
nearEach(contrib.items.map((c) => c.sharePct), [66.61, 33.39], 0.01, "Energy shares");
nearEach(contrib.items.map((c) => c.deltaToLoudestDb), [0, -3], 1e-9, "Difference to the loudest");
nearEach(contrib.items.map((c) => c.totalWithoutDb), [45, 48], 1e-9, "Total without the source");
nearEach(contrib.items.map((c) => c.reductionIfRemovedDb), [4.7643, 1.7643], 0.0005, "Reduction if the source is removed");
const contribSingle = math.soundLevelContributions([52]);
assert.equal(contribSingle.items[0].totalWithoutDb, null, "Nothing remains without the only source");
near(contribSingle.items[0].sharePct, 100, 1e-9, "Single source has the whole share");

// Subtraction: correction and how strongly an error of the total level propagates.
const sub58 = math.subtractSoundLevelDb(58, 52);
near(sub58.value, 56.7437, 0.0005, "58 dB minus 52 dB");
near(sub58.correctionDb, 1.2563, 0.0005, "Correction for a 6 dB difference");
near(sub58.sensitivity, 1.3354, 0.0005, "1 dB error of the total moves the result by 1.34 dB");
near(math.subtractSoundLevelDb(60, 50).correctionDb, 0.4576, 0.0005, "Correction for a 10 dB difference");
const sub52 = math.subtractSoundLevelDb(52, 50);
near(sub52.value, 47.6707, 0.0005, "52 dB minus 50 dB");
near(sub52.sensitivity, 2.7097, 0.0005, "2 dB difference amplifies errors 2.7×");

// Time-weighted average: L_T = 10·log10(Σ t·10^(L/10) / Σ t), L_EX,8h normalises the same energy to 8 h.
const shift = math.timeWeightedLevelDb([85, 80, 70], [2, 4, 2]);
near(shift.equivalentDb, 81.1909, 0.0005, "Equivalent level of an 8 h shift");
near(shift.normalizedDb, 81.1909, 0.0005, "L_EX,8h equals L_Aeq for 8 h");
near(shift.totalHours, 8, 1e-12, "Total duration");
near(math.timeWeightedLevelDb([85], [12]).normalizedDb, 86.7609, 0.0005, "12 h at 85 dB gives L_EX,8h 86.8 dB");
near(math.timeWeightedLevelDb([85], [4]).normalizedDb, 81.9897, 0.0005, "4 h at 85 dB gives L_EX,8h 82.0 dB");
assert.ok("error" in math.timeWeightedLevelDb([85, 80], [20, 5]), "More than 24 h is rejected");
assert.ok("error" in math.timeWeightedLevelDb([85, 80], [2, 0]), "Zero duration is rejected");
assert.ok("error" in math.timeWeightedLevelDb([85, 80], [2]), "Every level needs a duration");
const shiftShares = math.soundLevelContributions([85, 80, 70], [2, 4, 2]);
nearEach(shiftShares.items.map((c) => c.sharePct), [60.093, 38.006, 1.900], 0.001, "Time-weighted shares");

// 4) Geometric attenuation: doubling distance = 6.02 dB
near(math.geometricAttenuationDb(2, 1), 6.0206, 0.001, "Doubling distance");
near(math.geometricAttenuationDb(20, 10), 6.0206, 0.001, "Doubling distance (10 -> 20 m)");
near(math.geometricAttenuationDb(10, 1), 20, 1e-9, "Tenfold distance");

// 5) Barrier: ray not crossing the barrier -> no insertion loss
const clear = math.maekawaInsertionLossDb({
  source: { x: 0, y: 0 },
  receiver: { x: 20, y: 0 },
  barrierA: { x: 10, y: 5 },
  barrierB: { x: 10, y: 20 },
  barrierHeightM: 4,
  sourceHeightM: 1.5,
  receiverHeightM: 1.5,
  frequencyHz: 500
});
assert.equal(clear.blocked, false, "Ray beside barrier must not be blocked");
assert.equal(clear.value, 0, "Unblocked ray has zero insertion loss");

// Barrier crossed in the middle of the path: IL independent of where along the barrier the ray crosses.
const expectedDelta = 2 * Math.hypot(10, 4 - 1.5) - 20;
const expectedN = (2 / (340 / 500)) * expectedDelta;
const expectedIl = 10 * Math.log10(3 + 20 * expectedN);
for (const barrier of [
  { a: { x: 10, y: -50 }, b: { x: 10, y: 50 } }, // crossing at the middle of the barrier
  { a: { x: 10, y: -1 }, b: { x: 10, y: 80 } } // crossing close to one end
]) {
  const il = math.maekawaInsertionLossDb({
    source: { x: 0, y: 0 },
    receiver: { x: 20, y: 0 },
    barrierA: barrier.a,
    barrierB: barrier.b,
    barrierHeightM: 4,
    sourceHeightM: 1.5,
    receiverHeightM: 1.5,
    frequencyHz: 500
  });
  assert.equal(il.blocked, true, "Ray through barrier must be blocked");
  assert.equal(il.shadow, true, "Barrier above the line of sight casts a shadow");
  near(il.value, expectedIl, 0.01, "Maekawa insertion loss");
}

// A wall below the line of sight does not shade the receiver (a 1 m wall between points 10 m high gave 25 dB).
const barrierCase = (barrierHeightM, sourceHeightM, receiverHeightM, frequencyHz = 500) =>
  math.maekawaInsertionLossDb({
    source: { x: 0, y: 0 },
    receiver: { x: 20, y: 0 },
    barrierA: { x: 10, y: -20 },
    barrierB: { x: 10, y: 20 },
    barrierHeightM,
    sourceHeightM,
    receiverHeightM,
    frequencyHz
  });
const lowWall = barrierCase(1, 10, 10);
assert.equal(lowWall.blocked, true, "Low wall still crosses the ray in plan");
assert.equal(lowWall.shadow, false, "Line of sight passes above the low wall");
assert.equal(lowWall.value, 0, "No insertion loss with a clear line of sight");
assert.ok(lowWall.fresnelN < 0, "Fresnel number is negative in the illuminated zone");
// Grazing incidence: the barrier top on the line of sight gives N = 0 and 10·log10(3) = 4.77 dB.
near(barrierCase(1.5, 1.5, 1.5).value, 4.7712, 0.0005, "Grazing incidence");
// Just below the line of sight the loss fades continuously from 4.77 dB to 0 at N = -0.1.
const nearGrazing = barrierCase(1.45, 1.5, 1.5);
assert.equal(nearGrazing.shadow, false, "5 cm below the line of sight");
near(nearGrazing.value, 10 * Math.log10(3 + 20 * nearGrazing.fresnelN), 1e-9, "Illuminated zone keeps the Maekawa curve");
assert.ok(nearGrazing.value > 0 && nearGrazing.value < 4.7712, "Partial loss near grazing");
// Higher frequency, shorter wavelength, larger N: the same wall attenuates more.
const byFrequency = [125, 500, 2000].map((f) => barrierCase(3, 1.5, 1.5, f).value);
assert.ok(byFrequency[0] < byFrequency[1] && byFrequency[1] < byFrequency[2], "Insertion loss grows with frequency");
assert.ok(barrierCase(30, 1.5, 1.5, 8000).value <= 25, "Model cap of 25 dB");

// 6) Multi-source: two equal sources at the same distance add 3.01 dB
const multi = math.multiSourceLevelAtReceiver({
  sources: [
    { id: "a", label: "A", levelAtRefDb: 80, refDistanceM: 1, position: { x: 0, y: 0 }, heightM: 1.5 },
    { id: "b", label: "B", levelAtRefDb: 80, refDistanceM: 1, position: { x: 0, y: 20 }, heightM: 1.5 }
  ],
  receiver: { position: { x: 10, y: 10 }, heightM: 1.5 },
  barrier: { a: { x: 0, y: 0 }, b: { x: 1, y: 0 }, heightM: 3, enabled: false },
  frequencyHz: 500
});
assert.ok("totalDb" in multi, "Multi-source calculation must succeed");
const single = 80 - 20 * Math.log10(Math.hypot(10, 10));
near(multi.totalDb, single + 3.0103, 0.001, "Two equal sources");

const openField = { a: { x: 0, y: 0 }, b: { x: 1, y: 0 }, heightM: 3, enabled: false };
const receiverAt = (x, heightM = 1.5) => ({ position: { x, y: 0 }, heightM });

// A quiet source must not void the result (85 dB + 0 dB at 20 m returned a range error).
const quiet = math.multiSourceLevelAtReceiver({
  sources: [
    { id: "a", label: "A", levelAtRefDb: 85, refDistanceM: 1, position: { x: 0, y: 0 }, heightM: 1.5 },
    { id: "b", label: "B", levelAtRefDb: 0, refDistanceM: 1, position: { x: 0, y: 0 }, heightM: 1.5 }
  ],
  receiver: receiverAt(20),
  barrier: openField,
  frequencyHz: 500
});
assert.ok("totalDb" in quiet, "Quiet source keeps the result");
near(quiet.totalDb, 85 - 20 * Math.log10(20), 0.001, "Quiet source adds nothing audible");

// Spreading uses the slant distance: 11.5 m high source, receiver 1.5 m, 10 m apart in plan (was 60.00 dB).
const tall = math.multiSourceLevelAtReceiver({
  sources: [{ id: "a", label: "A", levelAtRefDb: 80, refDistanceM: 1, position: { x: 0, y: 0 }, heightM: 11.5 }],
  receiver: receiverAt(10),
  barrier: openField,
  frequencyHz: 500
});
near(tall.contributions[0].distanceM, Math.hypot(10, 10), 1e-9, "Slant distance");
near(tall.totalDb, 80 - 20 * Math.log10(Math.hypot(10, 10)), 1e-9, "Spreading over the slant distance");

// Sound power input: Lp(r) = Lw − 10·log10(Ω·r²), Ω = 2π on reflecting ground, 4π in free space.
const power = (levelKind) =>
  math.multiSourceLevelAtReceiver({
    sources: [{ id: "a", label: "A", levelKind, levelAtRefDb: 100, refDistanceM: 1, position: { x: 0, y: 0 }, heightM: 1.5 }],
    receiver: receiverAt(10),
    barrier: openField,
    frequencyHz: 500
  }).totalDb;
near(power("power-hemisphere"), 100 - 20 - 10 * Math.log10(2 * Math.PI), 1e-9, "Lw on reflecting ground (−28 dB at 10 m)");
near(power("power-sphere"), 100 - 20 - 10 * Math.log10(4 * Math.PI), 1e-9, "Lw in free space (−31 dB at 10 m)");
near(power("power-hemisphere") - power("power-sphere"), 10 * Math.log10(2), 1e-9, "Hemisphere is 3 dB above sphere");
near(math.spreadingLossDb("pressure", 20, 10), 20 * Math.log10(2), 1e-9, "Doubling distance from r0 costs 6 dB");
near(math.spreadingLossDb("pressure", 5, 10), -20 * Math.log10(2), 1e-9, "Closer than r0 the level rises");

const gas = load(path.resolve(__dirname, "../src/lib/nastroje/gas.ts"));
const normal = gas.NORMAL;
const hot = { temperatureC: 150, pressureKpa: 95 };
near(gas.convertGas(100, "ppm", 28.0101, normal).mg, 124.967, 0.002, "CO at normal conditions");
for (const state of [normal, hot]) {
  const hf = gas.convertGas(200, "ppm", 20.006, state);
  near(gas.convertGas(hf.mg, "mg/m³", 20.006, state).ppm, 200, 1e-8, "HF round trip");
  near(gas.convertGas(0.02, "% obj.", 20.006, state).mg, hf.mg, 1e-8, "Volume percent");
}
assert.equal(gas.convertGas(101, "% obj.", 30, normal), null);
assert.equal(gas.convertGas(-1, "ppm", 30, normal), null);
assert.equal(gas.dryVolumeFactor({ ...hot, pressureKpa: 0 }, normal, 0), null);
assert.equal(gas.dryVolumeFactor(normal, { ...hot, temperatureC: -273.15 }, 0), null);
assert.equal(gas.dryVolumeFactor(normal, normal, 100), null);
near(gas.dryVolumeFactor(normal, normal, 10), 0.9, 1e-12, "Wet to dry");
const kDry = gas.dryVolumeFactor(hot, normal, 10);
near(kDry, 95 / 101.325 * 273.15 / 423.15 * 0.9, 1e-10, "Absolute pressure and temperature");
near(gas.massBalance(120 / kDry, 5000 * kDry, 2000).kg, 1200, 1e-8, "Mass conserved");
assert.equal(gas.massBalance(120, 5000).kg, null);
assert.equal(gas.massBalance(120, 5000, 8785), null);

const wallAt = (x, heightM) => ({ a: { x, y: -8 }, b: { x, y: 8 }, heightM, enabled: true });
const compareWalls = barriers => math.multiSourceLevelAtReceiver({
  sources: [{ id: "s", label: "S", levelAtRefDb: 80, refDistanceM: 1, position: { x: 0, y: 0 }, heightM: 1.5 }],
  receiver: receiverAt(40), barriers, frequencyHz: 500
});
const low = wallAt(12, 2), high = wallAt(28, 6);
const combined = compareWalls([low, high]);
near(combined.totalDb, compareWalls([high]).totalDb, 1e-8, "No double counting");
near(compareWalls([high, low]).totalDb, combined.totalDb, 1e-8, "Wall order");
assert.deepEqual(combined.contributions[0].barrierIndices, [1]);
const pair = [wallAt(10, 4), wallAt(30, 4)];
const joint = { x: 10, y: 0 };
const halfA = { ...pair[0], b: joint }, halfB = { ...pair[0], a: joint };
near(compareWalls([halfA, halfB]).totalDb, compareWalls([pair[0]]).totalDb, 1e-9, "Seam does not make a hole");
near(compareWalls([halfA, { ...halfB, heightM: 2 }]).totalDb, compareWalls([wallAt(10,2)]).totalDb, 1e-9, "Lower joint");
near(compareWalls([halfA, halfA]).totalDb, compareWalls([]).totalDb, 1e-9, "Touch, not crossing");
near(compareWalls([halfA, { ...halfB, enabled: false }]).totalDb, compareWalls([]).totalDb, 1e-9, "Open end");
const double = compareWalls(pair).contributions[0];
assert.deepEqual(double.barrierIndices, [0, 1]);
near(double.spanM, 20, 1e-10, "Inter-edge distance");
const delta = 2 * Math.hypot(10, 2.5) + 20 - 40;
near(double.pathDiffM, delta, 1e-10, "Upper envelope");
const a2 = (5 * 340 / 500 / 20) ** 2;
near(double.barrierLossDb, 10 * Math.log10(3 + 40 * delta * 500 / 340 * (1 + a2) / (1 / 3 + a2)), 1e-8, "Multiple edges");
assert.ok(double.barrierLossDb > compareWalls(pair.slice(0, 1)).contributions[0].barrierLossDb);
const three = compareWalls([pair[1], wallAt(20, 5), pair[0]]).contributions[0];
assert.deepEqual(three.barrierIndices, [2, 1, 0]);
near(three.spanM, 2 * Math.hypot(10, 1), 1e-10, "Non-level span");
near(compareWalls([...pair, wallAt(20, 3)]).contributions[0].barrierLossDb, double.barrierLossDb, 1e-10, "Hidden edge");
near(compareWalls([...pair, pair[0]]).contributions[0].barrierLossDb, double.barrierLossDb, 1e-10, "Duplicate");
const porous = pair.map(w => ({ ...w, transmissionDb: 20 }));
assert.ok(compareWalls(porous).totalDb > compareWalls(pair).totalDb);
assert.ok(compareWalls(porous).totalDb < compareWalls(porous.slice(0,1)).totalDb);
assert.equal(compareWalls([{ ...pair[0], transmissionDb: 0 }, pair[1]]).totalDb, compareWalls([pair[1]]).totalDb);

near(gas.referenceFactor("A", hot, 10, normal), kDry, 1e-12, "A dry");
near(gas.referenceFactor("B", hot, NaN, normal), kDry / 0.9, 1e-12, "B wet");
assert.equal(gas.referenceFactor("C", hot, 10, normal), 1);
assert.equal(gas.referenceFactor("A", hot, 100, normal), null);
near(gas.factorEmission(240, 50, "g/GJ"), 12, 1e-12, "Factor by heat");
near(gas.factorEmission(12000, 0.3, "kg/1 000 m³"), 3.6, 1e-12, "Thousand cubic metres");
assert.equal(gas.factorEmission(-2, 3, "kg/t"), null);
near(gas.fuelEnergy(1, "MWh", NaN), 3.6, 1e-12, "MWh to GJ");
near(gas.fuelEnergy(2, "t", 20), 40, 1e-12, "Heating value per kg");
near(gas.fuelEnergy(100, "m³", 35), 3.5, 1e-12, "Heating value per m³");
assert.equal(gas.fuelEnergy(2, "kg", 0), null);
near(gas.ductFlow(500, null, 10, "m/s").perSecond, Math.PI * 0.625, 1e-10, "Round");
near(gas.ductFlow(500, 400, 7200, "m³/h").speed, 10, 1e-10, "Rectangular inverse");
assert.equal(gas.ductFlow(0, 400, 10, "m/s"), null);
const voc = { i1: 100, i2: 20, o1: 15, o5: 30, o6: 10, o7: 5, o8: 10 };
assert.deepEqual(gas.solventBalance(voc), { input: 120, used: 90, fugitive: 30, total: 45, share: 25 });
assert.equal(gas.solventBalance({ ...voc, o5: 80 }), null);
assert.equal(gas.solventBalance({ ...voc, i2: NaN }), null);
assert.equal(combined.contributions[0].crossings, 2);
assert.equal(compareWalls([{ ...high, enabled: false }]).totalDb, compareWalls([]).totalDb);
assert.equal(compareWalls([{ ...high, transmissionDb: 0 }]).totalDb, compareWalls([]).totalDb);
assert.ok(compareWalls([{ ...high, transmissionDb: 15 }]).totalDb > combined.totalDb);
assert.ok("error" in compareWalls([{ ...high, b: high.a }]));
assert.ok("error" in compareWalls([{ ...high, transmissionDb: -1 }]));

console.log(
  "PASS nastroje math: O2 reference, mass flow and ppm, input parsing, dB sum/subtract/average with contributions and durations, spreading incl. sound power, barrier line of sight, multi-source"
);
