import type { ServiceCategory } from "@/lib/service-categories";

// Decorative spot drawings. Never used to represent a particular job or measured values.
const drawings = {
  tool: <>
    <path d="M37 67 19 75m61-54 9-12m3 20 14-9M35 42 17 36" strokeWidth="3" />
    <g transform="rotate(-24 76 52)">
      <path d="M100 43h19q10 18 27 16" strokeWidth="5" />
      <path d="M49 32h58l12 6v14l-12 5H49Z" fill="currentColor" />
      <path d="M80 33v23m7-16v9m6-9v9m6-9v9" stroke="#fff" />
      <path d="M33 53V36l10-7h18v29H42Z" fill="#fff" />
      <path d="M45 46 63 70h20v7H57L40 53Z" fill="#173f50" />
      <path d="M18 57h38v9H18z" fill="#efb455"/>
      <path d="M15 57c2-9 10-13 22-13s18 4 22 13Z" fill="#d0e6e5" />
    </g>
    <path d="M28 77 17 63m3 18L6 78m34-1-3-7" stroke="#ca7f24" strokeWidth="3" />
  </>,
  truck: <>
    <path d="M26 61 24 48l19-5 8-25h36l13 39v14H25Z" fill="#ffc15f" />
    <path d="m47 45 7-24h28l9 33H68l-6-9Z" fill="white" />
    <path d="M37 48h29l8 9h23v10H30M104 15h6v54h34v4h-40z" fill="currentColor"/>
    <path d="M119 45h23v20h-23z" fill="#fff" />
    <path d="M128 46v7h5v-7M59 33l2 9h9m11 10-4-10m-3 2 6-4" strokeWidth="3"/>
    {[41,85].map(x=><g key={x}><circle cx={x} cy="68" r="11" fill="#143749"/><circle cx={x} cy="68" r="5" fill="#fff" /></g>)}
    <path d="M11 45h10M6 54h12m-5 9h5" stroke="currentColor" />
  </>,
  plant: <>
    <path d="m40 51 3-37h10l4 37M66 54l3-32h10l3 32" fill="#fff"/>
    <path d="M42 25h12m14 7h12" stroke="#df9138" strokeWidth="6"/>
    <path d="M25 74V46h55l25-13v13l24-13v41Z" fill="currentColor"/>
    <path d="M25 48h45v26H25z" fill="white"/>
    <path d="M36 74V57h23v17" fill="#9cc5ca"/>
    <path d="M80 56h9m7 0h9m7 0h9" stroke="white" strokeWidth="6"/>
    <path data-motif="plume" d="M57 13c6-10 14 2 23-5m5 14c10-8 18 4 30-7" stroke="currentColor"/>
  </>,
  lamp: <>
    <path d="M57 37 23 73h107L95 37" fill="#ffda88" stroke="none"/>
    <path d="M76 7v15m-4-1h8m-49 57h91M45 78v-8h66v8" />
    <path d="M43 69h72v5H43z" fill="currentColor"/>
    <path d="M54 38q3-18 22-18t22 18Z" fill="currentColor"/>
    <path d="M69 38a7 7 0 0 0 14 0Z" fill="#fff"/>
    <path d="M53 51l-6 7m51-7 6 7m-28-8v10" stroke="#b97624"/>
  </>,
  plan: <>
    <path d="m19 25 36-12 40 12 35-12v52L95 77 55 65 19 77Z" fill="#fff"/>
    <path d="m56 14 38 12v50L56 64Z" fill="currentColor" opacity=".18" stroke="none"/>
    <path d="m55 13 0 52m40-40v52M21 56l32-18 25 17 51-18" opacity=".5" strokeDasharray="4 4"/>
    <path data-motif="contour" d="M37 33c11-15 33 0 44 2 15 2 32-13 39-2 12 17-28 33-49 25S24 49 37 33Z" fill="currentColor" fillOpacity=".25" stroke="currentColor"/>
    <path data-motif="core" d="M53 39c6-11 20 1 32 2s20-6 21 0-19 15-33 10-24-5-20-12Z" fill="currentColor" stroke="currentColor"/>
    <circle cx="69" cy="43" r="6" fill="#ffd276"/>
  </>,
  sound: <>
    <rect x="28" y="21" width="56" height="51" fill="#fff" />
    <path d="M84 21h14v51H84zM23 76h80" fill="currentColor"/>
    <circle cx="56" cy="46" r="20" fill="#d0e6e5"/>
    <g data-motif="rotor">
      {[0,90,180,270].map(a=><path key={a} transform={"rotate("+a+" 56 46)"} d="M56 46q-11-17 1-16c11 1 1 8-1 16" stroke="none" fill="currentColor"/>)}
    </g>
    <circle cx="56" cy="46" r="4" fill="#ffc568"/>
    <path data-motif="hum" d="M105 34q12 11 0 22m9-30q20 19 0 38m8-47q30 28 0 56" stroke="currentColor" strokeWidth="3" />
  </>,
  lab: <>
    <path d="M46 14h30M51 14v25L28 69q-3 7 6 7h55q8 0 5-7L71 39V14" fill="#fff"/>
    <path d="M43 54q8-6 18-1t18-1l14 18q3 6-5 6H34q-8 0-5-6Z" fill="currentColor"/>
    <path d="M94 23h21m-17 0v44a7 7 0 0 0 14 0V23Z" fill="white"/>
    <path d="M98 45h14v22a7 7 0 0 1-14 0Z" fill="#ffc568"/>
    <circle data-motif="bubble" cx="105" cy="63" r="3" fill="white" opacity="0" stroke="none"/>
    <path d="M52 24h7m-7 7h4m-4 7h7"/>
    <circle data-motif="bubble" cx="52" cy="64" r="3.5" stroke="none" fill="#fff"/>
    <circle data-motif="bubble" cx="65" cy="59" r="2" fill="#fff" stroke="none"/>
    <circle data-motif="bubble" cx="85" cy="34" r="4" fill="#ffc568"/>
  </>,
  climate: <>
    <path d="M38 52V18a9 9 0 1 1 18 0v34a15 15 0 1 1-18 0Z" fill="white"/>
    <path data-motif="temperature" d="M47 36v27" stroke="#d57b2e" strokeWidth="6"/>
    <circle cx="47" cy="64" r="8" fill="#df8737" stroke="none"/>
    <path d="M57 25h8m-8 9h5m-5 9h8" />
    <path data-motif="breeze" d="M77 36h24a10 10 0 1 0-10-10m-16 20h42a8 8 0 1 0-8-8M77 55h17a10 10 0 1 1-10 10" stroke="currentColor" strokeWidth="3"/>
  </>,
  report: <>
    <path d="M37 18h53v59H37z" fill="currentColor"/>
    <path d="M47 10h39l15 15v46H47z" fill="#fff"/>
    <path d="M86 10v15h15M57 24h17m-17 8h26m-26 8h32m-32 19h8m6 0h8"/>
    <circle cx="102" cy="58" r="17" fill="#ffc568"/><path d="m94 57 6 6 10-11" strokeWidth="3"/>
  </>,
  hall: <>
    <path d="M19 74V40l39-22 40 22v34Z" fill="#fff"/>
    <path d="m58 18 42-7 36 20v35l-38 8V40Z" fill="currentColor"/>
    <path d="M58 18 100 11 136 31 98 40Z" fill="#a2c6cd"/>
    <path d="M39 74V46h39v28Z" fill="#173d4d"/>
    <g data-motif="gate">
      <path d="M39 74V46h39v28Z" fill="currentColor"/>
      <path d="M46 54h25m-25 8h25m-25 7h25" stroke="#fff"/>
    </g>
    <path d="m105 49 24-5" stroke="#ffd484" strokeWidth="7"/>
  </>,
  calendar: <>
    <rect x="37" y="17" width="72" height="57" fill="#fff"/>
    <path d="M37 17h72v16H37z" fill="currentColor"/>
    <path d="M52 11v12m42-12v12" strokeWidth="5"/>
    <path d="M48 44h45M48 55h34M48 65h34" strokeDasharray="5 6" strokeWidth="4"/>
    <circle cx="105" cy="60" r="18" fill="#ffd577"/><path d="M105 48v12l9 5"/>
  </>,
  file: <>
    <path d="M25 25h34l8 9h52v39H25Z" fill="#eab262" />
    <path d="M42 13h63v52H42Z" fill="#fff"/><path d="M52 22h28m-28 9h43m-43 8h29" />
    <path d="M25 73 38 43h93l-12 30Z" fill="currentColor"/><path d="M46 54h24" stroke="white" strokeWidth="5"/>
  </>,
  inspect: <>
    <path d="M31 13h52v60H31Z" fill="#fff"/><path d="M41 25h20m-20 9h28m-28 9h28m-28 9h28m-28 9h24"/>
    <path d="m99 54 21 17" strokeWidth="10"/><path d="m99 54 21 17" stroke="#ffd277" strokeWidth="5"/>
    <circle cx="85" cy="41" r="22" fill="currentColor"/><circle cx="85" cy="41" r="17" fill="#fff"/>
    <path d="M74 42h5l4-9 5 17 4-9h5" stroke="currentColor"/>
  </>,
};

type Motif = keyof typeof drawings;
const themes: Record<string, readonly Motif[]> = {
  "mereni-vibraci": ["tool", "truck", "report"],
  "vypocty-osvetleni": ["lamp", "hall", "plan"],
  "pro-stavebni-firmy": ["plan", "lamp", "hall"],
  "mereni-osvetleni": ["lamp", "hall", "report"],
  "mereni-mikroklimatu": ["climate", "report"],
  "pracovni-prostredi": ["lab", "report"],
  "mereni-emisi": ["plant", "inspect", "report"],
  "mereni-hluku": ["sound", "hall", "report"],
  "hlukove-studie": ["sound", "plan", "report"],
  "rozptylove-studie": ["plant", "plan", "report"],
  "mereni-nove-haly": ["hall", "calendar"],
  "akusticke-posudky": ["sound", "inspect", "report"],
  "bezpecnostni-listy": ["report", "inspect", "lab"],
  "ispop": ["inspect", "file", "report"],
  "povoleni-provozu": ["plant", "file", "report"],
  "mereni-pracovniho-prostredi-kategorizace-praci": ["hall", "report"],
};

export function ServiceDrawing({ slug, category, index }: { slug: string; category?: ServiceCategory | null; index: number }) {
  const name = slug.replace(/^sluzby\//, "");
  const first: Motif = /hluku/.test(name) ? "sound" : /emisi/.test(name) ? "plant"
    : /chemick|isokyan|prasnosti|kovu/.test(name) ? "lab" : /zatez/.test(name) ? "climate"
    : category === "docs" ? "file" : "hall";
  const motif = themes[name]?.[index] ?? ([first, category === "studies" ? "plan" : "inspect", "report"] as const)[index];
  return <svg viewBox="0 0 152 90" width="152" height="90" aria-hidden="true" focusable="false" fill="none" stroke="#173d4d" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    <circle cx="76" cy="45" r="44" stroke="none" fill="currentColor" opacity=".095" />
    <path d="M17 79h112m5 0h8M34 84h62" stroke="currentColor" opacity=".36" strokeWidth="1.5" />
    {drawings[motif]}
  </svg>;
}
