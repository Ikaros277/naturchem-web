"use client";

import { useToolText } from "./use-tool-text";
import { barriersText } from "./text/barriers";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { localizeHref } from "@/lib/i18n/navigation";
import { useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { NastrojFormula } from "@/components/nastroje/NastrojFormula";
import {
  BARRIER_CAP_DB,
  clamp,
  formatDb,
  formatNumber,
  formatPlain,
  multiSourceLevelAtReceiver,
  parseDecimalInput,
  segmentIntersectionPoint,
  type BarrierInput,
  type NoiseSourceInput,
  type Point2,
  type ReceiverInput,
  type SourceContribution,
  type SourceLevelKind
} from "@/lib/nastroje/math";

/** Plan view extent in metres and SVG units per metre. */
const WORLD_W = 200;
const WORLD_H = 100;
const PX = 4;
const GRID_M = 10;
const RING_M = 20;
const LETTERS = "ABCDEF";
const MAX_SOURCES = LETTERS.length;
const HEAT_STEP_M = 1;
const MAX_WALLS = 6;
const MATERIALS = [
  { label: "Pouze ohyb přes hranu", db: undefined },
  { label: "Překližka 12 mm · TL 20 dB(A)", db: 20 },
  { label: "Ocel 1,27 mm · TL 25 dB(A)", db: 25 },
  { label: "Lehký beton 100 mm · TL 36 dB(A)", db: 36 },
  { label: "Hutný beton 100 mm · TL 40 dB(A)", db: 40 },
  { label: "Vlastní Rw z technického listu", db: undefined }
];
const CUSTOM_RW = MATERIALS.length - 1;
type Wall = BarrierInput & { id: number; material: number };
const FREQUENCIES = [63, 125, 250, 500, 1000, 2000, 4000, 8000] as const;

const SOURCE_COLORS = ["#2f8a67", "#c27a1c", "#2a6f97", "#b5483a", "#5f7a3a", "#4c6a7d"];

const LEVEL_KINDS: { id: SourceLevelKind; label: string }[] = [
  { id: "pressure", label: "Hladina tlaku Lp ve vzdálenosti r₀" },
  { id: "power-hemisphere", label: "Akustický výkon LW, zdroj na zemi" },
  { id: "power-sphere", label: "Akustický výkon LW, zdroj volně v prostoru" }
];

const HEAT_BANDS: readonly { min: number; color: string }[] = [
  { min: 35, color: "#d6ece1" },
  { min: 40, color: "#bfe3d0" },
  { min: 45, color: "#a5d6b6" },
  { min: 50, color: "#d8e48d" },
  { min: 55, color: "#f2d768" },
  { min: 60, color: "#efb04c" },
  { min: 65, color: "#e68a3f" },
  { min: 70, color: "#d4603a" },
  { min: 75, color: "#b1403a" },
  { min: 80, color: "#7f2a30" }
];

type Mode = "move" | "source" | "receiver" | "barrier";
type DragTarget =
  | { kind: "source"; id: string }
  | { kind: "receiver" }
  | { kind: "barrier"; id: number; end: "a" | "b" };
/** The letter is assigned once, so labels and colours stay put when another source is removed. */
type AppletSource = NoiseSourceInput & { letter: string };

const DEFAULT_SOURCES: AppletSource[] = [
  {
    id: "s1",
    letter: "A",
    label: "Zdroj A",
    levelKind: "pressure",
    levelAtRefDb: 85,
    refDistanceM: 1,
    position: { x: 46, y: 68 },
    heightM: 1.5
  },
  {
    id: "s2",
    letter: "B",
    label: "Zdroj B",
    levelKind: "pressure",
    levelAtRefDb: 78,
    refDistanceM: 1,
    position: { x: 62, y: 26 },
    heightM: 3
  }
];
const DEFAULT_RECEIVER: ReceiverInput = { position: { x: 158, y: 52 }, heightM: 1.5 };
const DEFAULT_BARRIER: Wall = { id: 1, material: 0, a: { x: 100, y: 24 }, b: { x: 100, y: 80 }, heightM: 4, enabled: true };

function bandColor(level: number): string | null {
  let color: string | null = null;
  for (const band of HEAT_BANDS) {
    if (level >= band.min) color = band.color;
  }
  return color;
}

function snap(value: number): number {
  return Math.round(value * 2) / 2;
}

function clampPoint(p: Point2): Point2 {
  return { x: clamp(snap(p.x), 0, WORLD_W), y: clamp(snap(p.y), 0, WORLD_H) };
}

function fmtField(value: number): string {
  return String(Math.round(value * 100) / 100).replace(".", ",");
}

function colorFor(letter: string): string {
  return SOURCE_COLORS[Math.max(0, LETTERS.indexOf(letter)) % SOURCE_COLORS.length];
}

function freeLetter(sources: AppletSource[]): string {
  return [...LETTERS].find((l) => !sources.some((s) => s.letter === l)) ?? LETTERS[0];
}

/** Signed loss for the table: a receiver closer than r₀ gains level. */
function signedLoss(db: number): string {
  return `${db >= 0 ? "−" : "+"}${formatNumber(Math.abs(db), 1)} dB`;
}

function inputSummary(s: AppletSource, tx: (message: string) => string): string {
  const level = formatNumber(s.levelAtRefDb, 1);
  if ((s.levelKind ?? "pressure") === "pressure") return `Lp ${level} ${tx("dB v")} ${formatPlain(s.refDistanceM, 2)} m`;
  return `LW ${level} dB, ${s.levelKind === "power-hemisphere" ? tx("na zemi") : tx("volně")}`;
}

type NumFieldProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  unit?: string;
};

/** Numeric input that keeps free typing and commits only valid values within range. */
function NumField({ label, value, onChange, min, max, unit }: NumFieldProps) {
  const tx = useToolText(barriersText);
  const [text, setText] = useState(fmtField(value));
  const [focused, setFocused] = useState(false);
  const shown = focused ? text : fmtField(value);
  const parsed = parseDecimalInput(text);
  const invalid = focused && (text.trim() === "" || !Number.isFinite(parsed) || parsed < min || parsed > max);

  return (
    <label className="nastroj-field nastroj-field--compact">
      <span>{label}</span>
      <div className="nastroj-input-row">
        <input
          inputMode="decimal"
          value={shown}
          aria-invalid={invalid || undefined}
          onFocus={() => {
            setText(fmtField(value));
            setFocused(true);
          }}
          onBlur={() => setFocused(false)}
          onChange={(e) => {
            const next = e.target.value;
            setText(next);
            const n = parseDecimalInput(next);
            if (next.trim() !== "" && Number.isFinite(n) && n >= min && n <= max) onChange(n);
          }}
        />
        {unit ? <span className="nastroj-unit">{unit}</span> : null}
      </div>
      {invalid && <small role="alert">{tx("Zadejte")} {fmtField(min)} {tx("až")} {fmtField(max)}{tx(". Výpočet zatím používá")} {fmtField(value)} {unit}.</small>}
    </label>
  );
}

function PointFields({
  label,
  point,
  onChange
}: {
  label: string;
  point: Point2;
  onChange: (p: Point2) => void;
}) {
  return (
    <details className="nastroj-more nastroj-coordinates">
      <summary>{label}: X {formatNumber(point.x, 1)} m, Y {formatNumber(point.y, 1)} m</summary>
      <div className="nastroj-coordinate-pair">
      <NumField
        label={`${label} X`}
        value={point.x}
        min={0}
        max={WORLD_W}
        unit="m"
        onChange={(x) => onChange({ ...point, x })}
      />
      <NumField
        label={`${label} Y`}
        value={point.y}
        min={0}
        max={WORLD_H}
        unit="m"
        onChange={(y) => onChange({ ...point, y })}
      />
      </div>
    </details>
  );
}

export function NoiseAttenuationApplet() {
  const locale = useLocale();
  const tx = useToolText(barriersText);
  const baseId = useId();
  const idCounter = useRef(3);
  const wallCounter = useRef(2);
  const [start, setStart] = useState<Point2 | null>(null);

  const [sources, setSources] = useState<AppletSource[]>(() => DEFAULT_SOURCES.map(s => ({ ...s, label: tx(s.label) })));
  const [receiver, setReceiver] = useState<ReceiverInput>(DEFAULT_RECEIVER);
  const [walls, setWalls] = useState<Wall[]>([DEFAULT_BARRIER]);
  const [showWalls, setShowWalls] = useState(true);
  const [activeWall, setActiveWall] = useState(1);
  const wall = walls.find(w => w.id === activeWall) ?? walls[0];
  const barriers = useMemo(() => showWalls ? walls : [], [showWalls, walls]);
  const hasWalls = barriers.some(w => w.enabled && w.heightM > 0);
  function updateWall(id: number, patch: Partial<Wall>) {
    setWalls(prev => prev.map(w => w.id === id ? { ...w, ...patch } : w));
  }
  function addWall(a: Point2, b: Point2) {
    if (walls.length >= MAX_WALLS || (a.x === b.x && a.y === b.y)) return;
    const id = wallCounter.current++;
    setWalls(prev => [...prev, { ...DEFAULT_BARRIER, a, b, id }]);
    setShowWalls(true);
    setActiveWall(id);
    setStart(null);
    setMode("move");
  }
  const [frequencyHz, setFrequencyHz] = useState<number>(500);
  const [mode, setMode] = useState<Mode>("move");
  const [selectedId, setSelectedId] = useState<string>("s1");
  const [showHeat, setShowHeat] = useState(true);
  const [dragTarget, setDragTarget] = useState<DragTarget | null>(null);
  const dragging = dragTarget !== null;

  const calc = useMemo(
    () => multiSourceLevelAtReceiver({ sources, receiver, barriers, frequencyHz }),
    [sources, receiver, barriers, frequencyHz]
  );
  const calcOpen = useMemo(
    () => multiSourceLevelAtReceiver({ sources, receiver, frequencyHz }),
    [sources, receiver, frequencyHz]
  );

  // Do not generate the full propagation grid on every pointermove.
  const pauseHeat = showHeat && !!dragTarget && dragTarget.kind !== "receiver";
  const heat = useMemo(() => {
    if (!showHeat || pauseHeat) return [];
    // Coalesce horizontal runs into one SVG path per colour, not 20,000 DOM nodes.
    const paths = new Map<string, string>();
    const cols = Math.round(WORLD_W / HEAT_STEP_M);
    const rows = Math.round(WORLD_H / HEAT_STEP_M);
    for (let cy = 0; cy < rows; cy++) {
      let run = 0;
      let previous = "";
      function flush(x: number) {
        if (!previous) return;
        const w = (x - run) * PX * HEAT_STEP_M;
        const d = `M${run * PX * HEAT_STEP_M} ${cy * PX * HEAT_STEP_M}h${w}v${PX * HEAT_STEP_M}h-${w}z`;
        paths.set(previous, (paths.get(previous) ?? "") + d);
      }
      for (let cx = 0; cx < cols; cx++) {
        const res = multiSourceLevelAtReceiver({
          sources,
          receiver: { position: { x: (cx + 0.5) * HEAT_STEP_M, y: (cy + 0.5) * HEAT_STEP_M }, heightM: receiver.heightM },
          barriers,
          frequencyHz
        });
        const color = "error" in res ? "" : bandColor(res.totalDb) || "";
        if (previous !== color) {
          flush(cx);
          run = cx;
          previous = color;
        }
      }
      flush(cols);
    }
    return [...paths.entries()];
  }, [showHeat, pauseHeat, sources, receiver.heightM, barriers, frequencyHz]);

  function toWorld(svg: SVGSVGElement | null, clientX: number, clientY: number): Point2 {
    if (!svg) return { x: 0, y: 0 };
    const matrix = svg.getScreenCTM();
    if (!matrix) return { x: 0, y: 0 };
    const point = new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse());
    return clampPoint({ x: point.x / PX, y: point.y / PX });
  }

  function moveTarget(target: DragTarget, p: Point2) {
    if (target.kind === "source") {
      setSources((prev) => prev.map((s) => (s.id === target.id ? { ...s, position: p } : s)));
    } else if (target.kind === "receiver") {
      setReceiver((prev) => ({ ...prev, position: p }));
    } else {
      updateWall(target.id, { [target.end]: p });
    }
  }

  function currentPoint(target: DragTarget): Point2 {
    if (target.kind === "source") return sources.find((s) => s.id === target.id)?.position ?? { x: 0, y: 0 };
    if (target.kind === "receiver") return receiver.position;
    return walls.find(w => w.id === target.id)?.[target.end] ?? { x: 0, y: 0 };
  }

  function handleProps(target: DragTarget) {
    return {
      onPointerDown: (e: ReactPointerEvent<SVGGElement>) => {
        if (mode !== "move") return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragTarget(target);
        if (target.kind === "source") setSelectedId(target.id);
        if (target.kind === "barrier") setActiveWall(target.id);
      },
      onPointerMove: (e: ReactPointerEvent<SVGGElement>) => {
        if (!dragTarget) return;
        moveTarget(dragTarget, toWorld(e.currentTarget.ownerSVGElement, e.clientX, e.clientY));
      },
      onPointerUp: (e: ReactPointerEvent<SVGGElement>) => {
        if (!dragTarget) return;
        setDragTarget(null);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      },
      onPointerCancel: () => setDragTarget(null),
      onFocus: () => {
        if (target.kind === "source") setSelectedId(target.id);
        if (target.kind === "barrier") setActiveWall(target.id);
      },
      onKeyDown: (e: KeyboardEvent<SVGGElement>) => {
        const step = e.shiftKey ? 5 : 0.5;
        const delta: Record<string, Point2> = {
          ArrowLeft: { x: -step, y: 0 },
          ArrowRight: { x: step, y: 0 },
          ArrowUp: { x: 0, y: -step },
          ArrowDown: { x: 0, y: step }
        };
        const d = delta[e.key];
        if (!d) return;
        e.preventDefault();
        const p = currentPoint(target);
        moveTarget(target, clampPoint({ x: p.x + d.x, y: p.y + d.y }));
      }
    };
  }

  function createSource(position: Point2): AppletSource {
    const letter = freeLetter(sources);
    return {
      id: `s${idCounter.current++}`,
      letter,
      label: `${tx("Zdroj")} ${letter}`,
      levelKind: "pressure",
      levelAtRefDb: 75,
      refDistanceM: 1,
      position,
      heightM: 1.5
    };
  }

  function onBackgroundPointerDown(e: ReactPointerEvent<SVGSVGElement>) {
    if (mode === "move") return;
    const p = toWorld(e.currentTarget, e.clientX, e.clientY);
    if (mode === "source") {
      if (sources.length >= MAX_SOURCES) return;
      const source = createSource(p);
      setSources((prev) => [...prev, source]);
      setSelectedId(source.id);
      setMode("move");
    } else if (mode === "receiver") {
      setReceiver((prev) => ({ ...prev, position: p }));
      setMode("move");
    } else {
      if (!start) setStart(p);
      else addWall(start, p);
    }
  }

  function updateSource(id: string, patch: Partial<AppletSource>) {
    setSources((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function addSource() {
    if (sources.length >= MAX_SOURCES) return;
    const n = sources.length;
    const source = createSource(clampPoint({ x: 20 + ((n * 23) % 60), y: 20 + ((n * 31) % 60) }));
    setSources((prev) => [...prev, source]);
    setSelectedId(source.id);
  }

  function removeSource(id: string) {
    if (sources.length <= 1) return;
    const next = sources.filter((s) => s.id !== id);
    setSources(next);
    if (selectedId === id) setSelectedId(next[0].id);
  }

  function reset() {
    setSources(DEFAULT_SOURCES.map(s => ({ ...s, label: tx(s.label) })));
    setReceiver(DEFAULT_RECEIVER);
    setWalls([DEFAULT_BARRIER]);
    setShowWalls(true);
    setActiveWall(1);
    wallCounter.current = 2;
    setFrequencyHz(500);
    setSelectedId("s1");
    setMode("move");
    idCounter.current = 3;
    setStart(null);
  }

  const selected = sources.find((s) => s.id === selectedId) ?? sources[0];
  const sourceById = new Map(sources.map((s) => [s.id, s] as const));
  const colorOf = (id: string) => colorFor(sourceById.get(id)?.letter ?? "A");

  const contributionById = new Map<string, SourceContribution>(
    "error" in calc ? [] : calc.contributions.map((c) => [c.id, c] as const)
  );
  const shaded = "error" in calc ? [] : calc.contributions.filter((c) => c.barrierShadow);
  const multiWallPaths = "error" in calc ? [] : calc.contributions.filter(c => c.crossings > 1);
  const overTop = "error" in calc ? [] : calc.contributions.filter((c) => c.barrierBlocked && !c.barrierShadow);
  const barrierGain = !("error" in calc) && !("error" in calcOpen) ? calcOpen.totalDb - calc.totalDb : null;
  const energyTotal = !("error" in calc) ? calc.contributions.reduce((a, c) => a + 10 ** (c.levelAtReceiverDb / 10), 0) : 1;
  const dominant =
    "error" in calc
      ? null
      : calc.contributions.reduce((best, c) => (c.levelAtReceiverDb > best.levelAtReceiverDb ? c : best));

  const modeHints: Record<Mode, string> = {
    move: tx("Tažením posouvejte zdroje, měřicí místo a konce bariéry. Šipkami (Shift = větší krok) posunete vybraný bod z klávesnice."),
    source: sources.length >= MAX_SOURCES ? `${tx("Dosáhli jste maxima")} ${MAX_SOURCES} ${tx("zdrojů.")}` : tx("Klikněte do plánu, kam chcete umístit nový zdroj."),
    receiver: tx("Klikněte do plánu, kam chcete umístit měřicí místo."),
    barrier: start ? tx("Vyberte druhý, odlišný konec bariéry. Režim Přesouvat kreslení zruší.") : tx("Vyberte v plánu první konec nové bariéry.")
  };

  const modes: [Mode, string][] = [
    ["move", tx("Přesouvat")],
    ["source", tx("+ Zdroj")],
    ["receiver", tx("Měřicí místo")],
    ["barrier", tx("Nakreslit bariéru")]
  ];

  return (
    <div className="nastroj-panel nastroj-applet" onKeyDown={e => {
      if (e.key === "Escape") { setStart(null); setMode("move"); }
    }}>
      <aside className="nastroj-disclaimer nastroj-disclaimer--strong" role="note">
        <p>
          <strong>{tx("Orientační model")}</strong> {tx("— bodové zdroje, ohyb přes horní hrany pro jednu frekvenci. Bez terénu, odrazů a pozadí. Pro KHS nebo stavební úřad zpracujeme")}{" "}
          <Link href={localizeHref("/sluzby/hlukove-studie/", locale)}>{tx("hlukovou studii")}</Link> {tx("nebo hluk")}{" "}
          <Link href={localizeHref("/sluzby/mereni-hluku/", locale)}>{tx("změříme")}</Link>.
        </p>
      </aside>

      <div className="nastroj-workspace">
      <div className="nastroj-applet-plan">
      <div className="nastroj-applet-toolbar">
        <div className="nastroj-mode-tabs" role="group" aria-label={tx("Režim úprav plánu")}>
          {modes.map(([id, label]) => (
            <button
              key={id}
              type="button"
              disabled={id === "barrier" && walls.length >= MAX_WALLS}
              aria-pressed={mode === id}
              className={mode === id ? "is-active" : undefined}
              onClick={() => {
                setMode(id);
                setStart(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="nastroj-toggle">
          <input type="checkbox" checked={showHeat} onChange={(e) => setShowHeat(e.target.checked)} />
          <span>{tx("Mapa hladin")}</span>
        </label>
        <label className="nastroj-toggle">
          <input
            type="checkbox"
            checked={showWalls}
            disabled={!walls.length}
            onChange={(e) => setShowWalls(e.target.checked)}
          />
          <span>{tx("Bariéry (")}{walls.length}/{MAX_WALLS})</span>
        </label>
        <button type="button" className="nastroj-link-btn" onClick={reset}>
          {tx("Obnovit výchozí")}
        </button>
      </div>
      <p className="nastroj-applet-hint" id={`${baseId}-hint`} role="status">
        <strong>{tx("Plán")} {WORLD_W} × {WORLD_H} m.</strong> {modeHints[mode]}
      </p>

      <div className="nastroj-applet-main">
      <div className="nastroj-applet-stage">
        <svg
          className={`nastroj-applet-svg${mode !== "move" ? " is-placing" : ""}${dragging ? " is-dragging" : ""}`}
          viewBox={`0 0 ${WORLD_W * PX} ${WORLD_H * PX}`}
          role="group"
          aria-label={`${tx("Půdorys areálu")} ${WORLD_W} × ${WORLD_H} ${tx("metrů se zdroji hluku, měřicím místem a bariérou")}`}
          aria-describedby={`${baseId}-hint`}
          onPointerDown={onBackgroundPointerDown}
        >
          <rect className="nastroj-applet-bg" x={0} y={0} width={WORLD_W * PX} height={WORLD_H * PX} />

          <g className="nastroj-applet-heat" aria-hidden="true">
            {heat.map(([color, d]) => <path key={color} fill={color} d={d} shapeRendering="crispEdges" />)}
          </g>
          <defs>
            <pattern id={`${baseId}-metre`} width={PX} height={PX} patternUnits="userSpaceOnUse">
              <path d={`M${PX} 0H0V${PX}`} fill="none" stroke="#183d50" strokeOpacity=".12" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${baseId}-metre)`} pointerEvents="none" />

          <g className="nastroj-applet-grid" aria-hidden="true">
            {Array.from({ length: WORLD_W / GRID_M + 1 }, (_, i) => (
              <g key={`gx${i}`}>
                <line x1={i * GRID_M * PX} y1={0} x2={i * GRID_M * PX} y2={WORLD_H * PX} />
                {i > 0 && i * GRID_M < WORLD_W && i % 2 === 0 ? (
                  <text className="nastroj-applet-axis" x={i * GRID_M * PX} textAnchor="middle" y={WORLD_H * PX - 6}>
                    {i * GRID_M} m
                  </text>
                ) : null}
              </g>
            ))}
            {Array.from({ length: WORLD_H / GRID_M + 1 }, (_, i) => (
              <g key={`gy${i}`}>
                <line x1={0} y1={i * GRID_M * PX} x2={WORLD_W * PX} y2={i * GRID_M * PX} />
                {i > 0 && i * GRID_M < WORLD_H && i % 2 === 0 ? (
                  <text className="nastroj-applet-axis" x={6} y={i * GRID_M * PX - 4}>
                    {i * GRID_M} m
                  </text>
                ) : null}
              </g>
            ))}
          </g>

          {selected ? (
            <g className="nastroj-applet-rings" aria-hidden="true">
              {Array.from({ length: Math.floor(Math.hypot(WORLD_W, WORLD_H) / RING_M) }, (_, i) => {
                const r = (i + 1) * RING_M;
                return (
                  <g key={r}>
                    <circle cx={selected.position.x * PX} cy={selected.position.y * PX} r={r * PX} />
                    <text
                      className="nastroj-applet-axis"
                      x={selected.position.x * PX + r * PX * 0.707 + 2}
                      y={selected.position.y * PX - r * PX * 0.707 - 2}
                    >
                      {r} m
                    </text>
                  </g>
                );
              })}
            </g>
          ) : null}

          {start && <circle cx={start.x * PX} cy={start.y * PX} r={8} fill="#e99b22" stroke="#132f41" />}
          {barriers.map(barrier => (
          <g key={barrier.id} className="nastroj-applet-barrier" aria-hidden="true">
            <line
              className={`nastroj-applet-barrier-line${barrier.enabled ? "" : " is-off"}`}
              x1={barrier.a.x * PX}
              y1={barrier.a.y * PX}
              x2={barrier.b.x * PX}
              y2={barrier.b.y * PX}
            />
            {barrier.enabled ? (
              <text
                className="nastroj-applet-barrier-label"
                x={((barrier.a.x + barrier.b.x) / 2) * PX + 12}
                y={((barrier.a.y + barrier.b.y) / 2) * PX}
              >
                B{barrier.id} · {formatPlain(barrier.heightM, 2)} m
              </text>
            ) : null}
          </g>))}

          <g className="nastroj-applet-rays" aria-hidden="true">
            {sources.map((s) => {
              const c = contributionById.get(s.id);
              const shadow = Boolean(c?.barrierShadow);
              const color = colorOf(s.id);
              return (
                <g key={s.id}>
                  <line
                    className={`nastroj-applet-ray${shadow ? " is-blocked" : ""}`}
                    x1={s.position.x * PX}
                    y1={s.position.y * PX}
                    x2={receiver.position.x * PX}
                    y2={receiver.position.y * PX}
                    stroke={color}
                  />
                  {c?.barrierIndices.map(index => {
                    const b = barriers[index];
                    const cross = segmentIntersectionPoint(s.position, receiver.position, b.a, b.b);
                    return cross && <circle key={b.id}
                      className={`nastroj-applet-cross${shadow ? "" : " is-clear"}`}
                      cx={cross.x * PX} cy={cross.y * PX} r={5} />;
                  })}
                  {c ? (
                    <text
                      className="nastroj-applet-raylabel"
                      x={((s.position.x + receiver.position.x) / 2) * PX}
                      y={((s.position.y + receiver.position.y) / 2) * PX - 8}
                      textAnchor="middle"
                      fill={color}
                    >
                      {formatDb(c.levelAtReceiverDb)}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>

          {barriers.map(barrier => barrier.enabled
            ? (["a", "b"] as const).map((end) => (
                <g
                  key={`barrier-${barrier.id}-${end}`}
                  className="nastroj-applet-handle nastroj-applet-handle--barrier"
                  tabIndex={0}
                  role="button"
                  aria-label={`${tx("Bariéra B")}${barrier.id}${tx(", konec")} ${end === "a" ? "1" : "2"}${tx(", poloha")} ${fmtField(barrier[end].x)} m, ${fmtField(barrier[end].y)} m`}
                  transform={`translate(${barrier[end].x * PX} ${barrier[end].y * PX})`}
                  {...handleProps({ kind: "barrier", id: barrier.id, end })}
                >
                  <circle className="nastroj-applet-hit" r={26} />
                  <rect className="nastroj-applet-barrier-end" x={-9} y={-9} width={18} height={18} rx={3} />
                </g>
              ))
            : null)}

          {sources.map((s) => {
            const color = colorOf(s.id);
            const isSel = s.id === selected?.id;
            return (
              <g
                key={s.id}
                className={`nastroj-applet-handle nastroj-applet-handle--source${isSel ? " is-selected" : ""}`}
                tabIndex={0}
                role="button"
                aria-label={`${s.label}${tx(", poloha")} ${fmtField(s.position.x)} m, ${fmtField(s.position.y)} m`}
                transform={`translate(${s.position.x * PX} ${s.position.y * PX})`}
                {...handleProps({ kind: "source", id: s.id })}
              >
                <circle className="nastroj-applet-hit" r={26} />
                {isSel ? <circle className="nastroj-applet-pulse" r={20} stroke={color} /> : null}
                <circle className="nastroj-applet-dot" r={13} fill={color} />
                <text className="nastroj-applet-dot-text" y={5} textAnchor="middle">
                  {s.letter}
                </text>
              </g>
            );
          })}

          <g
            className="nastroj-applet-handle nastroj-applet-handle--receiver"
            tabIndex={0}
            role="button"
            aria-label={`${tx("Měřicí místo, poloha")} ${fmtField(receiver.position.x)} m, ${fmtField(receiver.position.y)} m`}
            transform={`translate(${receiver.position.x * PX} ${receiver.position.y * PX})`}
            {...handleProps({ kind: "receiver" })}
          >
            <circle className="nastroj-applet-hit" r={26} />
            <circle className="nastroj-applet-recv-ring" r={17} />
            <circle className="nastroj-applet-recv-dot" r={11} />
            <circle className="nastroj-applet-recv-core" r={4} />
            {!("error" in calc) ? (
              <text className="nastroj-applet-recv-label" y={-24} textAnchor="middle">
                {formatDb(calc.totalDb)}
              </text>
            ) : null}
          </g>
        </svg>
      </div>

      <div className="nastroj-applet-summary" aria-live="off">
        {"error" in calc ? (
          <p className="nastroj-result-error">{tx(calc.error)}</p>
        ) : (
          <>
            <div className="nastroj-result">
              <p className="nastroj-result-label">{tx("Hladina u měřicího místa")}</p>
              <p className="nastroj-result-value">{formatDb(calc.totalDb)}</p>
              <p className="nastroj-result-meta">
                {tx("Energetický součet")} {calc.contributions.length === 1 ? tx("jednoho zdroje") : `${calc.contributions.length} ${tx("zdrojů")}`}
                {hasWalls ? tx("se stíněním") : tx("bez bariér")}.
              </p>
              {dominant && calc.contributions.length > 1 ? (
                <p className="nastroj-result-meta">
                  {tx("Nejvíc přispívá")} {dominant.label} ({formatNumber((10 ** (dominant.levelAtReceiverDb / 10) / energyTotal) * 100, 0)} {tx("% zvukové energie).")}
                </p>
              ) : null}
            </div>
            <div className="nastroj-result nastroj-result--soft">
              <p className="nastroj-result-label">{tx("Přínos bariér")}</p>
              <p className="nastroj-result-value nastroj-result-value--sm">
                {!hasWalls || barrierGain === null
                  ? "vypnuto"
                  : barrierGain < 0.05
                    ? "0 dB"
                    : `−${formatNumber(barrierGain, 1)} dB`}
              </p>
              <p className="nastroj-result-meta">
                {!hasWalls
                  ? tx("Žádná aktivní bariéra s nenulovou výškou.")
                  : "totalDb" in calcOpen
                    ? `${tx("Bez bariér")} ${formatDb(calcOpen.totalDb)}.`
                    : null}
              </p>
              {pauseHeat && <p className="nastroj-result-meta">{tx("Mapa se přepočítá po uvolnění bodu.")}</p>}
              {barriers.some(w => w.enabled && w.material > 0) && (
                <p className="nastroj-result-meta">{tx("Prostup stěnou je hrubý odhad. Rw a tabulkové TL nepopisují přesně zvolené pásmo.")}</p>
              )}
              {hasWalls ? (
                <p className="nastroj-result-meta">
                  {shaded.length > 0 ? `${tx("Ve stínu bariéry:")} ${shaded.map((c) => c.label).join(", ")}. ` : ""}
                  {overTop.length > 0
                    ? `${tx("Na úrovni horní hrany nebo nad ní vede spojnice od:")} ${overTop.map((c) => c.label).join(", ")}.`
                    : shaded.length === 0
                      ? tx("Bariéra nestíní žádný zdroj. Prodlužte ji nebo ji přesuňte mezi zdroje a měřicí místo.")
                      : ""}
                </p>
              ) : null}
            </div>
          </>
        )}

        {showHeat ? (
          <div className="nastroj-applet-legend-wrap">
            <p className="nastroj-applet-legend-title">
              {tx("Mapa hladin ve výšce měřicího místa")} {formatPlain(receiver.heightM, 2)} m
              {hasWalls ? tx(", s bariérami") : tx(", bez bariér")} {tx("· rastr 1 × 1 m")}
            </p>
            <ul className="nastroj-applet-legend" aria-label={tx("Legenda mapy hladin")}>
              <li>
                <span className="is-empty" aria-hidden="true" />
                {tx("pod 35")}
              </li>
              {HEAT_BANDS.map((band, i) => (
                <li key={band.min}>
                  <span style={{ background: band.color }} aria-hidden="true" />
                  {i === HEAT_BANDS.length - 1 ? `≥ ${band.min}` : `${band.min}–${band.min + 5}`}
                </li>
              ))}
              <li className="nastroj-applet-legend-unit">dB</li>
            </ul>
          </div>
        ) : null}
      </div>
      </div>

      </div>
      <div className="nastroj-applet-controls">
        <section className="nastroj-applet-card" aria-label={tx("Zdroje hluku")}>
          <div className="nastroj-applet-card-head">
            <h3>{tx("Zdroje hluku")}</h3>
            <button
              type="button"
              className="button nastroj-btn nastroj-btn--ghost nastroj-add-btn"
              onClick={addSource}
              disabled={sources.length >= MAX_SOURCES}
            >
              {tx("+ Přidat zdroj")}
            </button>
          </div>
          <ul className="nastroj-source-list">
            {sources.map((s) => {
              const kind = s.levelKind ?? "pressure";
              return (
                <li
                  key={s.id}
                  className={`nastroj-source${s.id === selected?.id ? " is-selected" : ""}`}
                  style={{ ["--source-color" as string]: colorOf(s.id) } as CSSProperties}
                >
                  <div className="nastroj-source-head">
                    <button
                      type="button"
                      className="nastroj-source-badge"
                      aria-label={`${tx("Vybrat")} ${s.label}`}
                      aria-pressed={s.id === selected?.id}
                      onClick={() => setSelectedId(s.id)}
                    >
                      {s.letter}
                    </button>
                    <input
                      className="nastroj-source-name"
                      aria-label={`${tx("Název zdroje")} ${s.letter}`}
                      value={s.label}
                      maxLength={32}
                      onFocus={() => setSelectedId(s.id)}
                      onChange={(e) => updateSource(s.id, { label: e.target.value })}
                    />
                    <button
                      type="button"
                      className="nastroj-icon-btn"
                      aria-label={`${tx("Odebrat")} ${s.label}`}
                      disabled={sources.length <= 1}
                      onClick={() => removeSource(s.id)}
                    >
                      ×
                    </button>
                  </div>
                    <label className="nastroj-field nastroj-field--compact nastroj-kind">
                      <span className="sr-only">{tx("Zadaná hladina:")} {s.label}</span>
                      <select
                        onFocus={() => setSelectedId(s.id)}
                        value={kind}
                        onChange={(e) => updateSource(s.id, { levelKind: e.target.value as SourceLevelKind })}
                      >
                        {LEVEL_KINDS.map((k) => (
                          <option key={k.id} value={k.id}>
                            {tx(k.label)}
                          </option>
                        ))}
                      </select>
                    </label>
                  <div className="nastroj-source-fields" onFocus={() => setSelectedId(s.id)}>
                    <NumField
                      label={kind === "pressure" ? tx("Hladina Lp(r₀)") : tx("Akustický výkon LW")}
                      value={s.levelAtRefDb}
                      min={0}
                      max={150}
                      unit="dB"
                      onChange={(v) => updateSource(s.id, { levelAtRefDb: v })}
                    />
                    {kind === "pressure" ? (
                      <NumField
                        label={tx("Vzdálenost r₀")}
                        value={s.refDistanceM}
                        min={0.1}
                        max={100}
                        unit="m"
                        onChange={(v) => updateSource(s.id, { refDistanceM: v })}
                      />
                    ) : null}
                    <NumField
                      label={tx("Výška zdroje")}
                      value={s.heightM}
                      min={0}
                      max={50}
                      unit="m"
                      onChange={(v) => updateSource(s.id, { heightM: v })}
                    />
                    <PointFields
                      label={tx("Poloha")}
                      point={s.position}
                      onChange={(p) => updateSource(s.id, { position: clampPoint(p) })}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <details className="nastroj-more nastroj-help">
          <summary>{tx("Jak zadat tlak nebo výkon zdroje")}</summary>
          <p className="nastroj-field-hint">
            {tx("Hladinu tlaku L")}<sub>p</sub> {tx("zadejte i se vzdáleností, ve které platí, třeba 65 dB v 1 m. Akustický výkon L")}
            <sub>W</sub> {tx("z technického listu nezávisí na vzdálenosti, proto stačí zvolit, zda zdroj stojí na zemi, nebo volně v prostoru.")}
          </p>
          </details>
        </section>

        <section className="nastroj-applet-card" aria-label={tx("Měřicí místo a bariéra")}>
          <div className="nastroj-applet-card-head">
            <h3>{tx("Měřicí místo")}</h3>
          </div>
          <div className="nastroj-source-fields nastroj-receiver-fields">
            <NumField
              label={tx("Výška mikrofonu")}
              value={receiver.heightM}
              min={0}
              max={50}
              unit="m"
              onChange={(v) => setReceiver((prev) => ({ ...prev, heightM: v }))}
            />
            <PointFields
              label={tx("Poloha")}
              point={receiver.position}
              onChange={(p) => setReceiver((prev) => ({ ...prev, position: clampPoint(p) }))}
            />
          </div>

          <div className="nastroj-applet-card-head nastroj-applet-card-head--spaced">
            <h3>{tx("Bariéry")}</h3>
            <button type="button" className="nastroj-link-btn" disabled={walls.length >= MAX_WALLS}
              onClick={() => {
                const x = [100, 120, 80, 140, 60, 160].find(x => !walls.some(w => w.a.x === x && w.b.x === x)) ?? 100;
                addWall({ ...DEFAULT_BARRIER.a, x }, { ...DEFAULT_BARRIER.b, x });
              }}>{tx("+ Přidat podle souřadnic")}</button>
          </div>
          <div className="nastroj-wall-actions">
          <div className="nastroj-mode-tabs" role="group" aria-label={tx("Upravit bariéru")}>
            {walls.map(w => <button key={w.id} type="button" aria-pressed={wall?.id === w.id}
              className={wall?.id === w.id ? "is-active" : undefined}
              onClick={() => setActiveWall(w.id)}>B{w.id}{!w.enabled ? " (vyp.)" : ""}</button>)}
          </div>
          {wall && <>
              <label className="nastroj-toggle"><input type="checkbox" checked={wall.enabled}
                onChange={e => updateWall(wall.id, { enabled: e.target.checked })} />B{wall.id} {tx("zapnuta")}</label>
              <button type="button" className="nastroj-link-btn"
                onClick={() => setWalls(prev => prev.filter(w => w.id !== wall.id))}>{tx("Odebrat B")}{wall.id}</button>
          </>}
          </div>
          {wall && <div key={wall.id} className="nastroj-wall-fields">
            {!showWalls && <p className="nastroj-field-hint">{tx("Nad plánem máte vypnuté všechny bariéry.")}</p>}
            <label className="nastroj-field nastroj-field--compact"><span>{tx("Materiál bariéry B")}{wall.id}</span>
              <select value={wall.material} onChange={e => {
                const material = Number(e.target.value);
                updateWall(wall.id, { material, transmissionDb: material === CUSTOM_RW ? 0 : MATERIALS[material].db });
              }}>
                {MATERIALS.map((m,i) => <option key={i} value={i}>{tx(m.label)}</option>)}
              </select>
            </label>
            <NumField label={`${tx("Výška B")}${wall.id}`} value={wall.heightM}
              min={0} max={30} unit="m" onChange={heightM => updateWall(wall.id, { heightM })} />
            {wall.material === CUSTOM_RW && (
              <NumField label={tx("Vážená neprůzvučnost Rw")} value={wall.transmissionDb ?? 0}
                min={0} max={100} unit="dB" onChange={transmissionDb => updateWall(wall.id, { transmissionDb })} />
            )}
            <p className="nastroj-field-hint">{wall.material === CUSTOM_RW
              ? tx("Zadejte hodnotu výrobce. Při 0 dB nepřisuzujeme bariéře žádný účinek.")
              : wall.material ? tx("TL je orientační hodnota pro silniční hluk, nikoli Rw výrobku.") : tx("Počítáme s neprůzvučnou stěnou bez prostupu zvuku.")}</p>
            <div className="nastroj-wall-ends">
              <PointFields label={tx("Konec 1")} point={wall.a} onChange={p => updateWall(wall.id, { a: clampPoint(p) })} />
              <PointFields label={tx("Konec 2")} point={wall.b} onChange={p => updateWall(wall.id, { b: clampPoint(p) })} />
            </div>
          </div>}
          <div className="nastroj-frequency">
            <label className="nastroj-field nastroj-field--compact">
              <span>{tx("Frekvence pro celý plán")}</span>
              <select
                value={frequencyHz}
                onChange={(e) => setFrequencyHz(Number(e.target.value))}
                aria-label={tx("Frekvence pro výpočet bariéry")}
              >
                {FREQUENCIES.map((f) => (
                  <option key={f} value={f}>
                    {f} Hz{f === 500 ? tx("(výchozí)") : ""}
                  </option>
                ))}
              </select>
            </label>
          <p className="nastroj-field-hint">
            {tx("Nízké frekvence mají delší vlnu a bariéra je tlumí méně. Zkuste porovnat 125 Hz a 2 000 Hz.")}
          </p>
          </div>
        </section>
      </div>
      </div>

      {multiWallPaths.length > 0 && (
        <ul className="nastroj-wall-paths" aria-label={tx("Dráhy zvuku přes více bariér")}>
          {multiWallPaths.map(c => (
            <li key={c.id}>
              <strong>{c.label}:</strong> {c.barrierShadow
                ? tx("Dráha přes") + " " + c.barrierIndices.map(i => "B" + barriers[i].id).join(" → ") +
                  " " + tx("(prodloužení") + " " + formatPlain(c.pathDiffM, 3) + " m)."
                : tx("Přímá spojnice vede na úrovni hran nebo nad nimi.")}
            </li>
          ))}
        </ul>
      )}
      <details className="nastroj-more">
        <summary>{tx("Příspěvky jednotlivých zdrojů hluku")}</summary>
        <div className="nastroj-applet-table-wrap">
        <table className="nastroj-table">
          <caption className="sr-only">{tx("Příspěvky jednotlivých zdrojů k hladině u měřicího místa")}</caption>
          <thead>
            <tr>
              <th scope="col">{tx("Zdroj")}</th>
              <th scope="col">{tx("Zadáno")}</th>
              <th scope="col" className="num">
                {tx("Vzdálenost")}
              </th>
              <th scope="col" className="num">
                {tx("Šíření")}
              </th>
              <th scope="col" className="num">
                {tx("Bariéra")}
              </th>
              <th scope="col" className="num">
                {tx("U měřicího místa")}
              </th>
              <th scope="col">{tx("Podíl energie")}</th>
            </tr>
          </thead>
          <tbody>
            {!("error" in calc)
              ? calc.contributions.map((c) => {
                  const source = sourceById.get(c.id);
                  const share = (10 ** (c.levelAtReceiverDb / 10) / energyTotal) * 100;
                  return (
                    <tr key={c.id}>
                      <th scope="row">
                        <span className="nastroj-dot" style={{ background: colorOf(c.id) }} aria-hidden="true" />
                        {c.label}
                      </th>
                      <td>{source ? inputSummary(source, tx) : "—"}</td>
                      <td className="num">{formatNumber(c.distanceM, 1)} m</td>
                      <td className="num">{signedLoss(c.geometricLossDb)}</td>
                      <td className="num">
                        {!hasWalls ? (
                          "—"
                        ) : !c.barrierBlocked ? (
                          tx("mimo bariéru")
                        ) : (
                          <>
                            {c.barrierLossDb > 0 ? `−${formatNumber(c.barrierLossDb, 1)} dB` : "0 dB"}
                            <span className="nastroj-table-sub">
                              {c.barrierIndices.map(i => "B" + barriers[i].id).join(" → ")}
                              {c.barrierShadow ? tx(": stín") : tx(": bez zastínění")}
                              {c.spanM > 0 && `${tx(", mezi hranami")} ${formatPlain(c.spanM, 2)} m`}
                              {c.fresnelN !== null && `, N = ${formatNumber(c.fresnelN, 2)}`}
                            </span>
                          </>
                        )}
                      </td>
                      <td className="num">
                        <strong>{formatDb(c.levelAtReceiverDb)}</strong>
                      </td>
                      <td>
                        <span className="nastroj-meter" style={{ ["--meter-color" as string]: colorOf(c.id) } as CSSProperties}>
                          <span className="nastroj-meter-track" aria-hidden="true">
                            <span className="nastroj-meter-fill" style={{ width: `${share}%` }} />
                          </span>
                          <span className="nastroj-meter-value">{formatNumber(share, share < 10 ? 1 : 0)}&nbsp;%</span>
                        </span>
                      </td>
                    </tr>
                  );
                })
              : null}
          </tbody>
          {!("error" in calc) ? (
            <tfoot>
              <tr>
                <th scope="row" colSpan={5}>
                  {tx("Celkem (energetický součet)")}
                </th>
                <td className="num">
                  <strong>{formatDb(calc.totalDb)}</strong>
                </td>
                <td>100&nbsp;%</td>
              </tr>
            </tfoot>
          ) : null}
        </table>
        </div>
      </details>

      <NastrojFormula
        note={`${tx("Vzdálenost počítáme šikmo, s rozdílem výšek zdroje a měřicího místa. Útlum bariéry je v modelu omezen na")} ${BARRIER_CAP_DB} dB.`}
      >
        <p>
          {tx("Hladina bodového zdroje klesá se vzdáleností r. Když znáte hladinu akustického tlaku L")}<sub>p</sub> {tx("ve vzdálenosti r")}
          <sub>0</sub>{tx(", například z měření nebo technického listu, platí:")}
        </p>
        <p className="nastroj-eq" role="math">
          L(r) = L<sub>p</sub>(r<sub>0</sub>) − 20 · log<sub>10</sub>( r / r<sub>0</sub> )
        </p>
        <p>
          {tx("Při každém zdvojnásobení vzdálenosti klesne hladina o 6 dB, u zdroje na zemi i volně v prostoru. Pokles o 3 dB na zdvojnásobení vzdálenosti platí pro liniový zdroj, například silnici s hustým provozem.")}
        </p>
        <p>
          {tx("Z akustického výkonu L")}<sub>W</sub> {tx("vypočteme hladinu tlaku podle prostorového úhlu Ω, do kterého zdroj vyzařuje: 2π pro zdroj na odrazivé zemi, 4π pro zdroj volně v prostoru (o 3 dB méně).")}
        </p>
        <p className="nastroj-eq" role="math">
          L(r) = L<sub>W</sub> − 10 · log<sub>10</sub>( Ω · r<sup>2</sup> )
        </p>
        <p>
          {tx("V řezu od zdroje k měřicímu místu vedeme nejkratší dráhu přes překážky, jako byste přes ně napnuli provázek. Hrany pod touto dráhou ji neprodlužují. Rozdíl délek oproti přímé spojnici označujeme δ, vlnovou délku λ = 340 / f v metrech.")}
        </p>
        <p className="nastroj-eq" role="math">
          N = 2δ / λ, IL ≈ 10 · log<sub>10</sub>(3 + 20 · N · C″)
        </p>
        <p>
          {tx("Když přímá spojnice vede nad horní hranou bariéry, je δ záporné a útlum rychle klesá k nule. Při spojnici přesně po hraně vychází 4,8 dB.")}
        </p>
        <p>{tx("U více účinných hran měříme vzdálenost e po dráze od první k poslední hraně. Je-li e větší než 0,3 m, použijeme korekci C″ = (1 + (5λ/e)²) / (1/3 + (5λ/e)²), jinak C″ = 1 (")}<a href="https://www.easa.europa.eu/en/downloads/132005/en#page=29">{tx("EASA, vztah 44")}</a>{tx("). Při volném výhledu posuzujeme hranu s nejmenší oklikou. Útlum omezujeme na 0 až 25 dB.")}</p>
        <p>{tx("Jde o orientační porovnání, nikoli normový výpočet. Neřešíme boční hrany, netěsnosti ani odrazy mezi stěnami. Zvlášť u krátkých bariér může model přínos nadhodnotit. Samotný dotyk konce stěny nepočítáme. Ve spoji dvou dílů napříč paprskem bereme menší výšku a slabší neprůzvučnost. U překrývajících se stěn bereme vyšší hranu.")}</p>
        <p>{tx("Prostup materiálem aproximujeme energeticky: podíl 10^(−T/10) prochází danou stěnou, pro zbývající podíl počítáme ohyb. Další stěny posuzujeme v obou případech. T je orientační TL pro silniční dopravu (")}<a href="https://www.fhwa.dot.gov/Environment/noise/noise_barriers/design_construction/design/design03.cfm">{tx("FHWA, tabulka 3")}</a>{tx(") nebo Vámi zadanou váženou neprůzvučnost Rw. Jde o zjednodušené porovnání variant. Pro návrh stěny potřebujeme pásmové hodnoty R a spektrum zdroje.")}</p>
        <p>{tx("Příspěvky zdrojů se sčítají energeticky:")}</p>
        <p className="nastroj-eq" role="math">
          L<sub>{tx("celk")}</sub> = 10 · log<sub>10</sub>( Σ 10<sup>L<sub>i</sub>/10</sup> )
        </p>
      </NastrojFormula>
    </div>
  );
}
