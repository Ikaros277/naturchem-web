/** Explicit legal snapshots for the local guide. Updating a date does not approve a new rule. */
const law = "https://e-sbirka.gov.cz/sb/2012/201/2026-01-01";
const decree = "https://e-sbirka.gov.cz/sb/2012/415/2026-07-01";

export const airRegulationVersion = {
  checkedOn: "2026-11-21",
  reviewThrough: "2026-12-31",
  lawEffectiveFrom: "2026-01-01",
  decreeEffectiveFrom: "2026-07-01"
} as const;

export function hasAirRuleReview(date: string) {
  return date >= airRegulationVersion.checkedOn && date <= airRegulationVersion.reviewThrough;
}

/** Keep the actual operating date, not the date the form was opened. */
export function normalizeAirDate(raw: string | undefined) {
  if (!raw || !/^[1-9]\d{3}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/.test(raw)) return;
  const date = new Date(raw + "T00:00:00.000Z");
  if (Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === raw) return raw;
}

// Annex 8 part II 3.8.3 has its own dates inside one legal snapshot.
// This is a published table, not approval of other rules for a future date.
export const dryGrindingLimitChange = "2028-01-01";

export function dryGrindingDustLimit(date: string) {
  return date < dryGrindingLimitChange ? 50 : 20;
}

export const airSources = {
  lawLatest: { label: "Aktuální znění zákona č. 201/2012 Sb.", href: "https://e-sbirka.gov.cz/sb/2012/201" },
  decreeLatest: { label: "Aktuální znění vyhlášky č. 415/2012 Sb.", href: "https://e-sbirka.gov.cz/sb/2012/415" },
  annex2: { label: "Zákon č. 201/2012 Sb., příloha č. 2", href: law + "#pril_2" },
  classification: { label: "Zákon č. 201/2012 Sb., § 4a a § 4b", href: law + "#par_4a" },
  lawClassificationDecision: { label: "Zákon č. 201/2012 Sb., § 4a odst. 4 – zařazení v řízení", href: law + "#par_4a-odst_4" },
  lawLimits: { label: "Zákon č. 201/2012 Sb., § 4", href: law + "#par_4" },
  lawMeasure: { label: "Zákon č. 201/2012 Sb., § 6", href: law + "#par_6" },
  lawProtocol: { label: "Zákon č. 201/2012 Sb., § 34 odst. 2 písm. b)", href: law + "#par_34-odst_2-pism_b" },
  ispopMeasurement: { label: "ISPOP: formuláře pro termín a výsledek měření", href: "https://www.ispop.cz/nasazeni-formularu-jednorazoveho-mereni-emisi-f_ovz_term_jme-a-f_ovz_jme/" },
  lawMeasureContinuous: { label: "Zákon č. 201/2012 Sb., příloha č. 4", href: law + "#pril_4" },
  lawAnnex4Spot: { label: "Příloha č. 4 zákona, část A", href: law + "#pril_4-cast_A" },
  lawContinuousCombustion: { label: "Příloha č. 4 zákona, část B body 1.1 a 1.2", href: law + "#pril_4-bod_1-bod_1" },
  lawContinuousLargeException: { label: "Příloha č. 4 zákona, část B body 2 a 3", href: law + "#pril_4-bod_2" },
  lawContinuousCement: { label: "Příloha č. 4 zákona, část B bod 1.3", href: law + "#pril_4-bod_1-bod_3" },
  lawContinuousSolvents: { label: "Příloha č. 4 zákona, část B bod 1.4", href: law + "#pril_4-bod_1-bod_4" },
  lawContinuousTitanium: { label: "Příloha č. 4 zákona, část B bod 1.5", href: law + "#pril_4-bod_1-bod_5" },
  lawContinuousWaste: { label: "Příloha č. 4 zákona, část B bod 1.6 a body 4 až 6", href: law + "#pril_4-bod_1-bod_6" },
  lawContinuousOther: { label: "Příloha č. 4 zákona, část B bod 1.7", href: law + "#pril_4-bod_1-bod_7" },
  lawPermit: { label: "Zákon č. 201/2012 Sb., § 11, § 12 a příloha č. 7", href: law + "#par_11" },
  lawPermitContent: { label: "Zákon č. 201/2012 Sb., § 12 odst. 4", href: law + "#par_12-odst_4" },
  lawOperatingRules: { label: "Zákon č. 201/2012 Sb., § 12 odst. 4 písm. d)", href: law + "#par_12-odst_4-pism_d" },
  lawDispersion: { label: "Zákon č. 201/2012 Sb., § 11 odst. 8", href: law + "#par_11-odst_8" },
  lawExpertReport: { label: "Zákon č. 201/2012 Sb., § 11 odst. 7", href: law + "#par_11-odst_7" },
  lawCompensation: { label: "Zákon č. 201/2012 Sb., § 11 odst. 4", href: law + "#par_11-odst_4" },
  lawDistance: { label: "Zákon č. 201/2012 Sb., § 12a a příloha č. 2a", href: law + "#par_12a" },
  lawDuties: { label: "Zákon č. 201/2012 Sb., § 17", href: law + "#par_17" },
  lawListedPermit: { label: "Zákon č. 201/2012 Sb., § 17 odst. 3 písm. a) – provoz podle povolení", href: law + "#par_17-odst_3-pism_a" },
  lawLivestock: { label: "Zákon č. 201/2012 Sb., § 17 odst. 4", href: law + "#par_17-odst_4" },
  lawSmallHeating: { label: "Zákon č. 201/2012 Sb., § 17 odst. 1 písm. g) a h)", href: law + "#par_17-odst_1-pism_g" },
  decreePeriods: { label: "Vyhláška č. 415/2012 Sb., § 3", href: decree + "#par_3" },
  decreeWasteInitial: { label: "Vyhláška č. 415/2012 Sb., § 3 odst. 1 a 2", href: decree + "#par_3-odst_2" },
  decreeAnnex4Spot: { label: "Vyhláška č. 415/2012 Sb., § 3 odst. 5", href: decree + "#par_3-odst_5" },
  decreeLargeSpot: { label: "Vyhláška č. 415/2012 Sb., § 3 odst. 3 písm. c) bod 2 a odst. 4", href: decree + "#par_3-odst_3-pism_c-bod_2" },
  decreeCalculation: { label: "Vyhláška č. 415/2012 Sb., § 12", href: decree + "#par_12" },
  decreeCombustion: { label: "Vyhláška č. 415/2012 Sb., § 13, § 14 a příloha č. 2", href: decree + "#pril_2" },
  decreeTransition: { label: "Vyhláška č. 398/2025 Sb., čl. II", href: "https://e-sbirka.gov.cz/sb/2025/398" },
  decreeWasteCombustion: { label: "Vyhláška č. 415/2012 Sb., příloha č. 4 – tepelné zpracování odpadu", href: decree + "#pril_4" },
  decreeSolvents: { label: "Vyhláška č. 415/2012 Sb., § 22 a příloha č. 5", href: decree + "#pril_5" },
  decreeCoating: { label: "Příloha č. 5, část II bod 4.1 – nanášení nátěrů", href: decree + "#pril_5-bod_4-bod_1" },
  decreeWoodCoating: { label: "Příloha č. 5, část II bod 4.2 – nátěry dřevěných povrchů", href: decree + "#pril_5-bod_4-bod_2" },
  decreeComposite: { label: "Příloha č. 5, část II bod 9 – výroba kompozitů", href: decree + "#pril_5-bod_9" },
  decreePetrol: { label: "Vyhláška č. 415/2012 Sb., příloha č. 6 – nakládání s benzinem", href: decree + "#pril_6" },
  decreeOtherLimits: { label: "Vyhláška č. 415/2012 Sb., příloha č. 8", href: decree + "#pril_8" },
  decreeDryGrinding: { label: "Příloha č. 8, část II bod 3.8.3 – suché broušení a účinnost limitů", href: decree + "#pril_8-bod_8-bod_3" },
  decreeGeneralLimits: { label: "Vyhláška č. 415/2012 Sb., § 25 a příloha č. 9", href: decree + "#pril_9" },
  decreeRecords: { label: "Vyhláška č. 415/2012 Sb., přílohy č. 10 a 11", href: decree + "#pril_10" },
  decreeMonitoring: { label: "Vyhláška č. 415/2012 Sb., příloha č. 19", href: decree + "#pril_19" },
  decreeDistance: { label: "Vyhláška č. 415/2012 Sb., příloha č. 20", href: decree + "#pril_20" },
  lawFee: { label: "Zákon č. 201/2012 Sb., § 15 a příloha č. 9", href: law + "#par_15" },
  reserveGuidance: {
    label: "Stanovisko MŽP k záložním zdrojům z 8. 8. 2025 – doplňkový výklad",
    href: "https://mzp.gov.cz/system/files/2025-08/OOO-Stanovisko_zalozni_zdroje_zjistovani_emisi_RS-2025080804.pdf"
  },
  monitoringGuidance: {
    label: "Otázky a odpovědi MŽP ke sledování provozního parametru z 19. 3. 2026",
    href: "https://mzp.gov.cz/system/files/2026-03/OOO-FAQ_provozni_parametr-20260319.pdf"
  },
  noxGuidance: {
    label: "Stanovisko MŽP k limitům NOₓ z 19. 3. 2026",
    href: "https://mzp.gov.cz/system/files/2026-03/OOO-Stanovisko_Vyjimka_NOx-20260319.pdf"
  }
} as const;

export type AirSourceRef = keyof typeof airSources;

export function operatingHref2027(ref: AirSourceRef) {
  return airSources[ref].href.replace(law, "https://e-sbirka.gov.cz/sb/2012/201/2027-01-01")
    .replace(decree, "https://e-sbirka.gov.cz/sb/2012/415/2027-01-01");
}
