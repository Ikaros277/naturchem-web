"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { NastrojFormula } from "@/components/nastroje/NastrojFormula";
import {
  BARRIER_CAP_DB,
  clamp,
  formatDb,
  formatNumber,
  formatPlain,
  multiSourceLevelAtReceiver,
  segmentIntersectionPoint,
  type BarrierInput,
  type NoiseSourceInput,
  type Point2,
  type ReceiverInput,
  type SourceContribution,
  type SourceLevelKind
} from "@/lib/nastroje/math";

/** Plan view extent in metres and SVG units per metre. */
const WORLD_W = 80;
const WORLD_H = 50;
const PX = 10;
const LETTERS = "ABCDEF";
const MAX_SOURCES = LETTERS.length;
const HEAT_STEP_M = 2.5;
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
  | { kind: "barrier"; end: "a" | "b" };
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
    position: { x: 14, y: 32 },
    heightM: 1.5
  },
  {
    id: "s2",
    letter: "B",
    label: "Zdroj B",
    levelKind: "pressure",
    levelAtRefDb: 78,
    refDistanceM: 1,
    position: { x: 22, y: 12 },
    heightM: 3
  }
];
const DEFAULT_RECEIVER: ReceiverInput = { position: { x: 66, y: 26 }, heightM: 1.5 };
const DEFAULT_BARRIER: BarrierInput = { a: { x: 40, y: 14 }, b: { x: 40, y: 40 }, heightM: 4, enabled: true };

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

function inputSummary(s: AppletSource): string {
  const level = formatNumber(s.levelAtRefDb, 1);
  if ((s.levelKind ?? "pressure") === "pressure") return `Lp ${level} dB v ${formatPlain(s.refDistanceM, 2)} m`;
  return `LW ${level} dB, ${s.levelKind === "power-hemisphere" ? "na zemi" : "volně"}`;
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
  const [text, setText] = useState(fmtField(value));
  const [focused, setFocused] = useState(false);
  const shown = focused ? text : fmtField(value);
  const parsed = Number(text.replace(",", "."));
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
            const n = Number(next.replace(",", "."));
            if (next.trim() !== "" && Number.isFinite(n) && n >= min && n <= max) onChange(n);
          }}
        />
        {unit ? <span className="nastroj-unit">{unit}</span> : null}
      </div>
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
    </details>
  );
}

export function NoiseAttenuationApplet() {
  const baseId = useId();
  const idCounter = useRef(3);
  const barrierNextEnd = useRef<"a" | "b">("a");

  const [sources, setSources] = useState<AppletSource[]>(DEFAULT_SOURCES);
  const [receiver, setReceiver] = useState<ReceiverInput>(DEFAULT_RECEIVER);
  const [barrier, setBarrier] = useState<BarrierInput>(DEFAULT_BARRIER);
  const [frequencyHz, setFrequencyHz] = useState<number>(500);
  const [mode, setMode] = useState<Mode>("move");
  const [selectedId, setSelectedId] = useState<string>("s1");
  const [showHeat, setShowHeat] = useState(true);
  const [dragTarget, setDragTarget] = useState<DragTarget | null>(null);
  const dragging = dragTarget !== null;

  const calc = useMemo(
    () => multiSourceLevelAtReceiver({ sources, receiver, barrier, frequencyHz }),
    [sources, receiver, barrier, frequencyHz]
  );
  const calcOpen = useMemo(
    () => multiSourceLevelAtReceiver({ sources, receiver, barrier: { ...barrier, enabled: false }, frequencyHz }),
    [sources, receiver, barrier, frequencyHz]
  );

  const heat = useMemo(() => {
    if (!showHeat) return [] as { x: number; y: number; color: string }[];
    const cells: { x: number; y: number; color: string }[] = [];
    const cols = Math.round(WORLD_W / HEAT_STEP_M);
    const rows = Math.round(WORLD_H / HEAT_STEP_M);
    for (let cy = 0; cy < rows; cy++) {
      for (let cx = 0; cx < cols; cx++) {
        const res = multiSourceLevelAtReceiver({
          sources,
          receiver: { position: { x: (cx + 0.5) * HEAT_STEP_M, y: (cy + 0.5) * HEAT_STEP_M }, heightM: receiver.heightM },
          barrier,
          frequencyHz
        });
        if ("error" in res) continue;
        const color = bandColor(res.totalDb);
        if (color) cells.push({ x: cx * HEAT_STEP_M * PX, y: cy * HEAT_STEP_M * PX, color });
      }
    }
    return cells;
  }, [showHeat, sources, receiver.heightM, barrier, frequencyHz]);

  function toWorld(svg: SVGSVGElement | null, clientX: number, clientY: number): Point2 {
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return clampPoint({
      x: ((clientX - rect.left) / rect.width) * WORLD_W,
      y: ((clientY - rect.top) / rect.height) * WORLD_H
    });
  }

  function moveTarget(target: DragTarget, p: Point2) {
    if (target.kind === "source") {
      setSources((prev) => prev.map((s) => (s.id === target.id ? { ...s, position: p } : s)));
    } else if (target.kind === "receiver") {
      setReceiver((prev) => ({ ...prev, position: p }));
    } else {
      setBarrier((prev) => ({ ...prev, [target.end]: p }));
    }
  }

  function currentPoint(target: DragTarget): Point2 {
    if (target.kind === "source") return sources.find((s) => s.id === target.id)?.position ?? { x: 0, y: 0 };
    if (target.kind === "receiver") return receiver.position;
    return barrier[target.end];
  }

  function handleProps(target: DragTarget) {
    return {
      onPointerDown: (e: ReactPointerEvent<SVGGElement>) => {
        if (mode !== "move") return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragTarget(target);
        if (target.kind === "source") setSelectedId(target.id);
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
      label: `Zdroj ${letter}`,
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
      const end = barrierNextEnd.current;
      if (end === "a") {
        setBarrier((prev) => ({
          ...prev,
          enabled: true,
          a: p,
          b: clampPoint({ x: p.x, y: p.y + 10 > WORLD_H ? p.y - 10 : p.y + 10 })
        }));
        barrierNextEnd.current = "b";
      } else {
        setBarrier((prev) => ({ ...prev, enabled: true, b: p }));
        barrierNextEnd.current = "a";
        setMode("move");
      }
    }
  }

  function updateSource(id: string, patch: Partial<AppletSource>) {
    setSources((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function addSource() {
    if (sources.length >= MAX_SOURCES) return;
    const n = sources.length;
    const source = createSource(clampPoint({ x: 8 + ((n * 11) % 24), y: 10 + ((n * 17) % 32) }));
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
    setSources(DEFAULT_SOURCES);
    setReceiver(DEFAULT_RECEIVER);
    setBarrier(DEFAULT_BARRIER);
    setFrequencyHz(500);
    setSelectedId("s1");
    setMode("move");
    idCounter.current = 3;
    barrierNextEnd.current = "a";
  }

  const selected = sources.find((s) => s.id === selectedId) ?? sources[0];
  const sourceById = new Map(sources.map((s) => [s.id, s] as const));
  const colorOf = (id: string) => colorFor(sourceById.get(id)?.letter ?? "A");

  const contributionById = new Map<string, SourceContribution>(
    "error" in calc ? [] : calc.contributions.map((c) => [c.id, c] as const)
  );
  const shaded = "error" in calc ? [] : calc.contributions.filter((c) => c.barrierShadow);
  const overTop = "error" in calc ? [] : calc.contributions.filter((c) => c.barrierBlocked && !c.barrierShadow);
  const barrierGain = !("error" in calc) && !("error" in calcOpen) ? calcOpen.totalDb - calc.totalDb : null;
  const energyTotal = !("error" in calc) ? calc.contributions.reduce((a, c) => a + 10 ** (c.levelAtReceiverDb / 10), 0) : 1;
  const dominant =
    "error" in calc
      ? null
      : calc.contributions.reduce((best, c) => (c.levelAtReceiverDb > best.levelAtReceiverDb ? c : best));

  const modeHints: Record<Mode, string> = {
    move: "Tažením posouvejte zdroje, měřicí místo a konce bariéry. Šipkami (Shift = větší krok) posunete vybraný bod z klávesnice.",
    source: sources.length >= MAX_SOURCES ? `Dosáhli jste maxima ${MAX_SOURCES} zdrojů.` : "Klikněte do plánu, kam chcete umístit nový zdroj.",
    receiver: "Klikněte do plánu, kam chcete umístit měřicí místo.",
    barrier: "Klikněte dvakrát: nejprve první a pak druhý konec bariéry."
  };

  const modes: [Mode, string][] = [
    ["move", "Přesouvat"],
    ["source", "+ Zdroj"],
    ["receiver", "Měřicí místo"],
    ["barrier", "Umístit bariéru"]
  ];

  return (
    <div className="nastroj-panel nastroj-applet">
      <aside className="nastroj-disclaimer nastroj-disclaimer--strong" role="note">
        <p>
          <strong>Zjednodušený model</strong> — bodové zdroje a Maekawa pro jednu frekvenci, bez terénu, odrazů ani
          pozadí. Pro KHS nebo stavební úřad zpracujeme{" "}
          <Link href="/sluzby/hlukove-studie/">hlukovou studii</Link> nebo hluk{" "}
          <Link href="/sluzby/mereni-hluku/">změříme</Link>.
        </p>
      </aside>

      <div className="nastroj-applet-toolbar">
        <div className="nastroj-mode-tabs" role="group" aria-label="Režim úprav plánu">
          {modes.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              className={mode === id ? "is-active" : undefined}
              onClick={() => {
                setMode(id);
                barrierNextEnd.current = "a";
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="nastroj-toggle">
          <input type="checkbox" checked={showHeat} onChange={(e) => setShowHeat(e.target.checked)} />
          <span>Mapa hladin</span>
        </label>
        <label className="nastroj-toggle">
          <input
            type="checkbox"
            checked={barrier.enabled}
            onChange={(e) => setBarrier((prev) => ({ ...prev, enabled: e.target.checked }))}
          />
          <span>Bariéra</span>
        </label>
        <button type="button" className="nastroj-link-btn" onClick={reset}>
          Obnovit výchozí
        </button>
      </div>
      <p className="nastroj-applet-hint" id={`${baseId}-hint`}>
        {modeHints[mode]}
      </p>

      <div className="nastroj-applet-main">
      <div className="nastroj-applet-stage">
        <svg
          className={`nastroj-applet-svg${mode !== "move" ? " is-placing" : ""}${dragging ? " is-dragging" : ""}`}
          viewBox={`0 0 ${WORLD_W * PX} ${WORLD_H * PX}`}
          role="group"
          aria-label={`Půdorys areálu ${WORLD_W} × ${WORLD_H} metrů se zdroji hluku, měřicím místem a bariérou`}
          aria-describedby={`${baseId}-hint`}
          onPointerDown={onBackgroundPointerDown}
        >
          <rect className="nastroj-applet-bg" x={0} y={0} width={WORLD_W * PX} height={WORLD_H * PX} />

          <g className="nastroj-applet-heat" aria-hidden="true">
            {heat.map((cell) => (
              <rect
                key={`${cell.x}-${cell.y}`}
                x={cell.x}
                y={cell.y}
                width={HEAT_STEP_M * PX}
                height={HEAT_STEP_M * PX}
                fill={cell.color}
                shapeRendering="crispEdges"
              />
            ))}
          </g>

          <g className="nastroj-applet-grid" aria-hidden="true">
            {Array.from({ length: WORLD_W / 10 + 1 }, (_, i) => (
              <g key={`gx${i}`}>
                <line x1={i * 100} y1={0} x2={i * 100} y2={WORLD_H * PX} />
                {i > 0 && i < WORLD_W / 10 ? (
                  <text className="nastroj-applet-axis" x={i * 100 + 4} y={WORLD_H * PX - 6}>
                    {i * 10} m
                  </text>
                ) : null}
              </g>
            ))}
            {Array.from({ length: WORLD_H / 10 + 1 }, (_, i) => (
              <g key={`gy${i}`}>
                <line x1={0} y1={i * 100} x2={WORLD_W * PX} y2={i * 100} />
                {i > 0 && i < WORLD_H / 10 ? (
                  <text className="nastroj-applet-axis" x={6} y={i * 100 - 4}>
                    {i * 10} m
                  </text>
                ) : null}
              </g>
            ))}
          </g>

          {selected ? (
            <g className="nastroj-applet-rings" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => {
                const r = (i + 1) * 10;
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

          <g className="nastroj-applet-barrier" aria-hidden="true">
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
                bariéra h = {formatPlain(barrier.heightM, 2)} m
              </text>
            ) : null}
          </g>

          <g className="nastroj-applet-rays" aria-hidden="true">
            {sources.map((s) => {
              const c = contributionById.get(s.id);
              const shadow = Boolean(c?.barrierShadow);
              const color = colorOf(s.id);
              const cross = c?.barrierBlocked
                ? segmentIntersectionPoint(s.position, receiver.position, barrier.a, barrier.b)
                : null;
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
                  {cross ? (
                    <circle
                      className={`nastroj-applet-cross${shadow ? "" : " is-clear"}`}
                      cx={cross.x * PX}
                      cy={cross.y * PX}
                      r={5}
                    />
                  ) : null}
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

          {barrier.enabled
            ? (["a", "b"] as const).map((end) => (
                <g
                  key={`barrier-${end}`}
                  className="nastroj-applet-handle nastroj-applet-handle--barrier"
                  tabIndex={0}
                  role="button"
                  aria-label={`Konec bariéry ${end === "a" ? "1" : "2"}, poloha ${fmtField(barrier[end].x)} m, ${fmtField(barrier[end].y)} m`}
                  transform={`translate(${barrier[end].x * PX} ${barrier[end].y * PX})`}
                  {...handleProps({ kind: "barrier", end })}
                >
                  <circle className="nastroj-applet-hit" r={26} />
                  <rect className="nastroj-applet-barrier-end" x={-9} y={-9} width={18} height={18} rx={3} />
                </g>
              ))
            : null}

          {sources.map((s) => {
            const color = colorOf(s.id);
            const isSel = s.id === selected?.id;
            return (
              <g
                key={s.id}
                className={`nastroj-applet-handle nastroj-applet-handle--source${isSel ? " is-selected" : ""}`}
                tabIndex={0}
                role="button"
                aria-label={`${s.label}, poloha ${fmtField(s.position.x)} m, ${fmtField(s.position.y)} m`}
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
            aria-label={`Měřicí místo, poloha ${fmtField(receiver.position.x)} m, ${fmtField(receiver.position.y)} m`}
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
          <p className="nastroj-result-error">{calc.error}</p>
        ) : (
          <>
            <div className="nastroj-result">
              <p className="nastroj-result-label">Hladina u měřicího místa</p>
              <p className="nastroj-result-value">{formatDb(calc.totalDb)}</p>
              <p className="nastroj-result-meta">
                Energetický součet {calc.contributions.length === 1 ? "jednoho zdroje" : `${calc.contributions.length} zdrojů`}
                {barrier.enabled && barrier.heightM > 0 ? " včetně bariéry" : " bez bariéry"}.
              </p>
              {dominant && calc.contributions.length > 1 ? (
                <p className="nastroj-result-meta">
                  Nejvíc přispívá {dominant.label} ({formatNumber((10 ** (dominant.levelAtReceiverDb / 10) / energyTotal) * 100, 0)} %
                  zvukové energie).
                </p>
              ) : null}
            </div>
            <div className="nastroj-result nastroj-result--soft">
              <p className="nastroj-result-label">Přínos bariéry</p>
              <p className="nastroj-result-value nastroj-result-value--sm">
                {!barrier.enabled || barrierGain === null
                  ? "vypnuto"
                  : barrierGain < 0.05
                    ? "0 dB"
                    : `−${formatNumber(barrierGain, 1)} dB`}
              </p>
              <p className="nastroj-result-meta">
                {!barrier.enabled
                  ? "Bariéru zapnete přepínačem nad plánem."
                  : barrier.heightM === 0 ? "Při nulové výšce nemá bariéra žádný účinek."
                  : "totalDb" in calcOpen
                    ? `Bez bariéry ${formatDb(calcOpen.totalDb)}.`
                    : null}
              </p>
              {barrier.enabled && barrier.heightM > 0 ? (
                <p className="nastroj-result-meta">
                  {shaded.length > 0 ? `Ve stínu bariéry: ${shaded.map((c) => c.label).join(", ")}. ` : ""}
                  {overTop.length > 0
                    ? `Nad horní hranou vede spojnice od: ${overTop.map((c) => c.label).join(", ")}. Pomůže vyšší bariéra.`
                    : shaded.length === 0
                      ? "Bariéra nestíní žádný zdroj. Prodlužte ji nebo ji přesuňte mezi zdroje a měřicí místo."
                      : ""}
                </p>
              ) : null}
            </div>
          </>
        )}

        {showHeat ? (
          <div className="nastroj-applet-legend-wrap">
            <p className="nastroj-applet-legend-title">
              Mapa hladin ve výšce měřicího místa {formatPlain(receiver.heightM, 2)} m
              {barrier.enabled && barrier.heightM > 0 ? ", s bariérou" : ", bez bariéry"}
            </p>
            <ul className="nastroj-applet-legend" aria-label="Legenda mapy hladin">
              <li>
                <span className="is-empty" aria-hidden="true" />
                pod 35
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

      <div className="nastroj-applet-controls">
        <section className="nastroj-applet-card" aria-label="Zdroje hluku">
          <div className="nastroj-applet-card-head">
            <h3>Zdroje hluku</h3>
            <button
              type="button"
              className="button nastroj-btn nastroj-btn--ghost nastroj-add-btn"
              onClick={addSource}
              disabled={sources.length >= MAX_SOURCES}
            >
              + Přidat zdroj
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
                      aria-label={`Vybrat ${s.label}`}
                      aria-pressed={s.id === selected?.id}
                      onClick={() => setSelectedId(s.id)}
                    >
                      {s.letter}
                    </button>
                    <input
                      className="nastroj-source-name"
                      aria-label={`Název zdroje ${s.letter}`}
                      value={s.label}
                      maxLength={32}
                      onFocus={() => setSelectedId(s.id)}
                      onChange={(e) => updateSource(s.id, { label: e.target.value })}
                    />
                    <button
                      type="button"
                      className="nastroj-icon-btn"
                      aria-label={`Odebrat ${s.label}`}
                      disabled={sources.length <= 1}
                      onClick={() => removeSource(s.id)}
                    >
                      ×
                    </button>
                  </div>
                  <div className="nastroj-source-fields" onFocus={() => setSelectedId(s.id)}>
                    <label className="nastroj-field nastroj-field--compact nastroj-field--wide">
                      <span>Zadaná hladina</span>
                      <select
                        value={kind}
                        onChange={(e) => updateSource(s.id, { levelKind: e.target.value as SourceLevelKind })}
                      >
                        {LEVEL_KINDS.map((k) => (
                          <option key={k.id} value={k.id}>
                            {k.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <NumField
                      label={kind === "pressure" ? "Hladina Lp(r₀)" : "Akustický výkon LW"}
                      value={s.levelAtRefDb}
                      min={0}
                      max={150}
                      unit="dB"
                      onChange={(v) => updateSource(s.id, { levelAtRefDb: v })}
                    />
                    {kind === "pressure" ? (
                      <NumField
                        label="Vzdálenost r₀"
                        value={s.refDistanceM}
                        min={0.1}
                        max={100}
                        unit="m"
                        onChange={(v) => updateSource(s.id, { refDistanceM: v })}
                      />
                    ) : null}
                    <NumField
                      label="Výška zdroje"
                      value={s.heightM}
                      min={0}
                      max={50}
                      unit="m"
                      onChange={(v) => updateSource(s.id, { heightM: v })}
                    />
                    <PointFields
                      label="Poloha"
                      point={s.position}
                      onChange={(p) => updateSource(s.id, { position: clampPoint(p) })}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="nastroj-field-hint">
            Hladinu tlaku L<sub>p</sub> zadejte i se vzdáleností, ve které platí, třeba 65 dB v 1 m. Akustický výkon L
            <sub>W</sub> z technického listu nezávisí na vzdálenosti, proto stačí zvolit, zda zdroj stojí na zemi, nebo
            volně v prostoru.
          </p>
        </section>

        <section className="nastroj-applet-card" aria-label="Měřicí místo a bariéra">
          <div className="nastroj-applet-card-head">
            <h3>Měřicí místo</h3>
          </div>
          <div className="nastroj-source-fields">
            <NumField
              label="Výška mikrofonu"
              value={receiver.heightM}
              min={0}
              max={50}
              unit="m"
              onChange={(v) => setReceiver((prev) => ({ ...prev, heightM: v }))}
            />
            <PointFields
              label="Poloha"
              point={receiver.position}
              onChange={(p) => setReceiver((prev) => ({ ...prev, position: clampPoint(p) }))}
            />
          </div>

          <div className="nastroj-applet-card-head nastroj-applet-card-head--spaced">
            <h3>Bariéra</h3>
            <span className="nastroj-field-hint">{!barrier.enabled ? "Vypnuto nad plánem" : barrier.heightM === 0 ? "Bez účinku (0 m)" : "Zapnuto"}</span>
          </div>
          <div className="nastroj-source-fields">
            <NumField
              label="Výška bariéry"
              value={barrier.heightM}
              min={0}
              max={30}
              unit="m"
              onChange={(v) => setBarrier((prev) => ({ ...prev, heightM: v }))}
            />
            <label className="nastroj-field nastroj-field--compact">
              <span>Frekvence</span>
              <select
                value={frequencyHz}
                onChange={(e) => setFrequencyHz(Number(e.target.value))}
                aria-label="Frekvence pro výpočet bariéry"
              >
                {FREQUENCIES.map((f) => (
                  <option key={f} value={f}>
                    {f} Hz{f === 500 ? " (výchozí)" : ""}
                  </option>
                ))}
              </select>
            </label>
            <PointFields label="Konec 1" point={barrier.a} onChange={(p) => setBarrier((prev) => ({ ...prev, a: clampPoint(p) }))} />
            <PointFields label="Konec 2" point={barrier.b} onChange={(p) => setBarrier((prev) => ({ ...prev, b: clampPoint(p) }))} />
          </div>
          <p className="nastroj-field-hint">
            Nízké frekvence mají delší vlnu a bariéra je tlumí méně. Zkuste porovnat 125 Hz a 2 000 Hz.
          </p>
        </section>
      </div>

      <details className="nastroj-more">
        <summary>Příspěvky jednotlivých zdrojů hluku</summary>
        <div className="nastroj-applet-table-wrap">
        <table className="nastroj-table">
          <caption className="sr-only">Příspěvky jednotlivých zdrojů k hladině u měřicího místa</caption>
          <thead>
            <tr>
              <th scope="col">Zdroj</th>
              <th scope="col">Zadáno</th>
              <th scope="col" className="num">
                Vzdálenost
              </th>
              <th scope="col" className="num">
                Šíření
              </th>
              <th scope="col" className="num">
                Bariéra
              </th>
              <th scope="col" className="num">
                U měřicího místa
              </th>
              <th scope="col">Podíl energie</th>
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
                      <td>{source ? inputSummary(source) : "—"}</td>
                      <td className="num">{formatNumber(c.distanceM, 1)} m</td>
                      <td className="num">{signedLoss(c.geometricLossDb)}</td>
                      <td className="num">
                        {!barrier.enabled || barrier.heightM === 0 ? (
                          "—"
                        ) : !c.barrierBlocked ? (
                          "mimo bariéru"
                        ) : (
                          <>
                            {c.barrierLossDb > 0 ? `−${formatNumber(c.barrierLossDb, 1)} dB` : "0 dB"}
                            <span className="nastroj-table-sub">
                              {c.barrierShadow ? "stín" : "spojnice nad hranou"}
                              {c.fresnelN !== null ? `, N = ${formatNumber(c.fresnelN, 2)}` : ""}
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
                  Celkem (energetický součet)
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
        note={`Vzdálenost počítáme šikmo, s rozdílem výšek zdroje a měřicího místa. Útlum bariéry je v modelu omezen na ${BARRIER_CAP_DB} dB.`}
      >
        <p>
          Hladina bodového zdroje klesá se vzdáleností r. Když znáte hladinu akustického tlaku L<sub>p</sub> ve vzdálenosti r
          <sub>0</sub>, například z měření nebo technického listu, platí:
        </p>
        <p className="nastroj-eq" role="math">
          L(r) = L<sub>p</sub>(r<sub>0</sub>) − 20 · log<sub>10</sub>( r / r<sub>0</sub> )
        </p>
        <p>
          Při každém zdvojnásobení vzdálenosti klesne hladina o 6 dB, u zdroje na zemi i volně v prostoru. Pokles o 3 dB na
          zdvojnásobení vzdálenosti platí pro liniový zdroj, například silnici s hustým provozem.
        </p>
        <p>
          Z akustického výkonu L<sub>W</sub> vypočteme hladinu tlaku podle prostorového úhlu Ω, do kterého zdroj vyzařuje: 2π
          pro zdroj na odrazivé zemi, 4π pro zdroj volně v prostoru (o 3 dB méně).
        </p>
        <p className="nastroj-eq" role="math">
          L(r) = L<sub>W</sub> − 10 · log<sub>10</sub>( Ω · r<sup>2</sup> )
        </p>
        <p>
          Když spojnice zdroje a měřicího místa protne bariéru, připočteme zjednodušený útlum podle Maekawy. Z rozdílu drah přes
          horní hranu bariéry δ = a + b − d a vlnové délky λ = c / f (c ≈ 340 m/s) vypočteme Fresnelovo číslo N:
        </p>
        <p className="nastroj-eq" role="math">
          N = 2δ / λ, IL ≈ 10 · log<sub>10</sub>( 3 + 20 · N )
        </p>
        <p>
          Když přímá spojnice vede nad horní hranou bariéry, je δ záporné a útlum rychle klesá k nule. Při spojnici přesně po
          hraně vychází 4,8 dB.
        </p>
        <p>Příspěvky zdrojů se sčítají energeticky:</p>
        <p className="nastroj-eq" role="math">
          L<sub>celk</sub> = 10 · log<sub>10</sub>( Σ 10<sup>L<sub>i</sub>/10</sup> )
        </p>
      </NastrojFormula>
    </div>
  );
}
