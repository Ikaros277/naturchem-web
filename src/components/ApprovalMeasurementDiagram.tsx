import { ServiceIcon } from "./ServiceIcon";
import styles from "./service-detail.module.css";

/** General schematic of measurement subjects, not an actual site plan or result. */
export function ApprovalMeasurementDiagram() {
  return (
    <figure className={styles.approvalScope} data-approval-diagram>
      <div className={styles.approvalDrawing}>
        <svg viewBox="0 0 720 372" aria-hidden="true" focusable="false" className={styles.approvalDrawingSvg}>
          <defs>
            <pattern id="approval-schematic-grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M22 0H0V22" fill="none" stroke="#a9d8e3" strokeOpacity=".12" />
            </pattern>
            <linearGradient id="approval-schematic-floor" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#d0e7e5" /><stop offset="1" stopColor="#80abae" />
            </linearGradient>
            <linearGradient id="approval-schematic-wall" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#3a657a" /><stop offset="1" stopColor="#183a50" />
            </linearGradient>
          </defs>
          <path fill="url(#approval-schematic-grid)" d="M0 0h720v372H0z" />
          <path d="M56 228 374 98l296 115-313 152z" fill="#071c29" opacity=".8" />
          <path d="M69 218 373 91l279 112-299 149z" fill="url(#approval-schematic-floor)" stroke="#a5cbce" strokeWidth="2" />
          <path d="m69 218 284 134 299-149v9L353 361 69 227z" fill="#426e78" stroke="#7ea9af" />
          <path d="m69 218 304-127V13L69 140z" fill="#345b70" stroke="#7198a8" strokeWidth="1.5" />
          <path d="m373 13 279 112v78L373 91z" fill="url(#approval-schematic-wall)" stroke="#7198a8" strokeWidth="1.5" />
          <g fill="none" stroke="#759caa" strokeOpacity=".7" strokeWidth="1.2">
            <path d="M69 140 373 13l279 112M69 197 373 70l279 112M155 103v79m107-123v79m212-85v78m96-39v77" />
            <path d="m120 240 302-129m-251 153 300-134m-248 158 298-139m-247 164 299-144m-248 164 298-145m-502 9 285 132m-230-156 282 131m-223-155 279 128m-224-151 279 126m-223-149 278 123" stroke="#5d8890" />
          </g>
          <path d="m89 162 56-23v43l-56 24z" fill="#102b3d" stroke="#9ebfc7" strokeWidth="1.4" />
          <path d="m95 164 44-18v27l-44 19z" fill="#6ba6b7" opacity=".8" />
          <path d="m117 156 0 27m-22-5 44-18" fill="none" stroke="#c6dce1" strokeOpacity=".65" />

          {/* Luminaire and a measuring stand. */}
          <path d="m170 132 108-46 17 7-107 47z" fill="#ffe5ae" stroke="#ffedc5" strokeWidth="1.4" />
          <path d="M175 130v-13m103-31V72" fill="none" stroke="#c5dbe2" strokeWidth="1.4" />
          <path d="m188 140 106-47 15 123-126 56z" fill="#ffd68a" opacity=".13" />
          <path d="m240 202-17 42m17-42 17 29m-17-29-4 36m4-36v-28" fill="none" stroke="#365c65" strokeWidth="2.6" strokeLinecap="round" />
          <path d="m235 176 8-4 7 3-8 4z" fill="#ffe1a3" stroke="#73532a" strokeWidth="1.5" />

          {/* Ventilation unit and duct. */}
          <path d="m435 63 19-9 102 42-19 9z" fill="#8fafbc" />
          <path d="m435 63 102 42v41l-102-42z" fill="#537b8c" stroke="#a1bfca" strokeWidth="1.3" />
          <path d="m537 105 19-9v41l-19 9z" fill="#315669" stroke="#9bbbc7" strokeWidth="1.3" />
          <path d="m449 80 72 30m-72-23 72 30m-72-23 72 30" stroke="#bacfd4" strokeWidth="2" strokeLinecap="round" />
          <path d="m551 115 19-9 37 15v20l-16 7-40-17z" fill="#779ba8" stroke="#acc5cb" strokeWidth="1.2" />
          <path d="m570 106 37 15-16 7-38-16z" fill="#aec8cd" />
          <path d="m591 128 16-7v20l-16 7z" fill="#40697a" />

          {/* Workbench, task lighting and equipment. */}
          <path d="m312 226 103-45 128 56-104 49z" fill="#9ebdc1" opacity=".5" transform="translate(0 26)" />
          <path d="m320 222 0 44m113 7v43m96-84v41m-112-43v43" fill="none" stroke="#42636d" strokeWidth="4.5" strokeLinecap="round" />
          <path d="m308 204 105-45 128 54-105 48z" fill="#e1eeec" stroke="#69979e" strokeWidth="1.5" />
          <path d="m308 204 128 57 105-48v11l-105 49-128-58z" fill="#769da6" stroke="#547c87" strokeWidth="1.3" />
          <path d="m369 190 44-20 48 20-45 21z" fill="#b9d8d1" stroke="#527b7f" />
          <path d="m369 190 47 21v19l-47-21z" fill="#769c9c" stroke="#527b7f" />
          <path d="m416 211 45-21v19l-45 21z" fill="#42656c" stroke="#527b7f" />
          <path d="m430 211 19-9m-19 13 19-9" stroke="#9ec9bd" strokeWidth="1.7" />
          <path d="m487 193 0-23-23-12m7 33 16 6 13-6" fill="none" stroke="#355863" strokeWidth="2.7" strokeLinecap="round" />
          <path d="m455 158 12-6 10 5-12 5z" fill="#d8e9e7" stroke="#527b82" />

          {/* The symbols and colours match the adjacent HTML legend. */}
          <g fill="none" strokeWidth="2.2" strokeLinecap="round">
            <path stroke="#bce5fd" d="M575 64h-25l-26 35" /><circle stroke="#bce5fd" cx="523" cy="101" r="4" fill="#234457" />
            <path stroke="#ffdc96" d="M119 110h22l49 26" /><circle stroke="#ffdc96" cx="190" cy="136" r="4" fill="#685538" />
            <path stroke="#b7ead3" d="M591 274h-39l-47-32" /><circle stroke="#b7ead3" cx="504" cy="241" r="4" fill="#35695c" />
          </g>
          <g>
            <circle cx="595" cy="64" r="21" fill="#bce5fd" stroke="#163549" strokeWidth="2" />
            <path d="M586 62h4l5-4v12l-5-4h-4zm12-2a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" fill="none" stroke="#103b55" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx="101" cy="110" r="21" fill="#ffdc96" stroke="#163549" strokeWidth="2" />
            <circle cx="101" cy="110" r="3.8" fill="none" stroke="#513923" strokeWidth="1.65" />
            <path d="M101 101v2m0 14v2m-9-9h2m14 0h2m-15-6 1.4 1.4m9.2 9.2 1.4 1.4m0-12-1.4 1.4m-9.2 9.2-1.4 1.4" fill="none" stroke="#513923" strokeWidth="1.65" strokeLinecap="round" />
            <circle cx="611" cy="274" r="21" fill="#b7ead3" stroke="#163549" strokeWidth="2" />
            <path d="M603 275c0-4 3-7 8-7s8 3 8 7m-17 0h18v4h-18zm9-7v5" fill="none" stroke="#174c3c" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      <figcaption className={styles.approvalLegend}>
        <ul aria-label="Oblasti měření pro kolaudaci">
          <li data-area="noise"><span><ServiceIcon icon="hluk" size={23} variant="plain" /></span><strong>Hluk technologie</strong></li>
          <li data-area="light"><span><ServiceIcon icon="osvetleni" size={23} variant="plain" /></span><strong>Osvětlení a mikroklima</strong></li>
          <li data-area="work"><span><ServiceIcon icon="pracovni-prostredi" size={23} variant="plain" /></span><strong>Pracovní prostředí</strong></li>
        </ul>
        <p>Ilustrační schéma. Rozsah měření určuje projekt a požadavek úřadu.</p>
      </figcaption>
    </figure>
  );
}
