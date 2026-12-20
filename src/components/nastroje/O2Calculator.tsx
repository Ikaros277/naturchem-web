"use client";

import { useToolText } from "./use-tool-text";
import { emissionsText } from "./text/emissions";

import { useId, useState } from "react";
import { NastrojFormula } from "@/components/nastroje/NastrojFormula";
import {
  evaluateO2Recalculation,
  formatMeasure,
  formatNumber,
  formatPlain,
  MOLAR_VOLUME_NORMAL_L,
  parseDecimalInput,
  ppmToMgPerM3,
  type O2Field
} from "@/lib/nastroje/math";

type Unit = "mg/m³" | "ppm";
type SubstanceId = "nox" | "co" | "so2" | "no" | "no2" | "co2" | "o2" | "ch4" | "nh3" | "hcl" | "hf" | "h2s" | "custom";

const DECREE_HREF = "https://e-sbirka.gov.cz/sb/2012/415";

// Vyhláška č. 415/2012 Sb., příloha č. 2 část II bod 3 (nad 0,3 MW a pod 50 MW) a příloha č. 4;
// stejné hodnoty ve znění od 1. 7. 2026 i od 1. 1. 2027.
const PRESETS = [
  { value: 3, label: "plynná a kapalná paliva" },
  { value: 5, label: "pístové spalovací motory" },
  { value: 6, label: "pevná paliva kromě biomasy" },
  { value: 11, label: "biomasa, spalovny odpadu" },
  { value: 15, label: "plynové turbíny" },
  { value: 17, label: "teplovzdušné přímotopné zdroje" }
] as const;

export const SUBSTANCES: readonly { id: SubstanceId; label: string; short: string; molarMass: number | null }[] = [
  { id: "nox", label: "NOₓ vyjádřené jako NO₂ (46,01 g/mol)", short: "NOₓ jako NO₂", molarMass: 46.0055 },
  { id: "co", label: "CO (28,01 g/mol)", short: "CO", molarMass: 28.0101 },
  { id: "so2", label: "SO₂ (64,06 g/mol)", short: "SO₂", molarMass: 64.0638 },
  { id: "no", label: "NO – oxid dusnatý", short: "NO", molarMass: 30.006 },
  { id: "no2", label: "NO₂ – oxid dusičitý", short: "NO₂", molarMass: 46.0055 },
  { id: "co2", label: "CO₂ – oxid uhličitý", short: "CO₂", molarMass: 44.009 },
  { id: "o2", label: "O₂ – kyslík", short: "O₂", molarMass: 31.998 },
  { id: "ch4", label: "CH₄ – methan", short: "CH₄", molarMass: 16.043 },
  { id: "nh3", label: "NH₃ – amoniak", short: "NH₃", molarMass: 17.031 },
  { id: "hcl", label: "HCl – chlorovodík", short: "HCl", molarMass: 36.458 },
  { id: "hf", label: "HF – fluorovodík", short: "HF", molarMass: 20.006 },
  { id: "h2s", label: "H₂S – sirovodík", short: "H₂S", molarMass: 34.076 },
  { id: "custom", label: "Jiná látka – zadám molární hmotnost", short: "zadaná látka", molarMass: null }
];

const MAX_HOURS_PER_YEAR = 8784;

/** Blank optional field → null; otherwise a number in [min, max] or an error. */
function parseOptional(
  raw: string,
  max: number,
  error: string,
  min = 0
): { value: number | null; error: string | null } {
  if (raw.trim() === "") return { value: null, error: null };
  const n = parseDecimalInput(raw);
  if (!Number.isFinite(n) || n < min || n > max) return { value: null, error };
  return { value: n, error: null };
}

export function O2Calculator() {
  const tx = useToolText(emissionsText);
  const id = useId();
  const [cm, setCm] = useState("120");
  const [unit, setUnit] = useState<Unit>("mg/m³");
  const [substanceId, setSubstanceId] = useState<SubstanceId>("nox");
  const [molarMass, setMolarMass] = useState("");
  const [o2m, setO2m] = useState("8,5");
  const [o2ref, setO2ref] = useState("3");
  const [flow, setFlow] = useState("");
  const [hours, setHours] = useState("");

  const substance = SUBSTANCES.find((s) => s.id === substanceId) ?? SUBSTANCES[0];
  const customMolar = parseOptional(molarMass, 1000, tx("Molární hmotnost zadejte v g/mol, např. 46,01 pro NO₂."), 1);
  const molar = substance.molarMass ?? customMolar.value;
  const mgPerM3PerUnit = unit === "mg/m³" ? 1 : molar === null ? null : ppmToMgPerM3(1, molar);

  const flowInput = parseOptional(flow, 1e9, tx("Průtok zadejte jako nezáporné číslo v m³/h."));
  const hoursInput = parseOptional(
    hours,
    MAX_HOURS_PER_YEAR,
    `${tx("Provozní hodiny zadejte v rozsahu 0 až")} ${formatPlain(MAX_HOURS_PER_YEAR)} h.`
  );

  const measuredConcentration = parseDecimalInput(cm);
  const measuredO2 = parseDecimalInput(o2m);
  const referenceO2 = parseDecimalInput(o2ref);
  const result = evaluateO2Recalculation({
    unit,
    measuredConcentration,
    measuredO2,
    referenceO2,
    mgPerM3PerUnit,
    actualDryFlowM3PerH: flowInput.value,
    operatingHoursPerYear: hoursInput.value
  });

  const errorId = `${id}-error`;
  const invalidField: O2Field | null = "error" in result ? result.field : null;
  const fieldA11y = (field: O2Field) =>
    invalidField === field ? { "aria-invalid": true as const, "aria-describedby": errorId } : {};

  const direction =
    "error" in result
      ? null
      : measuredConcentration === 0 ? tx("Při nulové koncentraci zůstává výsledek nulový.")
      : measuredO2 > referenceO2
        ? tx("Naměřený O₂ je vyšší než referenční: spaliny jsou víc zředěné vzduchem, proto je přepočtená koncentrace vyšší než naměřená.")
        : measuredO2 < referenceO2
          ? tx("Naměřený O₂ je nižší než referenční, proto je přepočtená koncentrace nižší než naměřená.")
          : tx("Naměřený a referenční O₂ se shodují, koncentrace se nemění.");

  return (
    <div className="nastroj-panel">
      <p className="nastroj-guide-lead">{tx("Zadejte koncentraci i obsah O₂ pro suchý plyn za stejných podmínek. Referenční O₂ převezměte z podmínek konkrétního emisního limitu.")}</p>
      <div className="nastroj-grid">
        <form className="nastroj-form" onSubmit={(e) => e.preventDefault()} noValidate>
          <div className="nastroj-field emission-wide">
            <label htmlFor={`${id}-cm`}>
              {tx("Naměřená koncentrace c")}<sub>m</sub>
            </label>
            <div className="nastroj-input-row">
              <input
                id={`${id}-cm`}
                inputMode="decimal"
                autoComplete="off"
                value={cm}
                onChange={(e) => setCm(e.target.value)}
                {...fieldA11y("concentration")}
              />
              <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)} aria-label={tx("Jednotka koncentrace")}>
                <option value="mg/m³">mg/m³</option>
                <option value="ppm">ppm</option>
              </select>
            </div>
            <p className="nastroj-field-hint">{tx("Suchý plyn za normálních podmínek, při naměřeném O₂.")}</p>
          </div>

          {unit === "ppm" ? (
            <div className="nastroj-field emission-wide">
              <label htmlFor={`${id}-substance`}>{tx("Látka pro převod ppm na mg/m³")}</label>
              <select id={`${id}-substance`} value={substanceId} onChange={(e) => setSubstanceId(e.target.value as SubstanceId)}>
                {SUBSTANCES.filter(s => s.id !== "o2").map((s) => (
                  <option key={s.id} value={s.id}>
                    {tx(s.label)}
                  </option>
                ))}
              </select>
              {substanceId === "custom" ? (
                <>
                  <div className="nastroj-input-row">
                    <input
                      id={`${id}-molar`}
                      inputMode="decimal"
                      autoComplete="off"
                      aria-label={tx("Molární hmotnost látky")}
                      placeholder={tx("např. 46,01")}
                      value={molarMass}
                      onChange={(e) => setMolarMass(e.target.value)}
                      aria-invalid={customMolar.error ? true : undefined}
                      aria-describedby={customMolar.error ? `${id}-molar-error` : undefined}
                    />
                    <span className="nastroj-unit">g/mol</span>
                  </div>
                  {customMolar.error ? (
                    <p className="nastroj-field-error" id={`${id}-molar-error`}>
                      {customMolar.error}
                    </p>
                  ) : null}
                </>
              ) : null}
            </div>
          ) : null}

          <div className="nastroj-field">
            <label htmlFor={`${id}-o2m`}>
              {tx("Naměřený O")}<sub>2,m</sub>
            </label>
            <div className="nastroj-input-row">
              <input
                id={`${id}-o2m`}
                inputMode="decimal"
                autoComplete="off"
                value={o2m}
                onChange={(e) => setO2m(e.target.value)}
                {...fieldA11y("measuredO2")}
              />
              <span className="nastroj-unit">{tx("% obj.")}</span>
            </div>
          </div>

          <div className="nastroj-field">
            <label htmlFor={`${id}-o2ref`}>
              {tx("Referenční O")}<sub>2,ref</sub>
            </label>
            <div className="nastroj-input-row">
              <input
                id={`${id}-o2ref`}
                inputMode="decimal"
                autoComplete="off"
                value={o2ref}
                onChange={(e) => setO2ref(e.target.value)}
                {...fieldA11y("referenceO2")}
              />
              <span className="nastroj-unit">{tx("% obj.")}</span>
            </div>
          </div>
          <div className="emission-wide">
            <div className="nastroj-preset-grid" role="group" aria-label={tx("Typický referenční O₂ podle druhu zdroje")}>
              {PRESETS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  className="nastroj-preset"
                  aria-pressed={referenceO2 === p.value}
                  onClick={() => setO2ref(String(p.value))}
                >
                  <strong>{p.value} %</strong>
                  <span>{tx(p.label)}</span>
                </button>
              ))}
            </div>
            <p className="nastroj-field-hint">
              {tx("Typické hodnoty podle")}{" "}
              <a href={`${DECREE_HREF}#pril_2`} target="_blank" rel="noreferrer">
                {tx("vyhlášky č. 415/2012 Sb.")} <span aria-hidden="true">↗</span>
              </a>{" "}
              {tx("pro spalovací zdroje nad 0,3 MW a pod 50 MW a pro spalovny odpadu. U zdrojů od 50 MW platí 6 % pro pevná paliva včetně biomasy a 15 % pro pístové motory i plynové turbíny. Závazný referenční O₂ najdete u emisního limitu Vašeho zdroje ve vyhlášce nebo v povolení provozu.")}
            </p>
          </div>

          <details className="nastroj-more">
            <summary>{tx("Hmotnostní tok a roční emise (volitelné)")}</summary>
          <fieldset className="nastroj-fieldset">
            <legend className="sr-only">{tx("Hmotnostní tok a roční emise")}</legend>
            <div className="nastroj-field">
              <label htmlFor={`${id}-flow`}>{tx("Průtok suchých spalin V̇")}</label>
              <div className="nastroj-input-row">
                <input
                  id={`${id}-flow`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={flow}
                  onChange={(e) => setFlow(e.target.value)}
                  placeholder={tx("např. 4 500")}
                  aria-invalid={flowInput.error ? true : undefined}
                  aria-describedby={`${id}-flow-hint${flowInput.error ? ` ${id}-flow-error` : ""}`}
                />
                <span className="nastroj-unit">m³/h</span>
              </div>
              <p className="nastroj-field-hint" id={`${id}-flow-hint`}>
                {tx("Skutečný průtok za normálních podmínek při naměřeném O₂, jak ho uvádí protokol.")}
              </p>
              {flowInput.error ? (
                <p className="nastroj-field-error" id={`${id}-flow-error`}>
                  {flowInput.error}
                </p>
              ) : null}
            </div>
            <div className="nastroj-field">
              <label htmlFor={`${id}-hours`}>{tx("Provozní hodiny za rok")}</label>
              <div className="nastroj-input-row">
                <input
                  id={`${id}-hours`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder={tx("např. 6 000")}
                  aria-invalid={hoursInput.error ? true : undefined}
                  aria-describedby={hoursInput.error ? `${id}-hours-error` : undefined}
                />
                <span className="nastroj-unit">h</span>
              </div>
              {hoursInput.error ? (
                <p className="nastroj-field-error" id={`${id}-hours-error`}>
                  {hoursInput.error}
                </p>
              ) : null}
            </div>
          </fieldset>
          </details>
        </form>

        <div className="nastroj-result" aria-live="polite">
          {"error" in result ? (
            <p className="nastroj-result-error" id={errorId}>
              {tx(result.error)}
            </p>
          ) : (
            <>
              <p className="nastroj-result-label">{tx("Koncentrace při referenčním O₂")} {formatPlain(referenceO2)} %</p>
              <p className="nastroj-result-value">
                {formatMeasure(result.referenceValue)} <span>{unit}</span>
              </p>
              {unit === "ppm" ? (
                result.referenceMgPerM3 !== null ? (
                  <p className="nastroj-result-value nastroj-result-value--sm">
                    ≈ {formatMeasure(result.referenceMgPerM3)} <span>mg/m³ ({tx(substance.short)})</span>
                  </p>
                ) : (
                  <p className="nastroj-result-meta">{tx("Pro převod na mg/m³ zadejte molární hmotnost látky.")}</p>
                )
              ) : null}

              <div className="nastroj-result-block">
                <p className="nastroj-result-meta">
                  {tx("Přepočítací faktor")} <strong>{formatNumber(result.factor, 3)}</strong> = (21 − {formatPlain(referenceO2)}) / (21 −{" "}
                  {formatPlain(measuredO2)}) = {formatPlain(21 - referenceO2)} / {formatPlain(21 - measuredO2)}
                </p>
                <p className="nastroj-result-meta">{direction}</p>
              </div>

              {result.o2SensitivityPct === null ? (
                <p className="nastroj-result-warning">
                  {tx("O₂ je příliš blízko 21 %. Při zvýšení o 0,1 procentního bodu už přepočet nelze použít. Ověřte vstupy.")}
                </p>
              ) : result.o2SensitivityPct >= 2 && measuredConcentration > 0 ? (
                <p className="nastroj-result-warning">
                  {tx("Při zvýšení naměřeného O₂ o 0,1 procentního bodu by přepočtená koncentrace vzrostla o")}{" "}
                  {formatPlain(result.o2SensitivityPct, 1)} %.
                </p>
              ) : null}

              {flowInput.value !== null ? (
                <div className="nastroj-result-block">
                  <p className="nastroj-result-label">{tx("Hmotnostní tok")}</p>
                  {result.massFlowGPerH !== null && result.measuredMgPerM3 !== null ? (
                    <>
                      <p className="nastroj-result-value nastroj-result-value--sm">
                        {formatMeasure(result.massFlowGPerH)} <span>g/h</span>
                      </p>
                      <p className="nastroj-result-meta">
                        = {formatMeasure(result.measuredMgPerM3)} mg/m³ × {formatPlain(flowInput.value)} m³/h ={" "}
                        {formatMeasure(result.massFlowGPerH / 1000)} kg/h
                      </p>
                      {result.annualEmissionKg !== null && hoursInput.value !== null ? (
                        <p className="nastroj-result-meta">
                          {tx("Roční emise při")} {formatPlain(hoursInput.value)} {tx("h provozu:")}{" "}
                          <strong>{formatMeasure(result.annualEmissionKg)} kg</strong>
                          {result.annualEmissionKg >= 1000 ? ` (${formatMeasure(result.annualEmissionKg / 1000)} t)` : ""}
                        </p>
                      ) : null}
                    </>
                  ) : (
                    <p className="nastroj-result-meta">{tx("Pro hmotnostní tok z ppm zvolte látku nebo zadejte její molární hmotnost.")}</p>
                  )}
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>

      <NastrojFormula note={tx("Vzorec platí pro suchý plyn; 21 % obj. je zaokrouhlený obsah kyslíku v suchém vzduchu. U tepelného zpracování odpadu stanoví vyhláška případy, kdy se přepočet na referenční O₂ neprovádí, například při spalování v atmosféře obohacené kyslíkem.")}>
        <p>
          {tx("Čím víc vzduchu se do spalin dostane, tím vyšší je obsah kyslíku a tím víc jsou škodliviny zředěné. Emisní limity proto platí pro stanovený referenční obsah kyslíku a naměřenou koncentraci na něj přepočítáme:")}
        </p>
        <p className="nastroj-eq" role="math" aria-label={tx("c ref rovná se c m krát (21 minus O2 ref) děleno (21 minus O2 m)")}>
          c<sub>ref</sub> = c<sub>m</sub> · (21 − O<sub>2,ref</sub>) / (21 − O<sub>2,m</sub>)
        </p>
        {"error" in result ? null : (
          <p>
            {tx("S Vašimi hodnotami:")} {formatPlain(measuredConcentration)} · (21 − {formatPlain(referenceO2)}) / (21 −{" "}
            {formatPlain(measuredO2)}) = {formatPlain(measuredConcentration)} · {formatNumber(result.factor, 3)} ={" "}
            <strong>
              {formatMeasure(result.referenceValue)} {unit}
            </strong>
            .
          </p>
        )}
        <p>
          {tx("Hmotnostní tok počítáme z naměřené koncentrace a skutečného průtoku: ṁ = c")}<sub>m</sub> {tx("· V̇. Obě hodnoty musí platit pro stejný plyn, tedy suchý, za normálních podmínek a při naměřeném O₂. Přepočtená koncentrace patří k průtoku přepočtenému na referenční O₂ (c")}<sub>ref</sub> · V̇<sub>ref</sub> {tx("dává stejný hmotnostní tok), proto ji se skutečným průtokem nenásobíme.")}
        </p>
        <p>
          {tx("Roční emise = hmotnostní tok × provozní hodiny.")}{" "}
          <a href={`${DECREE_HREF}#par_12`} target="_blank" rel="noreferrer">
            {tx("Vyhláška č. 415/2012 Sb., § 12 odst. 1 písm. d)")} <span aria-hidden="true">↗</span>
          </a>{" "}
          {tx("uvádí tento součin s hmotnostním tokem z jednorázového autorizovaného měření jako jeden ze způsobů výpočtu ročních emisí, pokud vystihuje znečišťování lépe než výpočet z měrné výrobní emise.")}
        </p>
        {unit === "ppm" ? (
          <p>
            {tx("Převod ppm na mg/m³ za normálních podmínek (0 °C, 101,325 kPa): c [mg/m³] = c [ppm] · M /")}{" "}
            {formatPlain(MOLAR_VOLUME_NORMAL_L)}{tx(", kde M je molární hmotnost v g/mol a")} {formatPlain(MOLAR_VOLUME_NORMAL_L)}{" "}
            {tx("l/mol je molární objem ideálního plynu. Oxidy dusíku vyhláška vyjadřuje jako NO₂.")}
          </p>
        ) : null}
      </NastrojFormula>
    </div>
  );
}
