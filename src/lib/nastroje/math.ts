/** Pure calculation helpers for NATURCHEM tools. Orientation only — not a study. */

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function isFiniteNumber(n: unknown): n is number {
  return typeof n === "number" && Number.isFinite(n);
}

/** Parse a typed decimal ("8,5", "4 500"). Blank or malformed text is NaN, never 0 as with Number(""). */
export function parseDecimalInput(raw: string): number {
  const trimmed = raw.trim();
  if (/\s/.test(trimmed) && !/^[-+]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d+)?$/.test(trimmed)) return Number.NaN;
  const text = trimmed.replace(/[ \u00a0\u202f]/g, "").replace(",", ".");
  if (!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return Number.NaN;
  return Number(text);
}

export type O2Field = "concentration" | "measuredO2" | "referenceO2";

/** Recalculate dry-gas concentration to a reference O₂ content (vol. %). */
export function recalculateToReferenceO2(
  measuredConcentration: number,
  measuredO2: number,
  referenceO2: number
): { value: number; factor: number } | { error: string; field: O2Field } {
  if (!isFiniteNumber(measuredConcentration)) {
    return { error: "Zadejte naměřenou koncentraci číslem.", field: "concentration" };
  }
  if (measuredConcentration < 0) return { error: "Koncentrace nemůže být záporná.", field: "concentration" };
  if (!isFiniteNumber(measuredO2)) return { error: "Zadejte naměřený obsah O₂ číslem.", field: "measuredO2" };
  if (measuredO2 < 0 || measuredO2 >= 21) {
    return { error: "Naměřený O₂ musí být od 0 do méně než 21 % obj.", field: "measuredO2" };
  }
  if (!isFiniteNumber(referenceO2)) return { error: "Zadejte referenční obsah O₂ číslem.", field: "referenceO2" };
  if (referenceO2 < 0 || referenceO2 >= 21) {
    return { error: "Referenční O₂ musí být od 0 do méně než 21 % obj.", field: "referenceO2" };
  }
  const factor = (21 - referenceO2) / (21 - measuredO2);
  const value = measuredConcentration * factor;
  if (!Number.isFinite(value)) return { error: "Výsledek je mimo číselný rozsah. Zkontrolujte koncentraci a obsah O₂.", field: "concentration" };
  return { value, factor };
}

/** Molar volume of an ideal gas at 273,15 K and 101,325 kPa, in litres per mole. */
export const MOLAR_VOLUME_NORMAL_L = 22.414;

/** ppm (µmol/mol) → mg/m³ at normal conditions: c = ppm · M / Vm. */
export function ppmToMgPerM3(ppm: number, molarMassGPerMol: number): number | null {
  if (!isFiniteNumber(ppm) || !isFiniteNumber(molarMassGPerMol) || molarMassGPerMol <= 0) return null;
  return (ppm * molarMassGPerMol) / MOLAR_VOLUME_NORMAL_L;
}

export type O2Evaluation = {
  factor: number;
  /** Corrected concentration in the input unit. */
  referenceValue: number;
  measuredMgPerM3: number | null;
  referenceMgPerM3: number | null;
  massFlowGPerH: number | null;
  annualEmissionKg: number | null;
  /** Exact relative change for +0.1 percentage point; undefined at/past 21%. */
  o2SensitivityPct: number | null;
};

/**
 * Whole result of the O₂ tool. Mass flow multiplies the measured concentration by the actual dry
 * flow, both at the measured O₂; the corrected concentration belongs to the flow at the reference
 * O₂, so c_ref · V̇ would be off by the correction factor.
 */
export function evaluateO2Recalculation(input: {
  unit?: "mg/m³" | "ppm";
  measuredConcentration: number;
  measuredO2: number;
  referenceO2: number;
  /** 1 for mg/m³, M / Vm for ppm, null when the substance is unknown. */
  mgPerM3PerUnit: number | null;
  actualDryFlowM3PerH: number | null;
  operatingHoursPerYear: number | null;
}): O2Evaluation | { error: string; field: O2Field } {
  const base = recalculateToReferenceO2(input.measuredConcentration, input.measuredO2, input.referenceO2);
  if ("error" in base) return base;
  if (input.unit === "ppm" && input.measuredConcentration > 1e6)
    return { error: "Koncentrace přesahuje 100 % obj. Zkontrolujte hodnotu a jednotku.", field: "concentration" };
  if (input.unit === "ppm" && base.value > 1e6)
    return { error: "Po korekci by koncentrace přesáhla 100 % obj. Ověřte koncentraci a obsah O₂.", field: "measuredO2" };

  const k = isFiniteNumber(input.mgPerM3PerUnit) && input.mgPerM3PerUnit > 0 ? input.mgPerM3PerUnit : null;
  const measuredMgPerM3 = k === null ? null : input.measuredConcentration * k;
  const flow = input.actualDryFlowM3PerH;
  const hours = input.operatingHoursPerYear;
  const massFlowGPerH =
    measuredMgPerM3 !== null && isFiniteNumber(flow) && flow >= 0 ? (measuredMgPerM3 * flow) / 1000 : null;
  const annualEmissionKg =
    massFlowGPerH !== null && isFiniteNumber(hours) && hours >= 0 && hours <= 8784 ? (massFlowGPerH * hours) / 1000 : null;

  const referenceMgPerM3 = k === null ? null : base.value * k;
  if ([measuredMgPerM3, referenceMgPerM3, massFlowGPerH, annualEmissionKg].some(v => v !== null && !Number.isFinite(v)))
    return { error: "Výsledek je mimo rozsah. Zkontrolujte koncentraci, průtok a dobu provozu.", field: "concentration" };

  return {
    factor: base.factor,
    referenceValue: base.value,
    measuredMgPerM3,
    referenceMgPerM3,
    massFlowGPerH,
    annualEmissionKg,
    o2SensitivityPct: input.measuredO2 >= 20.9 ? null : 10 / (20.9 - input.measuredO2)
  };
}

export const DB_MIN = -20;
export const DB_MAX = 180;

function levelRangeError(levels: number[]): { error: string } | null {
  if (levels.length === 0) return { error: "Zadejte alespoň jednu hladinu." };
  if (!levels.every(isFiniteNumber)) return { error: "Všechny hladiny musí být čísla." };
  if (levels.some((l) => l < DB_MIN || l > DB_MAX)) {
    return { error: `Hladiny zadejte v rozsahu ${DB_MIN} až ${DB_MAX} dB.` };
  }
  return null;
}

/** Typed level rows: blank rows are skipped (not 0 dB), text rows are reported; rowIndex maps levels back to rows. */
export function parseLevelInputs(raw: string[], durations?: string[]): {
  levels: number[];
  rowIndex: number[];
  blankRows: number[];
  invalidRows: number[];
} {
  const out = { levels: [] as number[], rowIndex: [] as number[], blankRows: [] as number[], invalidRows: [] as number[] };
  raw.forEach((text, i) => {
    if (text.trim() === "") {
      if (durations?.[i]?.trim()) out.invalidRows.push(i);
      else out.blankRows.push(i);
      return;
    }
    const n = parseDecimalInput(text);
    if (Number.isFinite(n)) {
      out.levels.push(n);
      out.rowIndex.push(i);
    } else {
      out.invalidRows.push(i);
    }
  });
  return out;
}

/** Energy sum of sound pressure levels: L = 10·log10(Σ 10^(Li/10)). */
export function sumSoundLevelsDb(levels: number[]): { value: number } | { error: string } {
  const invalid = levelRangeError(levels);
  if (invalid) return invalid;
  const linear = levels.reduce((acc, l) => acc + 10 ** (l / 10), 0);
  return { value: 10 * Math.log10(linear) };
}

export type SoundContribution = {
  levelDb: number;
  sharePct: number;
  deltaToLoudestDb: number;
  /** Energy sum of the other levels; null when no other level remains. */
  totalWithoutDb: number | null;
  reductionIfRemovedDb: number | null;
};

/**
 * Per-level share of the energy sum and what the total would be without each level.
 * Optional weights (e.g. durations) scale each energy; the share is then the share of the exposure.
 */
export function soundLevelContributions(
  levels: number[],
  weights?: number[]
): { totalDb: number; loudestIndex: number; items: SoundContribution[] } | { error: string } {
  const invalid = levelRangeError(levels);
  if (invalid) return invalid;
  const max = Math.max(...levels);
  if (weights && (weights.length !== levels.length || weights.some(w => !Number.isFinite(w) || w <= 0)))
    return { error: "Každá hladina potřebuje kladnou dobu trvání." };
  const energy = levels.map((l, i) => (weights?.[i] ?? 1) * 10 ** ((l - max) / 10));
  const total = energy.reduce((a, e) => a + e, 0);
  if (!Number.isFinite(total) || total <= 0) return { error: "Zkontrolujte dobu trvání jednotlivých zdrojů." };
  const totalDb = max + 10 * Math.log10(total);
  const items = levels.map((levelDb, i) => {
    // Subtracting the dominant source can erase quieter sources through rounding.
    const rest = energy[i] > total / 2 ? energy.reduce((s, e, j) => j === i ? s : s + e, 0) : total - energy[i];
    const totalWithoutDb = levels.length > 1 && rest > 0 ? max + 10 * Math.log10(rest) : null;
    return {
      levelDb,
      sharePct: (energy[i] / total) * 100,
      deltaToLoudestDb: levelDb - max,
      totalWithoutDb,
      reductionIfRemovedDb: totalWithoutDb === null ? null : totalDb - totalWithoutDb
    };
  });
  return { totalDb, loudestIndex: levels.indexOf(max), items };
}

/**
 * Energetický „odečet“: z celkové hladiny L_tot odečte příspěvek L_part.
 * L_rest = 10·log10(10^(L_tot/10) − 10^(L_part/10)).
 * sensitivity = dL_rest/dL_tot = 1 / (1 − 10^(−ΔL/10)): o kolik dB se posune výsledek při chybě L_tot o 1 dB.
 */
export function subtractSoundLevelDb(
  totalDb: number,
  partDb: number
): { value: number; correctionDb: number; sensitivity: number } | { error: string } {
  const invalid = levelRangeError([totalDb, partDb]);
  if (invalid) return invalid;
  if (partDb >= totalDb) {
    return { error: "Odečítaná hladina musí být nižší než celková, jinak nezbývá žádný zbytek." };
  }
  if (totalDb - partDb <= Number.EPSILON * Math.max(1, Math.abs(totalDb), Math.abs(partDb)))
    return { error: "Rozdíl hladin je příliš malý pro spolehlivý odečet." };
  const remainder = -Math.expm1((partDb - totalDb) * Math.LN10 / 10);
  const correctionDb = -10 * Math.log10(remainder);
  return { value: totalDb - correctionDb, correctionDb, sensitivity: 1 / remainder };
}

/** Energetický průměr hladin (ne aritmetický). */
export function averageSoundLevelsDb(levels: number[]): { value: number } | { error: string } {
  const invalid = levelRangeError(levels);
  if (invalid) return invalid;
  const meanLinear = levels.reduce((acc, l) => acc + 10 ** (l / 10), 0) / levels.length;
  return { value: 10 * Math.log10(meanLinear) };
}

/**
 * Time-weighted energetic average over Σt and the same energy normalised to a reference duration:
 * L_T = 10·log10(Σ tᵢ·10^(Lᵢ/10) / Σ tᵢ), L_EX,8h = 10·log10(Σ tᵢ·10^(Lᵢ/10) / 8 h).
 */
export function timeWeightedLevelDb(
  levels: number[],
  hours: number[],
  referenceHours = 8
): { equivalentDb: number; normalizedDb: number; totalHours: number } | { error: string } {
  const invalid = levelRangeError(levels);
  if (invalid) return invalid;
  if (hours.length !== levels.length || !hours.every((t) => isFiniteNumber(t) && t > 0)) {
    return { error: "Dobu zadejte u každé hladiny jako kladné číslo v hodinách." };
  }
  const totalHours = hours.reduce((a, t) => a + t, 0);
  if (totalHours > 24 + 1e-12) return { error: "Součet dob přesahuje 24 h." };
  if (!Number.isFinite(referenceHours) || referenceHours <= 0) return { error: "Referenční doba musí být kladná." };
  const dose = levels.reduce((acc, l, i) => acc + hours[i] * 10 ** (l / 10), 0);
  return {
    equivalentDb: 10 * Math.log10(dose / totalHours),
    normalizedDb: 10 * Math.log10(dose / referenceHours),
    totalHours
  };
}

/** Point-source geometric spreading in free field (spherical). */
export function geometricAttenuationDb(distanceM: number, referenceDistanceM: number): number | { error: string } {
  if (![distanceM, referenceDistanceM].every(isFiniteNumber)) return { error: "Zadejte vzdálenosti." };
  if (distanceM <= 0 || referenceDistanceM <= 0) return { error: "Vzdálenosti musí být větší než 0 m." };
  return 20 * Math.log10(distanceM / referenceDistanceM);
}

/** "pressure": L_p known at r₀; "power-*": sound power L_W radiated into a hemisphere (source on reflecting ground) or a sphere. */
export type SourceLevelKind = "pressure" | "power-hemisphere" | "power-sphere";

/**
 * Difference between the entered level and L_p at distance r:
 * L_p(r₀) − L_p(r) = 20·log10(r/r₀), or L_W − L_p(r) = 10·log10(Ω·r²) with Ω = 2π or 4π.
 */
export function spreadingLossDb(kind: SourceLevelKind, distanceM: number, referenceDistanceM: number): number {
  if (kind === "pressure") return 20 * Math.log10(distanceM / referenceDistanceM);
  const solidAngle = kind === "power-hemisphere" ? 2 * Math.PI : 4 * Math.PI;
  return 10 * Math.log10(solidAngle * distanceM * distanceM);
}

/** Energy sum of computed levels; unlike sumSoundLevelsDb it has no input range, contributions may be very low. */
function energySumDb(levels: number[]): number {
  const max = Math.max(...levels);
  return max + 10 * Math.log10(levels.reduce((acc, l) => acc + 10 ** ((l - max) / 10), 0));
}

export type Point2 = { x: number; y: number };

export function distance(a: Point2, b: Point2): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/** Does segment S→R cross barrier segment B0→B1? (proper intersection, not endpoint touch alone). */
export function segmentsIntersect(s: Point2, r: Point2, b0: Point2, b1: Point2): boolean {
  const orient = (p: Point2, q: Point2, t: Point2) => Math.sign((q.y - p.y) * (t.x - q.x) - (q.x - p.x) * (t.y - q.y));
  const o1 = orient(s, r, b0);
  const o2 = orient(s, r, b1);
  const o3 = orient(b0, b1, s);
  const o4 = orient(b0, b1, r);
  return o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0 && o1 !== o2 && o3 !== o4;
}

/** Intersection point of segments S-R and B0-B1 (null when parallel or not crossing). */
export function segmentIntersectionPoint(s: Point2, r: Point2, b0: Point2, b1: Point2): Point2 | null {
  const rx = r.x - s.x;
  const ry = r.y - s.y;
  const bx = b1.x - b0.x;
  const by = b1.y - b0.y;
  const denom = rx * by - ry * bx;
  if (Math.abs(denom) < 1e-12) return null;
  const t = ((b0.x - s.x) * by - (b0.y - s.y) * bx) / denom;
  const u = ((b0.x - s.x) * ry - (b0.y - s.y) * rx) / denom;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return { x: s.x + t * rx, y: s.y + t * ry };
}

export const BARRIER_CAP_DB = 25;

/**
 * Simplified Maekawa barrier insertion loss (dB).
 * δ = a + b − d is signed: positive when the barrier top is above the line of sight (shadow),
 * negative when the line of sight passes above it. N = 2δ/λ; IL = 10·log10(3 + 20·N) while that
 * is positive (N > −0,1), else 0, so the loss fades continuously from 4,8 dB at grazing incidence.
 * Educational approximation — not ISO 9613-2 engineering calculation.
 */
export function maekawaInsertionLossDb(opts: {
  source: Point2;
  receiver: Point2;
  barrierA: Point2;
  barrierB: Point2;
  barrierHeightM: number;
  sourceHeightM: number;
  receiverHeightM: number;
  frequencyHz: number;
}):
  | { value: number; fresnelN: number; pathDiffM: number; blocked: boolean; shadow: boolean }
  | { error: string } {
  const { source, receiver, barrierA, barrierB, barrierHeightM, sourceHeightM, receiverHeightM, frequencyHz } =
    opts;
  if (frequencyHz <= 0 || frequencyHz > 20000) return { error: "Frekvence musí být v rozsahu 1–20 000 Hz." };
  if (barrierHeightM < 0 || sourceHeightM < 0 || receiverHeightM < 0) {
    return { error: "Výšky nesmí být záporné." };
  }

  const blocked = segmentsIntersect(source, receiver, barrierA, barrierB);
  if (!blocked || barrierHeightM === 0) {
    return { value: 0, fresnelN: 0, pathDiffM: 0, blocked: false, shadow: false };
  }

  // Barrier top sits where the source-receiver ray crosses the barrier line in plan; heights are
  // taken in the vertical plane of that ray (barrier treated as infinitely long in that plane).
  const crossing = segmentIntersectionPoint(source, receiver, barrierA, barrierB);
  const d = distance(source, receiver);
  const aPlan = crossing ? distance(source, crossing) : d / 2;
  const bPlan = crossing ? distance(crossing, receiver) : d / 2;
  const a = Math.hypot(aPlan, barrierHeightM - sourceHeightM);
  const b = Math.hypot(bPlan, barrierHeightM - receiverHeightM);
  const direct = Math.hypot(d, receiverHeightM - sourceHeightM);
  const lineOfSightHeight = sourceHeightM + (receiverHeightM - sourceHeightM) * (aPlan / d);
  const shadow = barrierHeightM > lineOfSightHeight;
  const pathDiff = (shadow ? 1 : -1) * Math.max(0, a + b - direct);

  const c = 340; // m/s, approx. at 15 °C
  const lambda = c / frequencyHz;
  const N = (2 / lambda) * pathDiff;
  const il = 3 + 20 * N > 1 ? 10 * Math.log10(3 + 20 * N) : 0;
  return { value: clamp(il, 0, BARRIER_CAP_DB), fresnelN: N, pathDiffM: pathDiff, blocked: true, shadow };
}

export type NoiseSourceInput = {
  id: string;
  label: string;
  /** Defaults to "pressure". */
  levelKind?: SourceLevelKind;
  /** L_p at refDistanceM for "pressure", sound power L_W for the power kinds. */
  levelAtRefDb: number;
  refDistanceM: number;
  position: Point2;
  heightM: number;
};

export type BarrierInput = {
  a: Point2;
  b: Point2;
  heightM: number;
  enabled: boolean;
  /** Optional proxy for transmission through a closed panel; absent = diffraction only. */
  transmissionDb?: number;
};

export type ReceiverInput = {
  position: Point2;
  heightM: number;
};

export type SourceContribution = {
  id: string;
  label: string;
  /** Slant distance between source and receiver including the height difference. */
  distanceM: number;
  geometricLossDb: number;
  barrierLossDb: number;
  levelAtReceiverDb: number;
  /** The ray crosses the barrier in plan. */
  barrierBlocked: boolean;
  /** The barrier top is above the line of sight. */
  barrierShadow: boolean;
  fresnelN: number | null;
  barrierIndices: number[];
  spanM: number;
  pathDiffM: number;
  crossings: number;
};

type ScreenEdge = { x: number; z: number; index: number; tau: number };
type Profile = { edges: number[]; difference: number; n: number; energy: number; span: number };

// Shortest taut path in a vertical source/receiver section. Hidden edges do not
// extend the path. Only an unobstructed ray uses the single grazing-edge rule.
function profile(s: ScreenEdge, r: ScreenEdge, walls: ScreenEdge[], lambda: number): Profile {
  if (!walls.length) return { edges: [], difference: 0, n: 0, energy: 1, span: 0 };
  const top = [s];
  const length = (a: ScreenEdge, b: ScreenEdge) => Math.hypot(b.x - a.x, b.z - a.z);
  for (let i = 0; i <= walls.length; i++) {
    const p = i === walls.length ? r : walls[i];
    while (top.length > 1) {
      const a = top[top.length - 2], b = top[top.length - 1];
      if ((b.z - a.z) * (p.x - b.x) > (p.z - b.z) * (b.x - a.x) + 1e-10) break;
      top.pop();
    }
    top.push(p);
  }
  const direct = length(s, r);
  let difference: number;
  let span = 0;
  let edges: number[];
  if (top.length === 2) {
    let nearest = walls[0], delta = Infinity;
    for (const w of walls) {
      const detour = length(s, w) + length(w, r) - direct;
      if (detour < delta) { nearest = w; delta = detour; }
    }
    difference = -Math.max(0, delta);
    edges = [nearest.index];
  } else {
    for (let i = 2; i < top.length - 1; i++) span += length(top[i - 1], top[i]);
    difference = Math.max(0, length(s, top[1]) + span + length(top[top.length - 2], r) - direct);
    edges = top.slice(1, -1).map(w => w.index);
  }
  // Multiple-edge correction only (EASA, Eq. 44), not a full CNOSSOS calculation.
  const a = span > 0.3 ? (5 * lambda / span) ** 2 : 0;
  const correction = span > 0.3 ? (1 + a) / (1 / 3 + a) : 1;
  const n = 2 * difference / lambda;
  const energy = 1 / clamp(3 + 20 * n * correction, 1, 10 ** (BARRIER_CAP_DB / 10));
  return { edges, difference, n, energy, span };
}

function screenPath(src: NoiseSourceInput, receiver: ReceiverInput, walls: readonly BarrierInput[], frequencyHz: number) {
  const edges: ScreenEdge[] = [];
  // An isolated end is not a crossing. Where two segments join across the
  // ray, count the continuous part once, using the lower/weaker section.
  const joins: { edge: ScreenEdge; side: number }[] = [];
  const from = src.position, to = receiver.position;
  const side = (p: Point2) => (to.x - from.x) * (p.y - from.y) - (to.y - from.y) * (p.x - from.x);
  for (const [index, wall] of walls.entries()) {
    if (!wall.enabled || wall.heightM === 0 || wall.transmissionDb === 0) continue;
    const p = segmentIntersectionPoint(from, to, wall.a, wall.b);
    if (!p || distance(from, p) < 1e-8 || distance(to, p) < 1e-8) continue;
    const edge = { x: distance(from, p), z: wall.heightM, index,
      tau: wall.transmissionDb === undefined ? 0 : 10 ** (-wall.transmissionDb / 10) };
    const atA = distance(p, wall.a) < 1e-8;
    if (!atA && distance(p, wall.b) >= 1e-8) {
      edges.push(edge);
      continue;
    }
    const direction = side(atA ? wall.b : wall.a);
    for (const joint of joins) {
      if (joint.side * direction >= 0 || Math.abs(joint.edge.x - edge.x) > 1e-8) continue;
      const lower = joint.edge.z < edge.z ? joint.edge : edge;
      edges.push({ ...lower, tau: Math.max(edge.tau, joint.edge.tau) });
    }
    joins.push({ edge, side: direction });
  }
  edges.sort((a, b) => a.x - b.x || b.z - a.z || a.tau - b.tau);
  // A repeated segment is one wall. At the same station keep the upper edge.
  const screens = edges.filter((e, i) => !i || e.x - edges[i - 1].x > 1e-8);
  const s = { x: 0, z: src.heightM, index: -1, tau: 0 };
  const r = { x: distance(src.position, receiver.position), z: receiver.heightM, index: -1, tau: 0 };
  const lambda = 340 / frequencyHz;
  const main = profile(s, r, screens, lambda);
  // Heuristic energy split, not a normative transmission model. For each partial
  // screen the transmitted share bypasses only that screen, not all downstream ones.
  const retained: ScreenEdge[] = [];
  function mix(i: number): number {
    if (i === screens.length) {
      return retained.length === screens.length ? main.energy : profile(s, r, retained, lambda).energy;
    }
    const w = screens[i];
    retained.push(w);
    const screened = mix(i + 1);
    retained.pop();
    return w.tau ? (1 - w.tau) * screened + w.tau * mix(i + 1) : screened;
  }
  const energy = screens.some(e => e.tau) ? mix(0) : main.energy;
  return {
    crossings: screens.length,
    barrierIndices: main.edges,
    barrierBlocked: screens.length > 0,
    barrierShadow: main.difference > 0,
    pathDiffM: main.difference,
    spanM: main.span,
    fresnelN: screens.length ? main.n : null,
    barrierLossDb: clamp(-10 * Math.log10(energy), 0, BARRIER_CAP_DB)
  };
}

export function multiSourceLevelAtReceiver(opts: {
  sources: NoiseSourceInput[];
  receiver: ReceiverInput;
  barrier?: BarrierInput;
  barriers?: readonly BarrierInput[];
  frequencyHz: number;
}): { totalDb: number; contributions: SourceContribution[] } | { error: string } {
  const { sources, receiver, frequencyHz } = opts;
  const walls = opts.barriers ?? (opts.barrier ? [opts.barrier] : []);
  if (!Number.isFinite(frequencyHz) || frequencyHz < 1 || frequencyHz > 20000)
    return { error: "Frekvence musí být v rozsahu 1–20 000 Hz." };
  if (walls.length > 6) return { error: "Do plánu můžete přidat nejvýše šest bariér." };
  for (const w of walls) {
    if (!w.enabled) continue;
    if (![w.a.x, w.a.y, w.b.x, w.b.y, w.heightM].every(Number.isFinite) || w.heightM < 0 ||
        (w.a.x === w.b.x && w.a.y === w.b.y))
      return { error: "Ověřte výšku a dva odlišné konce bariéry." };
    if (w.transmissionDb !== undefined && (!Number.isFinite(w.transmissionDb) || w.transmissionDb < 0))
      return { error: "Zadejte nezápornou neprůzvučnost v dB." };
  }
  for (const item of [receiver, ...sources]) {
    if (![item.position.x, item.position.y, item.heightM].every(Number.isFinite) || item.heightM < 0)
      return { error: "Zkontrolujte souřadnice a nezápornou výšku zdroje a měřicího místa." };
  }
  if (sources.length === 0) return { error: "Přidejte alespoň jeden zdroj." };

  const contributions: SourceContribution[] = [];
  for (const src of sources) {
    const kind = src.levelKind ?? "pressure";
    if (!isFiniteNumber(src.levelAtRefDb) || (kind === "pressure" && !(isFiniteNumber(src.refDistanceM) && src.refDistanceM > 0))) {
      return { error: `Zdroj „${src.label}“ má neplatnou hladinu nebo referenční vzdálenost.` };
    }
    const dist = Math.hypot(distance(src.position, receiver.position), src.heightM - receiver.heightM);
    if (dist < 0.05) return { error: `Zdroj „${src.label}“ je příliš blízko měřicího místa.` };
    const geo = spreadingLossDb(kind, dist, src.refDistanceM);

    const path = screenPath(src, receiver, walls, frequencyHz);
    contributions.push({
      id: src.id,
      label: src.label,
      distanceM: dist,
      geometricLossDb: geo,
      ...path,
      levelAtReceiverDb: src.levelAtRefDb - geo - path.barrierLossDb
    });
  }

  return { totalDb: energySumDb(contributions.map((c) => c.levelAtReceiverDb)), contributions };
}

export function formatNumber(value: number, digits = 2): string {
  return value.toLocaleString("cs-CZ", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

export function formatDb(value: number, digits = 1): string {
  return `${formatNumber(value, digits)} dB`;
}

/** Czech number without trailing zeros, e.g. 8,5 or 21. */
export function formatPlain(value: number, maxDigits = 3): string {
  return value.toLocaleString("cs-CZ", { maximumFractionDigits: maxDigits });
}

/** Measured value with precision that suits its size: 1 234 · 172,8 · 12,35 · 0,0512. */
export function formatMeasure(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1000) return value.toLocaleString("cs-CZ", { maximumFractionDigits: 0 });
  if (abs >= 100) return formatNumber(value, 1);
  if (abs >= 1 || abs === 0) return formatNumber(value, abs === 0 ? 0 : 2);
  return value.toLocaleString("cs-CZ", { maximumSignificantDigits: 3 });
}
