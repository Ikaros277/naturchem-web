import type { MouseEvent, Ref } from "react";
import Link from "next/link";
import type { customerScreen } from "./customer-menu";
import { ServiceDrawing } from "@/components/ServiceDrawing";
import { guideFragment, navigateGuide } from "./guide-location";
import styles from "./guide.module.css";

export const art: Record<string, [string, number]> = {
  emise: ["mereni-emisi", 0],
  rocni: ["ispop", 1],
  prace: ["mereni-mikroklimatu", 0],
  teplo: ["mereni-mikroklimatu", 0],
  horko: ["mereni-mikroklimatu", 0],
  chlad: ["mereni-mikroklimatu", 0],
  hlukPrace: ["mereni-hluku", 0],
  vibrace: ["mereni-vibraci", 0],
  telo: ["mereni-vibraci", 1],
  svetloNavrh: ["vypocty-osvetleni", 0],
  svetlo: ["mereni-osvetleni", 0],
  svetloVenku: ["mereni-osvetleni", 0],
  kolaudaceSvetlo: ["mereni-osvetleni", 0],
  kolaudacePrace: ["mereni-hluku", 1],
  kolaudaceHluk: ["mereni-hluku", 0],
  kolaudaceKlima: ["mereni-mikroklimatu", 0],
  ovzdusi: ["pracovni-prostredi", 0],
  hlukProjekt: ["hlukove-studie", 0],
  subHluk: ["hlukove-studie", 0],
  rozptyl: ["rozptylove-studie", 0],
  subRozptyl: ["rozptylove-studie", 0],
  dopady: ["rozptylove-studie", 1],
  parametrZdroje: ["mereni-emisi", 1],
  terminZdroje: ["mereni-nove-haly", 1],
  limitVyduchu: ["mereni-emisi", 2],
  mereni: ["mereni-emisi", 0],
  hlaseni: ["ispop", 0],
  hluk: ["mereni-hluku", 0],
  projekt: ["rozptylove-studie", 1],
  stavba: ["mereni-nove-haly", 0],
  chemie: ["bezpecnostni-listy", 2],
  vyzva: ["povoleni-provozu", 2],
  soubeh: ["mereni-nove-haly", 0],
  pomoc: ["odborne-posudky", 1]
};

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={back ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

export type Opening = {
  screen: ReturnType<typeof customerScreen>;
  canPlan: boolean;
  planning: boolean;
  limited: boolean;
  year2027: boolean;
};

export function GuideOpening({ first, warm, heading }: {
  first: Opening; warm?: () => void; heading?: Ref<HTMLHeadingElement>;
}) {
  const { screen, canPlan, planning, limited, year2027 } = first;
  const { quick, items } = screen;
  // Keep the first choice even if the click precedes hydration. After hydration
  // preserve the same URL with the extra history state used by the back button.
  function destination(item: typeof items[number]) {
    const next = item.via ?? (item.panel ? [] : [item.next]);
    return {
      href: "#" + guideFragment(next, "", planning, item.panel),
      onClick(event: MouseEvent<HTMLAnchorElement>) {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigateGuide(next, "", planning, item.panel, item.profile);
      }
    };
  }
  const shortcut = quick && (
    <div className={styles.quick} role="group" aria-label={quick.title}>
      <strong>{quick.title}</strong>
      <div>{quick.links.map(item => (
        <a key={item.next} {...destination(item)}>{item.label}</a>
      ))}</div>
    </div>
  );
  return (
    <main className={styles.main} onFocus={warm} onPointerDown={warm}>
      <div className={styles.wrap}>
        <nav className={styles.nav} aria-label="Navigace v průvodci">
          <Link prefetch={false} href="/"><Arrow back /> Zpět na úvod</Link>
          <span>Orientační posouzení</span>
        </nav>
        {(canPlan || shortcut) && (
          <div className={styles.period}>
            {canPlan && <fieldset className={styles.year}>
              <legend>Pro které období potřebujete zjistit povinnosti?</legend>
              <div>
                {[false, true].map(nextYear => (
                  <label key={String(nextYear)}>
                    <input type="radio" name="guide-year" value={nextYear ? "2027" : "2026"}
                      checked={planning === nextYear} onChange={() => navigateGuide([], "", nextYear)} />
                    {nextYear ? "Rok 2027" : "Současný provoz (2026)"}
                  </label>
                ))}
              </div>
            </fieldset>}
            {shortcut}
          </div>
        )}
        {year2027 && (
          <p role="status" className={styles.notice}>
            {canPlan
              ? "Pravidla pro rok 2027. U ročních hlášení zůstává rozhodující ohlašovací rok."
              : "Pravidla pro rok 2027"}
          </p>
        )}
        <header>
          <p className={styles.kicker}>Průvodce povinnostmi</p>
          <h1 ref={heading} tabIndex={-1}>{screen.title}</h1>
          <p className={styles.intro}>{limited
            ? "Vyberte situaci. Ukážeme Vám, s čím Vám můžeme pomoci."
            : "Vyberte téma. Podle Vašich odpovědí upřesníme povinnosti a navrhneme další postup."}</p>
        </header>
        <div className={styles.overview}>
          <div className={styles.topics}>
            <div className={styles.group} role="group" aria-label={screen.title}>
              {items.map(item => {
                const drawing = art[item.next];
                return <a key={item.next} data-area={item.next} className={styles.option}
                  onPointerEnter={warm} {...destination(item)}>
                  {drawing && <span className={styles.art}><ServiceDrawing slug={drawing[0]} index={drawing[1]} /></span>}
                  <span className={styles.words}><strong>{item.label}</strong>{item.note && <span>{item.note}</span>}</span>
                  <span className={styles.arrow}><Arrow /></span>
                </a>;
              })}
            </div>
          </div>
        </div>
        <noscript><p>Pro otázky je potřeba povolit JavaScript. Případně <Link prefetch={false} href="/sluzby/">vyberte službu z přehledu</Link>.</p></noscript>
        <footer className={styles.footer}>
          <p>{year2027 && <small>Podklady ze dne 16. 12. 2026. Znění citovaných českých předpisů jsme porovnali k 1. 1. 2027. </small>}Výsledek je orientační. Pro Váš případ rozhodují platné předpisy a podmínky vydaných rozhodnutí.</p>
        </footer>
      </div>
    </main>
  );
}
