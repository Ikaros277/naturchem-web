import type { ComponentType } from "react";

/**
 * Decorative line drawings for /nastroje hub cards, one scene per tool.
 * Every stroke stays at least 8 units inside the 240 × 110 viewBox in all hover frames;
 * hover motion is defined in nastroje.css under "Motif motion".
 */
export type NastrojMotifKind =
  | "duty"
  | "source"
  | "boiler"
  | "o2"
  | "db-sum"
  | "protocol"
  | "barrier";

export function motifForTool(id: string): NastrojMotifKind {
  switch (id) {
    case "pruvodce":
      return "duty";
    case "pruvodce-stacionarnim-zdrojem":
      return "source";
    case "pruvodce-plynovou-kotelnou":
      return "boiler";
    case "prepocet-o2":
      return "o2";
    case "scitani-hladin-hluku":
      return "db-sum";
    case "jak-cist-merici-protokol":
      return "protocol";
    case "utlum-hluku-vzdalenost":
      return "barrier";
    default:
      return "duty";
  }
}

const GRID = "M0 25H240M0 55H240M0 85H240M30 0V110M60 0V110M90 0V110M120 0V110M150 0V110M180 0V110M210 0V110";

/** Situation → two branches → recommended step. */
function DutyScene() {
  return (
    <>
      <rect data-motif="duty-start" x="16" y="40" width="44" height="30" rx="4" fill="currentColor" fillOpacity=".08" />
      <path d="M24 50h28M24 60h18" opacity=".45" />
      <path d="M60 55h14M74 55V33a4 4 0 0 1 4-4h12" opacity=".55" />
      <circle cx="74" cy="55" r="2.2" fill="currentColor" stroke="none" />
      <path data-motif="duty-tip-a" d="m85 25 5 4-5 4" />
      <rect data-motif="duty-a" x="90" y="18" width="48" height="22" rx="4" fill="currentColor" fillOpacity=".07" />
      <path d="M99 29h30" opacity=".5" />
      <g data-motif="duty-alt" opacity=".6">
        <path d="M74 55v22a4 4 0 0 0 4 4h12" />
        <path d="m85 77 5 4-5 4" />
        <rect x="90" y="70" width="48" height="22" rx="4" fill="currentColor" fillOpacity=".05" />
        <path d="M99 81h22" opacity=".6" />
      </g>
      <path d="M138 29h14a6 6 0 0 1 6 6v14a6 6 0 0 0 6 6h6" opacity=".55" />
      <path data-motif="duty-tip" d="m165 51 5 4-5 4" />
      <rect data-motif="duty-end" x="170" y="40" width="52" height="30" rx="4" fill="currentColor" fillOpacity=".1" />
      <path data-motif="duty-check" d="m187 55 6 6 12-12" />
      <path data-motif="duty-lit-1" pathLength={1} d="M60 55h14V33a4 4 0 0 1 4-4h12" opacity="0" />
      <path data-motif="duty-lit-2" pathLength={1} d="M138 29h14a6 6 0 0 1 6 6v14a6 6 0 0 0 6 6h6" opacity="0" />
    </>
  );
}

/** Industrial hall with a stack; the annex class tag snaps onto the stack clamp. */
function SourceScene() {
  return (
    <>
      <path d="M24 92h108" opacity=".4" />
      <path d="M34 92V64l20-10v10l20-10v10l20-10v38Z" fill="currentColor" fillOpacity=".06" />
      <rect x="39" y="70" width="10" height="8" rx="1" opacity=".55" />
      <rect x="59" y="70" width="10" height="8" rx="1" opacity=".55" />
      <rect x="79" y="70" width="10" height="8" rx="1" opacity=".55" />
      <rect x="106" y="22" width="12" height="70" fill="currentColor" fillOpacity=".06" />
      <rect x="104" y="16" width="16" height="6" rx="1" fill="currentColor" fillOpacity=".12" />
      <path d="M106 30h12" opacity=".5" />
      <rect data-motif="source-clamp" x="104" y="46" width="16" height="8" rx="1.5" fill="currentColor" fillOpacity=".14" />
      <g data-motif="source-tag">
        <path d="M120 50h20" />
        <path d="M144 34h64a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4h-64l-12-16Z" fill="currentColor" fillOpacity=".08" />
        <circle cx="143" cy="50" r="3" />
        <path d="M154 40h44M154 60h30" opacity=".4" />
        <rect data-motif="source-chip" x="152" y="45" width="46" height="10" rx="2" fill="currentColor" fillOpacity=".16" />
        <path d="M158 50h24" opacity=".6" />
      </g>
    </>
  );
}

/** Closed boiler body, flow pipe with an immersion thermometer and a pressure gauge. */
function BoilerScene() {
  return (
    <>
      <rect x="44" y="12" width="16" height="10" rx="1" fill="currentColor" fillOpacity=".06" />
      <rect x="24" y="22" width="56" height="70" rx="5" fill="currentColor" fillOpacity=".06" />
      <path d="M24 40h56" opacity=".5" />
      <circle cx="34" cy="31" r="3.2" />
      <rect data-motif="boiler-display" x="48" y="27" width="24" height="8" rx="1.5" fill="currentColor" fillOpacity=".08" />
      <rect x="36" y="50" width="32" height="34" rx="3" fill="currentColor" fillOpacity=".05" />
      <path
        data-motif="boiler-flame"
        d="M52 76c-4.4 0-7.6-2.9-7.6-6.9 0-2.9 1.3-5.4 2.6-8.1.7 1.9 1.6 3.2 2.9 4 .1-3.9 1.6-6.8 4.1-9 .8 3 2.3 4.9 3.9 6.6 1.4 1.8 1.7 3.4 1.7 5.4 0 4.6-3.2 8-7.6 8Z"
        fill="currentColor"
        fillOpacity=".2"
      />
      <path
        data-motif="boiler-core"
        d="M53 73.6c-2 0-3.4-1.4-3.4-3.2 0-2.2 1.6-3.6 2.6-5.6 1.4 1.4 4.2 3.2 4.2 5.6 0 1.8-1.4 3.2-3.4 3.2Z"
        fill="currentColor"
        fillOpacity=".45"
        stroke="none"
      />
      <path d="M43 79h18" opacity=".55" />

      <rect x="80" y="76" width="132" height="10" fill="currentColor" fillOpacity=".05" />
      <rect x="212" y="72" width="5" height="18" rx="1" fill="currentColor" fillOpacity=".1" />
      <path data-motif="boiler-flow" d="m140 78.5 3 2.5-3 2.5m50-5 3 2.5-3 2.5" opacity=".5" />

      <path d="M122 73v3" />
      <path d="M118 60.26V24a4 4 0 0 1 8 0v36.26a7 7 0 1 1-8 0Z" fill="currentColor" fillOpacity=".05" />
      <circle cx="122" cy="66" r="4" fill="currentColor" stroke="none" opacity=".7" />
      <path
        data-motif="boiler-mercury"
        pathLength={1}
        d="M122 64V26"
        strokeWidth="3"
        strokeDasharray="1 1.1"
        strokeDashoffset=".45"
        opacity=".7"
      />
      <path d="M129 28h5M129 36h3M129 44h5M129 52h3" opacity=".5" />

      <path d="M176 62v14" />
      <rect x="171" y="66" width="10" height="5" rx="1" fill="currentColor" fillOpacity=".12" />
      <circle cx="176" cy="44" r="18" fill="currentColor" fillOpacity=".05" />
      <path d="M163 51.5 165.6 50M163 36.5 165.6 38M176 29v3M189 36.5 186.4 38M189 51.5 186.4 50" opacity=".55" />
      <g transform="translate(176 44)">
        <path data-motif="boiler-needle" d="M2.5 2.5-8-8" strokeWidth="2" />
      </g>
      <circle cx="176" cy="44" r="2.4" fill="currentColor" stroke="none" />
    </>
  );
}

/** Measured frame → recalculation arrow → reference frame; tall bar = concentration, slim bar = oxygen. */
function O2Scene() {
  return (
    <>
      <rect x="24" y="22" width="64" height="64" rx="4" fill="currentColor" fillOpacity=".05" />
      <path d="M32 76h48" opacity=".4" />
      <rect data-motif="o2-measured" x="38" y="50" width="14" height="26" fill="currentColor" fillOpacity=".26" />
      <rect x="60" y="54" width="8" height="22" fill="currentColor" fillOpacity=".06" opacity=".7" />

      <path d="M88 54h64" opacity=".55" />
      <path data-motif="o2-tip" d="m146 49 6 5-6 5" />

      <rect x="152" y="22" width="64" height="64" rx="4" fill="currentColor" fillOpacity=".08" />
      <path d="M160 76h48" opacity=".4" />
      <rect data-motif="o2-reference" x="166" y="36" width="14" height="40" fill="currentColor" fillOpacity=".3" />
      <rect x="188" y="68" width="8" height="8" fill="currentColor" fillOpacity=".06" opacity=".7" />

      <path data-motif="o2-lit" pathLength={1} d="M88 54h64" opacity="0" />
    </>
  );
}

/** Three source levels → summing node → one total only slightly above the loudest source. */
function DbSumScene() {
  return (
    <>
      <path d="M32 86h64" opacity=".4" />
      <rect data-motif="db-a" x="38" y="50" width="12" height="36" fill="currentColor" fillOpacity=".22" />
      <rect data-motif="db-b" x="58" y="60" width="12" height="26" fill="currentColor" fillOpacity=".22" />
      <rect data-motif="db-c" x="78" y="40" width="12" height="46" fill="currentColor" fillOpacity=".22" />
      <path data-motif="db-bracket" d="M98 34h6v52h-6" opacity=".6" />

      <path d="M104 60h22" opacity=".55" />
      <circle data-motif="db-node" cx="133" cy="60" r="7" fill="currentColor" fillOpacity=".06" />
      <path d="M129 60h8M133 56v8" />
      <path d="M140 60h22" opacity=".55" />
      <path data-motif="db-tip" d="m156 55 6 5-6 5" />

      <path d="M156 86h32" opacity=".4" />
      <rect data-motif="db-sum" x="162" y="28" width="20" height="58" fill="currentColor" fillOpacity=".3" />
      <path d="M162 40h20" strokeDasharray="2 3" opacity=".5" />
      <path data-motif="db-delta" d="M188 28h10M188 40h10M193 28v12" opacity=".55" />

      <path data-motif="db-lit-1" pathLength={1} d="M104 60h22" opacity="0" />
      <path data-motif="db-lit-2" pathLength={1} d="M140 60h22" opacity="0" />
    </>
  );
}

/** Protocol page with an abbreviation header row; the loupe steps across it. */
function ProtocolScene() {
  return (
    <>
      <path d="M56 16h106l14 14v64H56Z" fill="currentColor" fillOpacity=".05" />
      <path d="M162 16v14h14" opacity=".6" />
      <path d="M68 28h50" opacity=".55" />
      <path d="M68 36h30" opacity=".3" />
      <rect data-motif="protocol-chip-1" x="68" y="46" width="28" height="12" rx="2" fill="currentColor" fillOpacity=".1" />
      <rect data-motif="protocol-chip-2" x="102" y="46" width="28" height="12" rx="2" fill="currentColor" fillOpacity=".1" />
      <rect data-motif="protocol-chip-3" x="136" y="46" width="28" height="12" rx="2" fill="currentColor" fillOpacity=".1" />
      <path d="M75 52h14M109 52h14M143 52h14" opacity=".55" />
      <path d="M70 70h20M104 70h16M138 70h20M70 82h14M104 82h20M138 82h12" opacity=".32" />
      <g data-motif="protocol-loupe">
        <circle cx="150" cy="52" r="15" fill="currentColor" fillOpacity=".08" />
        <path d="M141 47a10 10 0 0 1 6-5" opacity=".55" />
        <path d="M160.6 62.6 171 73" strokeWidth="3.2" />
      </g>
    </>
  );
}

/** Source → noise barrier → ray diffracted over the top edge → protected building. */
function BarrierScene() {
  return (
    <>
      <path d="M16 90h208" opacity=".4" />
      <rect data-motif="barrier-src" x="22" y="70" width="28" height="20" rx="2" fill="currentColor" fillOpacity=".1" />
      <circle cx="36" cy="80" r="5" opacity=".6" />
      <circle cx="36" cy="80" r="1.6" fill="currentColor" stroke="none" />
      <path data-motif="barrier-direct" d="M50 80h62" strokeDasharray="3 4" opacity=".35" />

      <rect data-motif="barrier-wall" x="112" y="32" width="8" height="58" fill="currentColor" fillOpacity=".14" />
      <path d="m112 46 8-6M112 60l8-6M112 74l8-6M112 88l8-6" opacity=".35" />

      <path d="M36 70 116 30 184 74" opacity=".5" />
      <path data-motif="barrier-tip" d="M177 73.4 184 74 180.6 67.9" />
      <circle data-motif="barrier-edge" cx="116" cy="30" r="3" fill="currentColor" stroke="none" opacity="0" />

      <path d="M184 90V70l14-11 14 11v20Z" fill="currentColor" fillOpacity=".06" />
      <rect data-motif="barrier-window" x="193" y="74" width="10" height="8" rx="1" fill="currentColor" fillOpacity=".08" />

      <path data-motif="barrier-lit-1" pathLength={1} d="M36 70 116 30" opacity="0" />
      <path data-motif="barrier-lit-2" pathLength={1} d="M116 30 184 74" opacity="0" />
    </>
  );
}

const SCENES: Record<NastrojMotifKind, ComponentType> = {
  duty: DutyScene,
  source: SourceScene,
  boiler: BoilerScene,
  o2: O2Scene,
  "db-sum": DbSumScene,
  protocol: ProtocolScene,
  barrier: BarrierScene
};

export function NastrojHubMotif({ kind }: { kind: NastrojMotifKind }) {
  const Scene = SCENES[kind];
  return (
    <svg className="nastroj-card-motif-svg" viewBox="0 0 240 110" fill="none" aria-hidden="true" focusable="false">
      <path d={GRID} stroke="currentColor" strokeWidth="1" opacity=".12" />
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <Scene />
      </g>
    </svg>
  );
}
