import { MOLAR_VOLUME_NORMAL_L } from "./math";

export type GasState = { temperatureC: number; pressureKpa: number };
export const NORMAL = { temperatureC: 0, pressureKpa: 101.325 };

function valid(s: GasState) {
  return Number.isFinite(s.temperatureC) && s.temperatureC > -273.15 &&
    Number.isFinite(s.pressureKpa) && s.pressureKpa > 0;
}

// Ideal gas, absolute pressures in kPa, humidity as volume % of wet gas.
export function dryVolumeFactor(from: GasState, to: GasState, waterPct: number) {
  if (!valid(from) || !valid(to) || !(waterPct >= 0 && waterPct < 100)) return null;
  const factor = (from.pressureKpa / to.pressureKpa) *
    ((to.temperatureC + 273.15) / (from.temperatureC + 273.15)) * (1 - waterPct / 100);
  return Number.isFinite(factor) && factor > 0 ? factor : null;
}

export type GasUnit = "ppm" | "mg/m³" | "% obj.";
export function convertGas(value: number, unit: GasUnit, mass: number, state: GasState) {
  const ratio = dryVolumeFactor(NORMAL, state, 0);
  if (!ratio || !Number.isFinite(mass) || mass <= 0 || !Number.isFinite(value) || value < 0) return null;
  const volume = MOLAR_VOLUME_NORMAL_L * ratio;
  const ppm = unit === "ppm" ? value : unit === "% obj." ? value * 10000 : value * volume / mass;
  const mg = ppm * mass / volume;
  if (![volume, ppm, mg].every(Number.isFinite) || ppm > 1e6 + 1e-8) return null;
  return { ppm, mg, pct: ppm / 10000, volume };
}

export function massBalance(mg: number, flow: number, hours?: number) {
  if (![mg, flow].every(n => Number.isFinite(n) && n >= 0) ||
    (hours !== undefined && !(hours >= 0 && hours <= 8784))) return null;
  const grams = mg * flow / 1000;
  const kg = hours === undefined ? null : grams * hours / 1000;
  if (!Number.isFinite(grams) || (kg !== null && !Number.isFinite(kg))) return null;
  return { grams, kg };
}

const nonNegative = (...xs: number[]) => xs.every(n => Number.isFinite(n) && n >= 0);
const positive = (...xs: number[]) => xs.every(n => Number.isFinite(n) && n > 0);

export function referenceFactor(mode: "A" | "B" | "C" | "custom", actual: GasState, water: number, target: GasState) {
  // Incoming values are at operating conditions, before any water or oxygen correction.
  if (mode === "C") return 1;
  return dryVolumeFactor(actual, mode === "custom" ? target : NORMAL, mode === "B" ? 0 : water);
}

export const energyToGJ = { kWh: 0.0036, MWh: 3.6, MJ: 0.001, GJ: 1, TJ: 1000 };
export type FuelUnit = keyof typeof energyToGJ | "kg" | "t" | "m³";
export function fuelEnergy(amount: number, unit: FuelUnit, netMJ: number) {
  if (!nonNegative(amount)) return null;
  let gj: number;
  if (unit === "kg" || unit === "t" || unit === "m³") {
    if (!positive(netMJ)) return null;
    gj = amount * netMJ / (unit === "t" ? 1 : 1000);
  } else gj = amount * energyToGJ[unit];
  return nonNegative(gj, gj * 1000) ? gj : null;
}

// Unit ratios: g/GJ = kg/TJ, kg per thousand m³ = g per m³.
export const factors = {
  "g/GJ": ["GJ", 0.001], "kg/GJ": ["GJ", 1], "kg/TJ": ["GJ", 0.001],
  "kg/MWh": ["MWh", 1], "kg/t": ["t", 1], "g/kg": ["kg", 0.001],
  "kg/1 000 m³": ["m³", 0.001], "g/m³": ["m³", 0.001]
} as const;

export function factorEmission(activity: number, factor: number, unit: keyof typeof factors) {
  const kg = activity * factor * factors[unit][1];
  return nonNegative(activity, factor, kg) ? kg : null;
}

export function ductFlow(widthMm: number, heightMm: number | null, input: number, unit: "m/s" | "m³/h" | "m³/s") {
  if (!positive(widthMm) || (heightMm !== null && !positive(heightMm)) || !nonNegative(input)) return null;
  const area = heightMm === null ? Math.PI * (widthMm / 2000) ** 2 : widthMm * heightMm / 1e6;
  const perSecond = unit === "m/s" ? input * area : unit === "m³/h" ? input / 3600 : input;
  const speed = perSecond / area;
  return positive(area) && nonNegative(perSecond * 3600, speed) ? { area, speed, perSecond } : null;
}

export function solventBalance(v: Record<"i1" | "i2" | "o1" | "o5" | "o6" | "o7" | "o8", number>) {
  const input = v.i1 + v.i2;
  const used = v.i1 - v.o8;
  const f = used - (v.o1 + v.o5 + v.o6 + v.o7);
  if (!nonNegative(...Object.values(v), input) || input === 0 || f < -Number.EPSILON * v.i1 * 8) return null;
  const fugitive = Math.max(0, f);
  return { input, used, fugitive, total: fugitive + v.o1, share: fugitive / input * 100 };
}
