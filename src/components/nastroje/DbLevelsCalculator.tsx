"use client";

import { useToolText } from "./use-tool-text";
import { levelsText } from "./text/levels";

import { useRef, useState } from "react";
import { NastrojFormula } from "@/components/nastroje/NastrojFormula";
import {
  averageSoundLevelsDb,
  formatDb,
  formatNumber,
  formatPlain,
  parseDecimalInput,
  parseLevelInputs,
  soundLevelContributions,
  subtractSoundLevelDb,
  timeWeightedLevelDb
} from "@/lib/nastroje/math";

type Mode = "sum" | "subtract" | "average";
type LevelRow = { id: string; label: string; value: string; hours: string };
type Preset = { label: string; rows?: [string, string, string?][]; total?: string; part?: string };

const MAX_ROWS = 20;

const MODES: [Mode, string][] = [
  ["sum", "Sčítání"],
  ["subtract", "Odečet"],
  ["average", "Průměr"]
];

const PRESETS: Record<Mode, Preset[]> = {
  sum: [
    { label: "Dva stejné zdroje: 2 × 50 dB", rows: [["Zdroj A", "50"], ["Zdroj B", "50"]] },
    { label: "Slabší zdroj o 10 dB: 60 + 50 dB", rows: [["Zdroj A", "60"], ["Zdroj B", "50"]] },
    {
      label: "Čtyři stejné zdroje: 4 × 50 dB",
      rows: [["Zdroj A", "50"], ["Zdroj B", "50"], ["Zdroj C", "50"], ["Zdroj D", "50"]]
    }
  ],
  subtract: [
    { label: "Pozadí o 10 dB nižší", total: "60", part: "50" },
    { label: "Pozadí o 6 dB nižší", total: "58", part: "52" },
    { label: "Pozadí o 2 dB nižší", total: "52", part: "50" }
  ],
  average: [
    { label: "Tři měření: 62, 65, 68 dB", rows: [["Měření 1", "62"], ["Měření 2", "65"], ["Měření 3", "68"]] },
    {
      label: "Směna po činnostech: 2 h + 4 h + 2 h",
      rows: [
        ["Činnost A", "85", "2"],
        ["Činnost B", "80", "4"],
        ["Činnost C", "70", "2"]
      ]
    }
  ]
};

function levelsWord(n: number): string {
  if (n === 1) return "hladinu";
  return n >= 2 && n <= 4 ? "hladiny" : "hladin";
}

function getRowName(tx: (s: string) => string, row: LevelRow | undefined, index: number): string {
  return row?.label.trim() || `${tx("řádek")} ${index + 1}`;
}

function sharePct(value: number): string {
  return `${formatNumber(value, value < 10 ? 1 : 0)}\u00a0%`;
}

/** 10^(L/10) terms of a worked example, e.g. 10^4,8 + 10^4,5. */
function ExampleTerms({ levels, weights }: { levels: number[]; weights?: number[] }) {
  const shown = levels.slice(0, 4);
  return (
    <>
      {shown.map((l, i) => (
        <span key={i}>
          {i > 0 ? " + " : ""}
          {weights ? `${formatPlain(weights[i], 2)} · ` : ""}10<sup>{formatPlain(l / 10, 2)}</sup>
        </span>
      ))}
      {levels.length > shown.length ? " + …" : ""}
    </>
  );
}

export function DbLevelsCalculator() {
  const tx = useToolText(levelsText);
  const rowName = (row: LevelRow | undefined, index: number) => getRowName(tx, row, index);
  const nextId = useRef(3);
  const [mode, setMode] = useState<Mode>("sum");
  const [rows, setRows] = useState<LevelRow[]>([
    { id: "r1", label: tx("Zdroj A"), value: "48", hours: "" },
    { id: "r2", label: tx("Zdroj B"), value: "45", hours: "" }
  ]);
  const [totalForSubtract, setTotalForSubtract] = useState("55");
  const [partForSubtract, setPartForSubtract] = useState("50");

  function makeRow(label: string, value = "", hours = ""): LevelRow {
    return { id: `r${nextId.current++}`, label, value, hours };
  }

  function applyPreset(preset: Preset) {
    if (preset.rows) setRows(preset.rows.map(([label, value, hours = ""]) => makeRow(tx(label), value, hours)));
    if (preset.total !== undefined) setTotalForSubtract(preset.total);
    if (preset.part !== undefined) setPartForSubtract(preset.part);
  }

  function updateRow(id: string, patch: Partial<LevelRow>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  const parsed = parseLevelInputs(rows.map((r) => r.value), mode === "average" ? rows.map(r => r.hours) : undefined);
  const levelRows = parsed.rowIndex.map((i) => rows[i]);
  const levels = parsed.levels;

  // Durations count only when every row with a level has one; a partly filled column is an error.
  const hoursText = parsed.rowIndex.map((i) => rows[i].hours.trim());
  const timed = mode === "average" && hoursText.some((t) => t !== "");
  const hours = hoursText.map((t) => parseDecimalInput(t));
  const invalidHoursAt = timed ? hours.findIndex((t) => !Number.isFinite(t) || t <= 0) : -1;

  let error: string | null = null;
  if (mode !== "subtract") {
    if (parsed.invalidRows.length > 0) {
      const i = parsed.invalidRows[0];
      error = rows[i].value.trim()
        ? `${tx("Hladina u „")}${rowName(rows[i], i)}${tx("“ není číslo. Opravte ji, nebo řádek odeberte.")}`
        : `${tx("U „")}${rowName(rows[i], i)}${tx("“ je vyplněna pouze doba. Doplňte hladinu, nebo dobu vymažte.")}`;
    } else if (levels.length === 0) {
      error = tx("Zadejte alespoň jednu hladinu.");
    } else if (invalidHoursAt >= 0) {
      const name = rowName(levelRows[invalidHoursAt], parsed.rowIndex[invalidHoursAt]);
      error =
        hoursText[invalidHoursAt] === ""
          ? `${tx("Doplňte dobu u „")}${name}${tx("“, nebo dobu vymažte u všech řádků.")}`
          : `${tx("Doba u „")}${name}${tx("“ musí být kladné číslo v hodinách.")}`;
    }
  }

  const contributions = error || mode === "subtract" ? null : soundLevelContributions(levels, timed ? hours : undefined);
  const average = !error && mode === "average" && !timed ? averageSoundLevelsDb(levels) : null;
  const timedAverage = !error && timed ? timeWeightedLevelDb(levels, hours) : null;
  const subtraction =
    mode === "subtract"
      ? subtractSoundLevelDb(parseDecimalInput(totalForSubtract), parseDecimalInput(partForSubtract))
      : null;

  const mathError =
    (contributions && "error" in contributions && contributions.error) ||
    (average && "error" in average && average.error) ||
    (timedAverage && "error" in timedAverage && timedAverage.error) ||
    (subtraction && "error" in subtraction && subtraction.error) ||
    null;
  const shownError = error ?? (mathError ? tx(mathError) : null);
  const invalidRowSet = new Set(mode === "subtract" ? [] : parsed.invalidRows);
  const invalidHoursRow = invalidHoursAt >= 0 ? parsed.rowIndex[invalidHoursAt] : -1;
  const contrib = !shownError && contributions && !("error" in contributions) ? contributions : null;
  const loudest = contrib ? contrib.items[contrib.loudestIndex] : null;
  const loudestRow = contrib ? levelRows[contrib.loudestIndex] : undefined;
  const arithmeticMean = levels.length > 0 ? levels.reduce((a, l) => a + l, 0) / levels.length : 0;
  const blankNote =
    parsed.blankRows.length > 0
      ? ` ${tx("Prázdné řádky (")}${parsed.blankRows.length}${tx(") nezapočítáváme.")}`
      : "";
  const levelGap = parseDecimalInput(totalForSubtract) - parseDecimalInput(partForSubtract);

  return (
    <div className="nastroj-panel">
      <div className="nastroj-mode-tabs" role="group" aria-label={tx("Režim výpočtu")}>
        {MODES.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            className={mode === id ? "is-active" : undefined}
            onClick={() => setMode(id)}
          >
            {tx(label)}
          </button>
        ))}
      </div>

      <div className="nastroj-chip-row" role="group" aria-label={tx("Příklady k vyzkoušení")}>
        <span className="nastroj-chip-row-label" aria-hidden="true">
          {tx("Příklady:")}
        </span>
        {PRESETS[mode].map((preset) => (
          <button key={preset.label} type="button" className="nastroj-chip" onClick={() => applyPreset(preset)}>
            {tx(preset.label)}
          </button>
        ))}
      </div>

      <div className="nastroj-grid">
        {mode !== "subtract" ? (
          <div className="nastroj-form">
            <div
              className={`nastroj-level-row nastroj-level-head${mode === "average" ? " nastroj-level-row--timed" : ""}`}
              aria-hidden="true"
            >
              <span>{tx("Název")}</span>
              <span>{tx("Hladina")}</span>
              {mode === "average" ? <span>{tx("Doba")}</span> : null}
            </div>
            {rows.map((row, index) => (
              <div
                key={row.id}
                className={`nastroj-level-row${mode === "average" ? " nastroj-level-row--timed" : ""}`}
              >
                <input
                  aria-label={`${tx("Název řádku")} ${index + 1}`}
                  value={row.label}
                  maxLength={40}
                  onChange={(e) => updateRow(row.id, { label: e.target.value })}
                  placeholder={`${tx("Zdroj")} ${index + 1}`}
                />
                <div className="nastroj-input-row">
                  <input
                    aria-label={`${tx("Hladina v dB,")} ${rowName(row, index)}`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={row.value}
                    placeholder="dB"
                    aria-invalid={invalidRowSet.has(index) || undefined}
                    onChange={(e) => updateRow(row.id, { value: e.target.value })}
                  />
                  <span className="nastroj-unit">dB</span>
                </div>
                {mode === "average" ? (
                  <div className="nastroj-input-row">
                    <input
                      aria-label={`${tx("Doba v hodinách,")} ${rowName(row, index)}`}
                      inputMode="decimal"
                      autoComplete="off"
                      value={row.hours}
                      placeholder="—"
                      aria-invalid={invalidHoursRow === index || undefined}
                      onChange={(e) => updateRow(row.id, { hours: e.target.value })}
                    />
                    <span className="nastroj-unit">h</span>
                  </div>
                ) : null}
                <button
                  type="button"
                  className="nastroj-icon-btn"
                  aria-label={`${tx("Odebrat")} ${rowName(row, index)}`}
                  disabled={rows.length <= 1}
                  onClick={() => setRows((prev) => prev.filter((r) => r.id !== row.id))}
                >
                  ×
                </button>
              </div>
            ))}
            <button
              type="button"
              className="button nastroj-btn nastroj-btn--ghost nastroj-add-btn"
              disabled={rows.length >= MAX_ROWS}
              onClick={() =>
                setRows((prev) => [
                  ...prev,
                  makeRow(mode === "average" ? `${tx("Měření")} ${prev.length + 1}` : `${tx("Zdroj")} ${String.fromCharCode(65 + prev.length)}`)
                ])
              }
            >
              {tx("+ Přidat hladinu")}
            </button>
            {mode === "average" ? (
              <p className="nastroj-field-hint">
                {tx("Bez doby počítáme průměr stejně dlouhých intervalů. Když vyplníte dobu u všech řádků, vyjde ekvivalentní hladina za celou dobu a přepočet na osmihodinovou směnu.")}
              </p>
            ) : null}
          </div>
        ) : (
          <form className="nastroj-form" onSubmit={(e) => e.preventDefault()} noValidate>
            <label className="nastroj-field">
              <span>
                {tx("Celková hladina L")}<sub>tot</sub> {tx("(zdroj i pozadí)")}
              </span>
              <div className="nastroj-input-row">
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  value={totalForSubtract}
                  onChange={(e) => setTotalForSubtract(e.target.value)}
                />
                <span className="nastroj-unit">dB</span>
              </div>
            </label>
            <label className="nastroj-field">
              <span>
                {tx("Odečítaná hladina L")}<sub>part</sub> {tx("(např. pozadí bez zdroje)")}
              </span>
              <div className="nastroj-input-row">
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  value={partForSubtract}
                  onChange={(e) => setPartForSubtract(e.target.value)}
                />
                <span className="nastroj-unit">dB</span>
              </div>
            </label>
            <p className="nastroj-field-hint">
              {tx("Typické použití je odečet hluku pozadí: celková hladina se měří se zdrojem v provozu, pozadí při vypnutém zdroji.")}
            </p>
          </form>
        )}

        <div className="nastroj-result" aria-live="polite">
          {shownError ? (
            <p className="nastroj-result-error">{shownError}</p>
          ) : mode === "sum" && contrib && loudest ? (
            <>
              <p className="nastroj-result-label">{tx("Celková hladina")}</p>
              <p className="nastroj-result-value">{formatDb(contrib.totalDb)}</p>
              {levels.length >= 2 ? (
                <p className="nastroj-result-meta">
                  O {formatNumber(contrib.totalDb - loudest.levelDb, 1)} {tx("dB víc než nejhlasitější zdroj (")}
                  {rowName(loudestRow, parsed.rowIndex[contrib.loudestIndex])}, {formatDb(loudest.levelDb)}).
                </p>
              ) : null}
              <p className="nastroj-result-meta">
                {tx("Sčítáme")} {levels.length} {tx(levelsWord(levels.length))}.{blankNote}
              </p>
            </>
          ) : mode === "average" && timedAverage && !("error" in timedAverage) ? (
            <>
              <p className="nastroj-result-label nastroj-result-label--plain">
                {tx("Ekvivalentní hladina za")} {formatPlain(timedAverage.totalHours, 2)} h
              </p>
              <p className="nastroj-result-value">{formatDb(timedAverage.equivalentDb)}</p>
              <div className="nastroj-result-block">
                <p className="nastroj-result-label nastroj-result-label--plain">
                  {tx("Přepočet na 8 h, L")}<sub>EX,8h</sub>
                </p>
                <p className="nastroj-result-value nastroj-result-value--sm">{formatDb(timedAverage.normalizedDb)}</p>
                <p className="nastroj-result-meta">{tx("Pro denní expozici zadejte ekvivalentní hladiny vážené A a dobu všech činností za pracovní den.")}</p>
              </div>
              <p className="nastroj-result-meta">
                {tx("Průměrujeme")} {levels.length} {tx(levelsWord(levels.length))} {tx("podle doby trvání.")}{blankNote}
              </p>
            </>
          ) : mode === "average" && average && !("error" in average) ? (
            <>
              <p className="nastroj-result-label">{tx("Energetický průměr")}</p>
              <p className="nastroj-result-value">{formatDb(average.value)}</p>
              {average.value - arithmeticMean >= 0.05 ? (
                <p className="nastroj-result-meta">
                  {tx("Aritmetický průměr")} {formatDb(arithmeticMean)} {tx("je o")} {formatNumber(average.value - arithmeticMean, 1)} {tx("dB nižší: hlasitější hodnoty mají v energetickém průměru větší váhu.")}
                </p>
              ) : null}
              <p className="nastroj-result-meta">
                {tx("Průměrujeme")} {levels.length} {tx(levelsWord(levels.length))} {tx("stejné délky.")}{blankNote}
              </p>
            </>
          ) : mode === "subtract" && subtraction && !("error" in subtraction) ? (
            <>
              <p className="nastroj-result-label">{tx("Hladina po odečtení")}</p>
              <p className="nastroj-result-value">{formatDb(subtraction.value)}</p>
              <p className="nastroj-result-meta">
                {tx("Korekce −")}{formatNumber(subtraction.correctionDb, 1)} {tx("dB při rozdílu hladin")} {formatNumber(levelGap, 1)} dB.
              </p>
              {levelGap < 3 ? (
                <p className="nastroj-result-warning">
                  {tx("Rozdíl hladin je jen")} {formatNumber(levelGap, 1)} {tx("dB. Odchylka celkové hladiny se ve výsledku zvětší asi")}{" "}
                  {formatNumber(subtraction.sensitivity, 1)}{tx("×, výsledek proto berte jako hrubý odhad.")}
                </p>
              ) : levelGap >= 10 ? (
                <p className="nastroj-result-meta">{tx("Při rozdílu hladin 10 dB a více je korekce menší než 0,5 dB.")}</p>
              ) : null}
            </>
          ) : null}
        </div>
      </div>

      {contrib && levels.length >= 2 ? (
        <section className="nastroj-contrib" aria-label={tx("Příspěvky jednotlivých hladin")}>
          <h3>{mode === "sum" ? tx("Příspěvky zdrojů k součtu") : timed ? tx("Podíl činností na expozici") : tx("Podíl hodnot na průměru")}</h3>
          <div className="nastroj-applet-table-wrap">
            <table className="nastroj-table">
              <thead>
                <tr>
                  <th scope="col">{mode === "sum" ? tx("Zdroj") : tx("Řádek")}</th>
                  <th scope="col" className="num">
                    {tx("Hladina")}
                  </th>
                  {timed ? (
                    <th scope="col" className="num">
                      {tx("Doba")}
                    </th>
                  ) : null}
                  <th scope="col">{tx("Podíl zvukové energie")}</th>
                  <th scope="col" className="num">
                    {tx("Proti nejhlasitějšímu")}
                  </th>
                  {mode === "sum" ? (
                    <th scope="col" className="num">
                      {tx("Součet bez zdroje")}
                    </th>
                  ) : null}
                </tr>
              </thead>
              <tbody>
                {contrib.items.map((item, i) => {
                  const row = levelRows[i];
                  const isLoudest = i === contrib.loudestIndex;
                  return (
                    <tr key={row?.id ?? i} className={isLoudest ? "is-highlight" : undefined}>
                      <th scope="row">{rowName(row, parsed.rowIndex[i])}</th>
                      <td className="num">{formatDb(item.levelDb)}</td>
                      {timed ? <td className="num">{formatPlain(hours[i], 2)} h</td> : null}
                      <td>
                        <span className="nastroj-meter">
                          <span className="nastroj-meter-track" aria-hidden="true">
                            <span className="nastroj-meter-fill" style={{ width: `${item.sharePct}%` }} />
                          </span>
                          <span className="nastroj-meter-value">{sharePct(item.sharePct)}</span>
                        </span>
                      </td>
                      <td className="num">
                        {item.deltaToLoudestDb === 0 ? tx("nejhlasitější") : `−${formatNumber(-item.deltaToLoudestDb, 1)} dB`}
                      </td>
                      {mode === "sum" ? (
                        <td className="num">
                          {item.totalWithoutDb === null || item.reductionIfRemovedDb === null
                            ? "—"
                            : `${formatDb(item.totalWithoutDb)} (−${formatNumber(item.reductionIfRemovedDb, 1)} dB)`}
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {mode === "sum" ? (
            <p className="nastroj-field-hint">
              {tx("Sloupec „Součet bez zdroje“ ukazuje, o kolik celková hladina klesne, když zdroj odstavíte nebo odstíníte.")}
            </p>
          ) : null}
        </section>
      ) : null}

      <NastrojFormula note={tx("Pracujte s hladinami stejného druhu, se stejnou frekvenční váhou (např. vše v dB(A)). Kalkulačka nepřevádí spektra ani váhové filtry. Decibely se nesčítají aritmeticky: 50 dB + 50 dB je 53 dB, ne 100 dB.")}>
        {mode === "sum" ? (
          <>
            <p>{tx("Každou hladinu převedeme na zvukovou energii, energie sečteme a výsledek vrátíme do decibelů:")}</p>
            <p className="nastroj-eq" role="math">
              L<sub>{tx("celk")}</sub> = 10 · log<sub>10</sub>( Σ 10<sup>Lᵢ/10</sup> )
            </p>
            {contrib ? (
              <p>
                {tx("S Vašimi hodnotami: 10 · log")}<sub>10</sub>( <ExampleTerms levels={levels} /> ) ={" "}
                <strong>{formatDb(contrib.totalDb)}</strong>.
              </p>
            ) : null}
            <p>
              {tx("Dva stejné zdroje dají o 3 dB víc než jeden, čtyři stejné o 6 dB. Zdroj o 10 dB slabší přidá jen 0,4 dB, proto snížení hluku přinese nejvíc u nejhlasitějšího zdroje.")}
            </p>
          </>
        ) : null}
        {mode === "subtract" ? (
          <>
            <p>{tx("Z celkové zvukové energie odebereme energii odečítané hladiny:")}</p>
            <p className="nastroj-eq" role="math">
              L<sub>{tx("zbytek")}</sub> = 10 · log<sub>10</sub>( 10<sup>L<sub>tot</sub>/10</sup> − 10<sup>L<sub>part</sub>/10</sup> )
            </p>
            <p>
              {tx("Čím menší je rozdíl obou hladin, tím víc se ve výsledku projeví nejistota měření. Při rozdílu 3 dB se odchylka celkové hladiny ve výsledku zvětší asi dvakrát, při rozdílu 1 dB téměř pětkrát.")}
            </p>
          </>
        ) : null}
        {mode === "average" ? (
          <>
            <p>{tx("Energetický průměr odpovídá průměrné zvukové energii, ne průměru čísel v dB:")}</p>
            <p className="nastroj-eq" role="math">
              L<sub>avg</sub> = 10 · log<sub>10</sub>( (1/n) · Σ 10<sup>Lᵢ/10</sup> )
            </p>
            <p>{tx("Když zadáte doby trvání tᵢ, vážíme každou hladinu svou dobou:")}</p>
            <p className="nastroj-eq" role="math">
              L<sub>T</sub> = 10 · log<sub>10</sub>( Σ tᵢ · 10<sup>Lᵢ/10</sup> / Σ tᵢ ), L<sub>EX,8h</sub> = 10 ·
              log<sub>10</sub>( Σ tᵢ · 10<sup>Lᵢ/10</sup> / 8 h )
            </p>
            {timedAverage && !("error" in timedAverage) ? (
              <p>
                {tx("S Vašimi hodnotami: L")}<sub>EX,8h</sub> = 10 · log<sub>10</sub>( (<ExampleTerms levels={levels} weights={hours} />) / 8 ) ={" "}
                <strong>{formatDb(timedAverage.normalizedDb)}</strong>.
              </p>
            ) : average && !("error" in average) ? (
              <p>
                {tx("S Vašimi hodnotami: 10 · log")}<sub>10</sub>( (<ExampleTerms levels={levels} />) / {levels.length} ) ={" "}
                <strong>{formatDb(average.value)}</strong>.
              </p>
            ) : null}
          </>
        ) : null}
      </NastrojFormula>
    </div>
  );
}
