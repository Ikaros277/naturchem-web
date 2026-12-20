"use client";

import { useToolText } from "./use-tool-text";
import { emissionsText } from "./text/emissions";

import { useState, type ReactNode } from "react";
import { O2Calculator, SUBSTANCES } from "./O2Calculator";
import {
  convertGas, referenceFactor, massBalance, type GasUnit, type FuelUnit, solventBalance,
  factors, factorEmission, fuelEnergy, energyToGJ, ductFlow
} from "@/lib/nastroje/gas";
import { parseDecimalInput as parse } from "@/lib/nastroje/math";

const modes = [
  "Referenční O₂", "ppm, mg/m³ a %", "Vztažné podmínky", "Tok a roční emise",
  "Emisní faktor", "Bilance VOC", "Průtok a rychlost", "Energie a paliva"
];
const fmt = (n: number) => n.toLocaleString("cs-CZ", { maximumSignificantDigits: 6 });

function useInputs<T extends Record<string, string>>(initial: T) {
  const [values, set] = useState(initial);
  function input(key: keyof T, label: string) {
    return <label className="nastroj-field"><span>{label}</span>
      <input inputMode="decimal" value={values[key]} onChange={e => set({ ...values, [key]: e.target.value })} />
    </label>;
  }
  return { values, input };
}

function Panel({ intro, children, result, note }: {
  intro: string; children: ReactNode; result: ReactNode; note: ReactNode;
}) {
  return <section className="nastroj-panel">
    <p className="nastroj-guide-lead">{intro}</p>
    <div className="nastroj-grid">
      <div className="nastroj-form">{children}</div>
      <div className="nastroj-result" role="status" aria-atomic="true">{result}</div>
    </div>
    <p className="nastroj-field-hint">{note}</p>
  </section>;
}

function Result({ label, value, unit }: { label: string; value: number; unit: string }) {
  return <div className="nastroj-result-block">
    <p className="nastroj-result-label">{label}</p>
    <p className="nastroj-result-value nastroj-result-value--sm">{fmt(value)} <span>{unit}</span></p>
  </div>;
}

function Concentration() {
  const tx = useToolText(emissionsText);
  const [unit, setUnit] = useState<GasUnit>("ppm");
  const [gas, setGas] = useState("co");
  const { values: v, input } = useInputs({ c: "100", t: "0", p: "101,325", m: "" });
  const selected = SUBSTANCES.find(s => s.id === gas) ?? SUBSTANCES[0];
  const mass = selected.molarMass ?? parse(v.m);
  const r = convertGas(parse(v.c), unit, mass, { temperatureC: parse(v.t), pressureKpa: parse(v.p) });
  return <Panel intro={tx("Vyberte složku plynu a jednotku z protokolu. Pro normální podmínky ponechte 0 °C a 101,325 kPa.")}
    note={tx("Pro ideální plyn platí c [mg/m³] = ppm × M / Vm. Objemové ppm odpovídají µmol/mol. Převod zachová vlhkost i obsah O₂. U NOₓ vyjádřených jako NO₂ se používá molární hmotnost NO₂.")}
    result={r ? <>
      <Result label={tx(selected.short)} value={unit === "mg/m³" ? r.ppm : r.mg} unit={unit === "mg/m³" ? "ppm" : "mg/m³"} />
      <Result label={tx("Objemový podíl")} value={unit === "% obj." ? r.ppm : r.pct} unit={unit === "% obj." ? "ppm" : tx("% obj.")} />
      <p className="nastroj-result-meta">M = {fmt(mass)} g/mol, Vm = {fmt(r.volume)} l/mol</p>
    </> : <p>{tx("Zkontrolujte koncentraci (0–100 % obj.), kladnou molární hmotnost, absolutní tlak a teplotu nad −273,15 °C.")}</p>}>
    <label className="nastroj-field emission-wide"><span>{tx("Složka plynu")}</span>
      <select value={gas} onChange={e => setGas(e.target.value)}>
        {SUBSTANCES.map(s => <option key={s.id} value={s.id}>{tx(s.label)}</option>)}
      </select>
    </label>
    {selected.molarMass === null && input("m", tx("Molární hmotnost (g/mol)"))}
    <label className="nastroj-field"><span>{tx("Vstupní jednotka")}</span>
      <select value={unit} onChange={e => setUnit(e.target.value as GasUnit)}>
        <option>ppm</option><option>mg/m³</option><option value="% obj.">{tx("% obj.")}</option>
      </select>
    </label>
    {input("c", tx("Koncentrace (") + tx(unit) + ")")}
    {input("t", tx("Teplota (°C)"))}
    {input("p", tx("Absolutní tlak (kPa)"))}
  </Panel>;
}

const states = {
  A: "A – normální, suchý plyn",
  B: "B – normální, vlhký plyn",
  C: "C – obvyklé provozní podmínky",
  custom: "Vlastní – suchý plyn"
};

function Conditions() {
  const tx = useToolText(emissionsText);
  const [mode, setMode] = useState<keyof typeof states>("A");
  const { values: v, input } = useInputs({ c: "120", flow: "5000", t: "150", p: "100", water: "10", tn: "0", pn: "101,325" });
  const factor = referenceFactor(mode, { temperatureC: parse(v.t), pressureKpa: parse(v.p) },
    parse(v.water), { temperatureC: parse(v.tn), pressureKpa: parse(v.pn) });
  const c = v.c.trim() && factor ? parse(v.c) / factor : null;
  const flow = v.flow.trim() && factor ? parse(v.flow) * factor : null;
  const valid = factor && (c !== null || flow !== null) && [c, flow].every(n => n === null || (Number.isFinite(n) && n >= 0));
  return <Panel intro={tx("Zvolte podmínky uvedené u emisního limitu. Vstupem je koncentrace nebo průtok při provozní teplotě, tlaku a skutečné vlhkosti plynu.")}
    note={<>{tx("Podmínky podle")} <a href="https://e-sbirka.gov.cz/sb/2012/415">{tx("vyhlášky č. 415/2012 Sb., příloha č. 8")}</a>{tx(". U A a B zkontrolujte také případný požadavek na referenční obsah O₂. Ten zde nezapočítáváme. Pro suchý plyn použijte samostatný přepočet O₂.")} {mode !== "C" && tx("Průtok násobíme faktorem k, koncentraci jím dělíme. k = (p / pᵣ) × (Tᵣ / T), pro suchý výstup ještě × (1 − H₂O / 100). Teploty ve vzorci jsou v kelvinech.")}</>}
    result={valid ? <>
      <p className="nastroj-result-meta">{tx(states[mode])}</p>
      {c !== null && <Result label={tx("Koncentrace")} value={c} unit="mg/m³" />}
      {flow !== null && <Result label={tx("Průtok")} value={flow} unit="m³/h" />}
      <p className="nastroj-result-meta">{mode === "C" ? tx("Hodnoty zůstávají beze změny. Musí již odpovídat obvyklému provozu.") :
        <>{tx("Při")} {mode === "custom" ? v.tn : "0"} °C a {mode === "custom" ? v.pn : "101,325"} {tx("kPa. Objemový faktor k =")} {fmt(factor)}.</>}</p>
    </> : <p>{!factor ? tx("Zkontrolujte kladný absolutní tlak, teplotu nad −273,15 °C a případně objemový podíl vody od 0 do méně než 100 %.") : tx("Zadejte nezápornou koncentraci nebo průtok.")}</p>}>
    <label className="nastroj-field emission-wide"><span>{tx("Vztažné podmínky")}</span>
      <select value={mode} onChange={e => setMode(e.target.value as keyof typeof states)}>
        {Object.entries(states).map(([k, name]) => <option value={k} key={k}>{tx(name)}</option>)}
      </select>
    </label>
    {input("c", tx("Provozní koncentrace (mg/m³)"))}
    {input("flow", tx("Provozní průtok (m³/h)"))}
    {mode !== "C" && <>
      {input("t", tx("Teplota plynu (°C)"))}
      {input("p", tx("Absolutní tlak (kPa)"))}
      {mode !== "B" && input("water", tx("Vodní pára (% obj.)"))}
      {mode === "custom" && <>{input("tn", tx("Cílová teplota (°C)"))}{input("pn", tx("Cílový absolutní tlak (kPa)"))}</>}
      {mode !== "B" && <small className="emission-wide">{tx("Uveďte objemový podíl vody ve vlhkém plynu, nikoli relativní vlhkost. U suchého vstupu zadejte 0.")}</small>}
    </>}
  </Panel>;
}

function MassFlow() {
  const tx = useToolText(emissionsText);
  const { values: v, input } = useInputs({ c: "120", flow: "5000", hours: "2000" });
  const r = massBalance(parse(v.c), parse(v.flow), v.hours.trim() ? parse(v.hours) : undefined);
  return <Panel intro={tx("Použijte koncentraci před korekcí na referenční O₂ a průtok při stejné teplotě, tlaku, vlhkosti a obsahu kyslíku.")}
    note={tx("Hmotnostní tok [g/h] = c [mg/m³] × Q [m³/h] / 1 000. Roční odhad vychází ze stálého toku po zadanou dobu. Při různých režimech spočítejte každý zvlášť a sečtěte hmotnosti. Pro hlášení ověřte, jaký způsob zjišťování emisí platí pro Váš zdroj.")}
    result={r ? <>
      <Result label={tx("Hmotnostní tok")} value={r.grams} unit="g/h" />
      <p className="nastroj-result-meta">{fmt(r.grams / 1000)} kg/h · {fmt(r.grams / 3600)} g/s</p>
      {r.kg !== null && <>
        <Result label={tx("Odhad za rok")} value={r.kg} unit={tx("kg/rok")} />
        <p className="nastroj-result-meta">{fmt(r.kg / 1000)} {tx("t/rok")}</p>
      </>}
    </> : <p>{tx("Zkontrolujte nezápornou koncentraci a průtok. Provozní dobu zadejte v hodinách za rok (nejvýše 8 784 v přestupném roce).")}</p>}>
    {input("c", tx("Naměřená koncentrace (mg/m³)"))}
    {input("flow", tx("Objemový průtok (m³/h)"))}
    {input("hours", tx("Provozní hodiny za rok (volitelné)"))}
  </Panel>;
}

function Factor() {
  const tx = useToolText(emissionsText);
  const [unit, setUnit] = useState<keyof typeof factors>("g/GJ");
  const { values: v, input } = useInputs({ amount: "", factor: "" });
  const kg = factorEmission(parse(v.amount), parse(v.factor), unit);
  return <Panel intro={tx("Spočítejte roční emise jedné látky ze spotřeby paliva nebo objemu výroby. Zadejte vlastní faktor pro danou látku a technologii.")}
    note={tx("Emise = roční aktivita × emisní faktor po sjednocení jednotek. Ověřte vztažení objemu plynu, výhřevnost či spalné teplo i to, zda faktor zahrnuje čištění. Účinnost odlučovače se zde samostatně neodečítá.")}
    result={kg === null ? <p>{tx("Vyberte jednotku a vyplňte obě nezáporné hodnoty.")}</p> : <>
      <Result label={tx("Roční emise")} value={kg} unit={tx("kg/rok")} />
      <Result label={tx("V tunách")} value={kg / 1000} unit={tx("t/rok")} />
      <p className="nastroj-result-meta">{v.amount} {factors[unit][0]} {tx("za rok, faktor")} {v.factor} {unit}</p>
    </>}>
    <label className="nastroj-field emission-wide"><span>{tx("Jednotka emisního faktoru")}</span>
      <select value={unit} onChange={e => setUnit(e.target.value as keyof typeof factors)}>
        {Object.keys(factors).map(k => <option key={k}>{k}</option>)}
      </select>
    </label>
    {input("amount", tx("Roční množství (") + factors[unit][0] + ")")}
    {input("factor", tx("Emisní faktor (") + unit + ")")}
  </Panel>;
}

function Solvents() {
  const tx = useToolText(emissionsText);
  const { values: v, input } = useInputs({ i1: "", i2: "", o1: "", o5: "", o6: "", o7: "", o8: "" });
  const r = solventBalance({ i1: parse(v.i1), i2: parse(v.i2), o1: parse(v.o1), o5: parse(v.o5), o6: parse(v.o6), o7: parse(v.o7), o8: parse(v.o8) });
  return <Panel intro={tx("Roční bilance rozpouštědel rozdílovou metodou. U každé položky zadejte kg VOC za stejné období. U směsí počítejte jen obsažená rozpouštědla. Nulu uveďte pouze u skutečně nulového toku.")}
    note={<>{tx("Podle")} <a href="https://e-sbirka.gov.cz/sb/2012/415">{tx("vyhlášky č. 415/2012 Sb., příloha č. 5 část IV")}</a>{tx(". I = I1 + I2, C = I1 − O8, F = I1 − O1 − O5 − O6 − O7 − O8, E = F + O1. Regenerované rozpouštědlo započtěte do I2 při každém použití. Do O8 patří interně regenerované množství k dalšímu využití mimo I2 a O7. Do O5 nezahrnujte položky O6 až O8. Výsledky neslouží k určení limitu ani jako úplné hlášení.")}</>}
    result={r ? <>
      <Result label={tx("Spotřeba C")} value={r.used} unit="kg" />
      <Result label={tx("Fugitivní emise F")} value={r.fugitive} unit="kg" />
      <Result label={tx("Podíl F ze vstupu I")} value={r.share} unit="%" />
      <Result label={tx("Celkové emise E")} value={r.total} unit="kg" />
      <p className="nastroj-result-meta">{tx("Vstup I:")} {fmt(r.input)} kg</p>
    </> : <p>{Object.values(v).some(x => !x.trim()) ? tx("Vyplňte všech sedm toků v kg VOC. Hodnotu TOC z protokolu nejdříve převeďte na VOC.") : tx("Zkontrolujte nezáporné hodnoty a kladný vstup I. Součet výstupů O1 a O5–O8 nesmí převyšovat I1.")}</p>}>
    {input("i1", tx("I1 · Nakoupená a použitá"))}
    {input("i2", tx("I2 · Znovu použitá po regeneraci"))}
    {input("o1", tx("O1 · Emise výduchy jako VOC"))}
    {input("o5", tx("O5 · Spotřebovaná v procesech"))}
    {input("o6", tx("O6 · Ve shromážděných odpadech"))}
    {input("o7", tx("O7 · Ve výrobcích k prodeji"))}
    {input("o8", tx("O8 · Regenerovaná na později"))}
    <small>{tx("O1 zadávejte v kg VOC, nikoli v kg uhlíku (TOC).")}</small>
  </Panel>;
}

function Duct() {
  const tx = useToolText(emissionsText);
  const [round, setRound] = useState(true);
  const [unit, setUnit] = useState<"m/s" | "m³/h" | "m³/s">("m/s");
  const { values: v, input } = useInputs({ width: "500", height: "400", flow: "10" });
  const r = ductFlow(parse(v.width), round ? null : parse(v.height), parse(v.flow), unit);
  return <Panel intro={tx("Z vnitřních rozměrů výduchu a střední rychlosti vypočtete objemový průtok. Znáte-li průtok, můžete dopočítat rychlost.")}
    note={tx("Q = S × v. Průřez S počítáme z vnitřního průměru nebo ze šířky a výšky potrubí. Použijte průměrnou rychlost přes celý průřez při stejných provozních podmínkách jako průtok. Bodová rychlost uprostřed potrubí může výsledek zkreslit.")}
    result={r ? <>
      {unit !== "m/s" && <Result label={tx("Střední rychlost")} value={r.speed} unit="m/s" />}
      {unit !== "m³/h" && <Result label={tx("Objemový průtok")} value={r.perSecond * 3600} unit="m³/h" />}
      {unit !== "m³/s" && <Result label={tx("Objemový průtok")} value={r.perSecond} unit="m³/s" />}
      <Result label={tx("Průřez")} value={r.area} unit="m²" />
    </> : <p>{tx("Zadejte kladné rozměry v mm a nezápornou rychlost nebo průtok.")}</p>}>
    <label className="nastroj-field"><span>{tx("Průřez výduchu")}</span>
      <select value={round ? "circle" : "rect"} onChange={e => setRound(e.target.value === "circle")}>
        <option value="circle">{tx("Kruhový")}</option><option value="rect">{tx("Obdélníkový")}</option>
      </select>
    </label>
    {input("width", round ? tx("Průměr (mm)") : tx("Šířka (mm)"))}
    {!round && input("height", tx("Výška (mm)"))}
    <label className="nastroj-field"><span>{tx("Známá veličina")}</span>
      <select value={unit} onChange={e => setUnit(e.target.value as typeof unit)}>
        <option value="m/s">{tx("Rychlost (m/s)")}</option><option value="m³/h">{tx("Průtok (m³/h)")}</option><option value="m³/s">{tx("Průtok (m³/s)")}</option>
      </select>
    </label>
    {input("flow", (unit === "m/s" ? tx("Rychlost") : tx("Průtok")) + " (" + unit + ")")}
  </Panel>;
}

function Energy() {
  const tx = useToolText(emissionsText);
  const [unit, setUnit] = useState<FuelUnit>("MWh");
  const { values: v, input } = useInputs({ amount: "1", heating: "" });
  const gj = fuelEnergy(parse(v.amount), unit, parse(v.heating));
  return <Panel intro={tx("Převeďte energetické jednotky nebo spočítejte energii ze spotřeby paliva a jeho výhřevnosti.")}
    note={tx("1 MWh = 3,6 GJ. U spotřeby v kg, t nebo m³ použijte výhřevnost dodavatele. Objem paliva a výhřevnost musí odpovídat stejným podmínkám. Převod energetických jednotek nemění spalné teplo na výhřevnost.")}
    result={gj === null ? <p>{tx("Zadejte nezáporné množství a u paliva kladnou výhřevnost.")}</p> :
      <>{Object.entries(energyToGJ).filter(([u]) => u !== unit).map(([u, factor]) =>
        <Result key={u} label={tx("Energie v") + " " + u} value={gj / factor} unit={u} />)}</>}>
    <label className="nastroj-field"><span>{tx("Vstupní jednotka")}</span>
      <select value={unit} onChange={e => setUnit(e.target.value as FuelUnit)}>
        {[...Object.keys(energyToGJ), "kg", "t", "m³"].map(u => <option key={u}>{u}</option>)}
      </select>
    </label>
    {input("amount", tx("Množství (") + unit + ")")}
    {!(unit in energyToGJ) && input("heating", unit === "m³" ? tx("Výhřevnost (MJ/m³)") : tx("Výhřevnost (MJ/kg)"))}
  </Panel>;
}

export function EmissionCalculators() {
  const tx = useToolText(emissionsText);
  const [active, setActive] = useState(0);
  return <div className="emission-suite">
    <div className="nastroj-mode-tabs emission-modes" role="group" aria-label={tx("Volba emisní kalkulačky")}>
      {modes.map((label, i) => <button key={label} type="button" aria-pressed={i === active}
        className={i === active ? "is-active" : undefined} onClick={() => setActive(i)}>{tx(label)}</button>)}
    </div>
    {[<O2Calculator key="oxygen" />, <Concentration key="gas" />, <Conditions key="state" />, <MassFlow key="flow" />,
      <Factor key="factor" />, <Solvents key="voc" />, <Duct key="duct" />, <Energy key="energy" />]
      .map((panel, i) => <div key={modes[i]} hidden={active !== i}>{panel}</div>)}
  </div>;
}
