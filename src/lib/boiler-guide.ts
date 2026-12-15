import { airRegulationVersion, airSources } from "@/lib/air-regulation-sources";

/** Local pilot only. Read the dated source map before expanding its scope. */
export const boilerRules = {
  verifiedOn: "2026-11-20",
  reviewThrough: airRegulationVersion.reviewThrough,
  listedFromWatts: 300_000,
  secondBandFromWatts: 1_000_000,
  pilotMaximumWatts: 5_000_000,
  newerBoilerFrom: "2018-12-20",
  regularOperationAboveHours: 500,
  sources: {
    classification: airSources.annex2.href,
    aggregation: "https://e-sbirka.gov.cz/sb/2012/201?odkazId=40576835&zalozka=text",
    permit: airSources.lawPermitContent.href,
    limits: "https://e-sbirka.gov.cz/sb/2012/415?odkazId=39990969",
    noxCondition: "https://mzp.gov.cz/system/files/2026-03/OOO-Stanovisko_Vyjimka_NOx-20260319.pdf"
  },
  // Annex 2, part II, table 3.1.1, natural gas. This row is not a permit.
  limits: { nox: 100, co: 50, referenceOxygen: 3, conditionalNox: 200 }
} as const;

export const boilerQuestions = ["source", "power", "commissioning", "operation", "permit"] as const;
export type BoilerQuestion = (typeof boilerQuestions)[number];
export type PowerUnit = "kW" | "MW";

export type BoilerAnswers = {
  source?: "single" | "multiple" | "other" | "unsure";
  power?: { value: string; unit: PowerUnit; unknown: boolean };
  commissioning?: "newer" | "older" | "planned" | "unknown";
  operation?: "regular" | "special" | "unknown";
  permit?: "yes" | "no" | "unknown";
};

export type GuideReviewReason = "date" | "multiple" | "other" | "source-unknown" | "power-unknown" | "too-large";
export type LimitReviewReason = "exact-threshold" | "older" | "planned" | "commissioning-unknown" | "special" | "operation-unknown";

export type BoilerResult =
  | { kind: "review"; reason: GuideReviewReason; watts?: number }
  | { kind: "below-threshold"; watts: number }
  | {
      kind: "listed";
      code: "1.1";
      watts: number;
      limits:
        | { kind: "review"; reason: LimitReviewReason }
        | { kind: "standard"; conditionalNox: boolean; permit: NonNullable<BoilerAnswers["permit"]> };
    };

export type BoilerAssessment = BoilerResult | { kind: "question"; question: BoilerQuestion; invalidPower?: true };

/** Using integer watts keeps 0,3 MW, 300 kW and boundary cases equivalent. */
export function parseThermalInputWatts(raw: string, unit: PowerUnit): number | undefined {
  return parseGuideQuantity(raw, unit === "MW" ? 6 : 3);
}

/** Convert decimal input to an exact integer in the smallest supported unit. */
export function parseGuideQuantity(raw: string, decimalPlaces: 0 | 3 | 6, allowZero = false): number | undefined {
  const value = raw.trim();
  if (value.length > 32 || !/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[.,]\d+)?$/.test(value)) return;

  const [whole, fraction = ""] = value.replace(/[ \u00a0\u202f]/g, "").split(/[.,]/);
  const significantFraction = fraction.replace(/0+$/, "");
  if (significantFraction.length > decimalPlaces) return;

  const watts = Number(whole) * 10 ** decimalPlaces + Number(significantFraction.padEnd(decimalPlaces, "0"));
  return Number.isSafeInteger(watts) && (watts > 0 || allowZero && watts === 0) ? watts : undefined;
}

/** The review cutoff follows Czech time, regardless of browser time zone. */
export function czechGuideDate(now: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Prague", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(now);
  const value = (type: "year" | "month" | "day") => parts.find((part) => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function assessBoiler(answers: BoilerAnswers, date: string): BoilerAssessment {
  // This is a review window, not a claim that the law expires on this date.
  if (date < boilerRules.verifiedOn || date > boilerRules.reviewThrough) {
    return { kind: "review", reason: "date" };
  }

  if (!answers.source) return { kind: "question", question: "source" };
  if (answers.source !== "single") {
    return { kind: "review", reason: answers.source === "unsure" ? "source-unknown" : answers.source };
  }

  if (!answers.power) return { kind: "question", question: "power" };
  if (answers.power.unknown) return { kind: "review", reason: "power-unknown" };

  const watts = parseThermalInputWatts(answers.power.value, answers.power.unit);
  if (watts === undefined) return { kind: "question", question: "power", invalidPower: true };
  if (watts > boilerRules.pilotMaximumWatts) return { kind: "review", reason: "too-large", watts };
  if (watts < boilerRules.listedFromWatts) return { kind: "below-threshold", watts };

  const listed = { kind: "listed", code: "1.1", watts } as const;
  const reviewLimits = (reason: LimitReviewReason): BoilerResult => ({ ...listed, limits: { kind: "review", reason } });

  // The law includes 300 kW; the lowest column of the pilot's limit table starts above it.
  if (watts === boilerRules.listedFromWatts) return reviewLimits("exact-threshold");
  if (!answers.commissioning) return { kind: "question", question: "commissioning" };
  if (answers.commissioning !== "newer") {
    return reviewLimits(answers.commissioning === "unknown" ? "commissioning-unknown" : answers.commissioning);
  }

  if (!answers.operation) return { kind: "question", question: "operation" };
  if (answers.operation !== "regular") {
    return reviewLimits(answers.operation === "unknown" ? "operation-unknown" : "special");
  }

  if (!answers.permit) return { kind: "question", question: "permit" };
  return {
    ...listed,
    limits: {
      kind: "standard",
      conditionalNox: watts < boilerRules.secondBandFromWatts,
      permit: answers.permit
    }
  };
}
