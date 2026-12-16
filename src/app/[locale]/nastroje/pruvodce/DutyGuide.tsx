"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { ServiceDrawing } from "@/components/ServiceDrawing";
import { ServiceIcon } from "@/components/ServiceIcon";
import { resolveGuide } from "./period";
import { choiceGroups } from "./choices";
import { airGuidePath } from "./questions";
import { checklists, helpFor, results, readGuidePath, relatedQuestion } from "./journey";
import { enquiryLink, getService, sourceHref, sources, type Guidance } from "./results";
import styles from "./guide.module.css";

const art: Record<string, [string, number]> = {
  emise: ["mereni-emisi", 0],
  rocni: ["ispop", 1],
  prace: ["mereni-mikroklimatu", 0],
  teplo: ["mereni-mikroklimatu", 0],
  horko: ["mereni-mikroklimatu", 0],
  chlad: ["mereni-mikroklimatu", 0],
  hlukPrace: ["mereni-hluku", 0],
  vibrace: ["mereni-vibraci", 0],
  telo: ["mereni-vibraci", 1],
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

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={back ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

const requests = {
  kolaudace: "Poptat měření ke kolaudaci", hala: "Poptat měření v hale", prace: "Poptat měření pracoviště",
  teplo: "Probrat podmínky na pracovišti", iso: "Poptat měření diisokyanátů", hluk: "Probrat měření hluku",
  emise: "Poptat měření emisí", vibrace: "Poptat měření vibrací", svetlo: "Poptat měření osvětlení",
  klima: "Poptat měření mikroklimatu", rozptyl: "Poptat rozptylovou studii", studie: "Poptat hlukovou studii",
  akustika: "Probrat akustiku budovy", model: "Poptat porovnání variant", dopady: "Poptat obě studie",
  posudek: "Probrat zadání posudku", rad: "Poptat provozní řád", povoleni: "Probrat povolení zdroje",
  ippc: "Probrat integrované povolení", eia: "Probrat záměr", zjisteni: "Probrat zjišťovací řízení",
  priloha: "Poptat odborné přílohy", ispop: "Poptat hlášení do ISPOP", ghg: "Probrat výpočet emisí",
  chemie: "Probrat práci s chemikáliemi", skoleni: "Poptat školení", list: "Poptat bezpečnostní list"
} satisfies Record<NonNullable<Guidance["service"]>, string>;

function Summary({ result, preview2027 }: { result: Guidance; preview2027: boolean }) {
  const service = result.service && getService(result.service);
  const showContact = Boolean(service || result.enquiry);
  return (
    <div className={styles.summary}>
      <article className={styles.nextStep}>
        <section className={styles.advice}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" /><path d="m8 16 2-6 6-2-2 6z" />
          </svg>
          <div>
            <h2>Jak postupovat</h2>
            <p>{result.action}</p>
            {result.context?.map(([label, text]) => (
              <p className={styles.context} key={label}><strong>{label}</strong> {text}</p>
            ))}
            {result.airGuide && <Link prefetch={false} className={styles.deep} href={airGuidePath}>Prověřit povinnosti podle zdroje <Arrow /></Link>}
          </div>
        </section>
        {result.duties && (
          <section className={styles.duties}>
            <h2>{result.dutiesTitle ?? "Vaše povinnosti"}</h2>
            <dl>{result.duties.map(([label, text]) => (
              <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
            ))}</dl>
          </section>
        )}
      </article>
      <aside className={showContact ? styles.offer : styles.tip}>
        <h2>{showContact ? "Co pro Vás zajistíme" : "Naše doporučení"}</h2>
        <p>{result.offer}</p>
        {showContact && <Link prefetch={false} className={styles.cta} href={enquiryLink(result)}>
          {result.contactLabel ?? (result.service ? requests[result.service] : "Popsat situaci technikovi")} <Arrow />
        </Link>}
        {service && <Link prefetch={false} className={styles.detail} href={service.href + "/"}>{service.title}</Link>}
      </aside>
      <div className={styles.documents}>
        <section className={styles.advice}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M8 5H4v16h16V5h-4M8 3h8v4H8zM8 12h8M8 16h6" />
          </svg>
          <div><h2>Co si připravit</h2><p>{result.docs}</p></div>
        </section>
        {result.sources.length > 0 && (
          <details className={styles.sources}>
            <summary>Předpisy a další zdroje</summary>
            {result.sources.map(key => <a key={key} href={sourceHref(key, preview2027)} target="_blank" rel="noreferrer">{sources[key].label}</a>)}
          </details>
        )}
      </div>
    </div>
  );
}

const pragueDate = new Intl.DateTimeFormat("en", {
  timeZone: "Europe/Prague", calendar: "gregory", numberingSystem: "latn",
  year: "numeric", month: "2-digit", day: "2-digit"
});

function dateInPrague() {
  const parts = pragueDate.formatToParts(new Date());
  return ["year", "month", "day"].map(type => parts.find(part => part.type === type)?.value).join("-");
}

// Also follow history restored by Next navigation and the browser back/forward cache.
function subscribe(refresh: () => void) {
  const recheck = window.setInterval(refresh, 30000);
  window.addEventListener("beforeprint", refresh);
  window.addEventListener("guide:step", refresh);
  window.addEventListener("hashchange", refresh);
  window.addEventListener("popstate", refresh);
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(recheck);
    window.removeEventListener("beforeprint", refresh);
    window.removeEventListener("guide:step", refresh);
    window.removeEventListener("hashchange", refresh);
    window.removeEventListener("popstate", refresh);
    window.removeEventListener("pageshow", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

function getLocation() {
  return dateInPrague() + window.location.hash;
}

export function DutyGuide() {
  const snapshot = useSyncExternalStore(subscribe, getLocation, () => "");
  const hash = snapshot.slice(10);
  const { path, origin, invalid, planning, limited, year2027, graph: questions, airAvailable, canPlan, annual, annualResult, preparationOnly, question, result } =
    resolveGuide(hash, snapshot.slice(0, 10));
  const title = useRef<HTMLHeadingElement>(null);
  const previous = useRef("");

  useEffect(() => {
    if (previous.current === hash) return;
    previous.current = hash;
    title.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash]);

  function go(next: string[], from = origin, plan = planning) {
    // Native fragment changes create history entries without Next's route state.
    // Use the App Router's patched History API, including when resetting to step one.
    const url = new URL(window.location.href);
    const route = plan ? ["2027", ...next] : next;
    url.hash = route.join("/") + (from && next.length && next[0] !== "soubeh" ? "~" + from : "");
    window.history.pushState(null, "", url);
    window.dispatchEvent(new Event("guide:step"));
  }

  const current = path.at(-1) ?? "start";
  const showTrail = !limited || !preparationOnly;
  const checklist = result && checklists[current];
  const related = result && !preparationOnly && relatedQuestion(current);
  const showRelated = related && !path.includes(related[1].split("/").at(-1)!);
  const area = path.find(id => Object.hasOwn(art, id) && id !== "pomoc") ?? path[0];
  const drawing = art[path.slice().reverse().find(id => Object.hasOwn(art, id)) ?? "pomoc"];
  const start = current === "start";
  const groups = choiceGroups(current, question?.options.filter(item => !start || item.next !== "rocni") ?? []);
  const compact = !start;
  const choice = (i: number) => questions[path[i - 1] ?? "start"].options.find(item => item.next === path[i]);
  const trail = !start && (
    <div className={styles.trail} aria-label="Změnit odpověď">
      {path.map((id, i) => <button key={id} type="button" onClick={() => go(path.slice(0, i))}
        aria-label={"Změnit odpověď: " + choice(i)?.label}>
        {choice(i)?.label}
      </button>)}
    </div>
  );

  return (
    <main className={styles.main} data-area={area}>
      <div className={styles.wrap}>
        <nav className={styles.nav} aria-label="Navigace v průvodci">
          {start ? <Link prefetch={false} href="/"><Arrow back /> Zpět na úvod</Link> : <button type="button" onClick={() => go(!annual && path.includes("rocni") ? path.slice(0, path.indexOf("rocni")) : path.slice(0, -1))}><Arrow back /> Zpět</button>}
          {origin && <button type="button" className={styles.return} onClick={() => go(["soubeh", origin])}>
            Zpět k přehledu: {results[origin].title}
          </button>}
          {!start && <button type="button" onClick={() => go([])}>Začít znovu</button>}
          {compact && showTrail && !invalid && (
            <details className={styles.editChoices} key={hash}>
              <summary>Upravit odpovědi ({path.length})</summary>
              {trail}
            </details>
          )}
          <span>Orientační posouzení</span>
        </nav>

        {start && !invalid && (
          <div className={styles.period}>
            {canPlan && <button type="button" onClick={() => go([], undefined, !planning)}>
              {planning ? "Zpět k současnému provozu" : "Plánuji rok 2027"} <Arrow />
            </button>}
            {annual && <button type="button" onClick={() => go(["rocni"])}>
              ISPOP za rok 2026 <Arrow />
            </button>}
          </div>
        )}
        {year2027 && !invalid && !path.includes("rocni") && (
          <p role="status" className={styles.notice}>
            {canPlan ? "Plánování roku 2027" : "Rok 2027"} – stav k 15. 12. 2026.
            {path.some(key => ["emise", "zdrojRok", "vyzvaOvzdusi", "povoleni", "mereni"].includes(key)) &&
              " Emisní limity a intervaly měření pro konkrétní zdroj posoudíme individuálně."}
          </p>
        )}
        {invalid ? (
          <section>
            <h1 ref={title} tabIndex={-1}>Tento odkaz na průvodce není platný</h1>
            <p className={styles.intro}>{start ? "Vyberte prosím téma a projděte otázky od začátku." : "Před zobrazením výsledku prosím zkontrolujte poslední otázku."}</p>
            <button type="button" className={styles.option} onClick={() => go(questions[current] ? path : path.slice(0, -1))}>
              {start ? "Vybrat téma" : "Vrátit se k otázce"} <Arrow />
            </button>
          </section>
        ) : (
          <>
            {result ? (
              <header className={styles.verdict}>
                <div>
                  <p className={styles.kicker}>{result.title}</p>
                  <h1 ref={title} tabIndex={-1}>{result.answer}</h1>
                  <p className={styles.rule}>{result.rule}</p>
                </div>
                <span className={styles.figure}>
                  <ServiceDrawing slug={drawing[0]} index={drawing[1]} />
                </span>
              </header>
            ) : (
              <header>
                <p className={styles.kicker}>{start ? "Průvodce povinnostmi" : choice(0)?.label + " / Otázka " + (path.length + 1)}</p>
                <h1 ref={title} tabIndex={-1}>{question?.title}</h1>
                {start && <p className={styles.intro}>{limited
                  ? "Vyberte situaci. Ukážeme Vám, jaké údaje si připravit a s čím Vám pomůžeme."
                  : "Vyberte téma. Podle Vašich odpovědí upřesníme povinnosti a navrhneme další postup."}</p>}
                {question?.help && <p className={styles.intro}>{question.help}</p>}
              </header>
            )}
            {result ? (
              <>
                {showTrail && <p className={styles.printPath}>Vaše odpovědi: {path.map((_, i) => choice(i)?.label).join(" / ")}</p>}
                {annualResult && !preparationOnly && <p className={styles.printPath}>Roční podání za rok 2026.</p>}
                {checklist && (
                  <section className={styles.plan}>
                    <h2>Kterou oblast chcete prověřit?</h2>
                    <div>
                      {checklist.map(([label, target]) => (
                        <button key={target} type="button" className={styles.option} onClick={() => go(readGuidePath(target), current)}>
                          <span>{label}</span><span className={styles.arrow}><Arrow /></span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}
                <Summary key={hash} result={result} preview2027={canPlan && year2027 && !annualResult} />
                {origin && <div className={styles.related}>
                  <button type="button" onClick={() => go(["soubeh", origin])}><Arrow back /> Prověřit další oblast</button>
                </div>}
              </>
            ) : (
              <div className={start ? styles.overview : styles.questionLayout}>
                <div className={start ? styles.topics : styles.choices}>
                  {groups.map(({ title, items }) => (
                    <div className={styles.group} key={title} role="group" aria-label={title || question?.title}>
                      {title && <h2>{title}</h2>}
                      {items.map(({ label, note, icon, next }) => {
                        if (next === "zdroj" && !airAvailable) return (
                          <Link key={next} prefetch={false} href="/sluzby/povoleni-provozu/" className={styles.option}>
                            <span className={styles.words}><strong>Zařazení zdroje a povolení</strong>
                              <span>Podklady ke konzultaci bez výpočtu limitů</span>
                            </span><span className={styles.arrow}><Arrow /></span>
                          </Link>
                        );
                        const drawing = start && !icon && art[next];
                        const contents = (
                          <>
                            {drawing && <span className={styles.art}><ServiceDrawing slug={drawing[0]} index={drawing[1]} /></span>}
                            {icon && <span className={styles.icon}><ServiceIcon icon={icon} variant="plain" size={27} /></span>}
                            <span className={styles.words}><strong>{label}</strong>{note && <span>{note}</span>}</span>
                            <span className={styles.arrow}><Arrow /></span>
                          </>
                        );
                        return next === "zdroj" ? (
                          <Link prefetch={false} key={next} href={airGuidePath} className={styles.option}>{contents}</Link>
                        ) : (
                          <button type="button" key={next} data-area={next} onClick={() => go([...path, next])}
                            className={start && icon ? styles.help : styles.option}>{contents}</button>
                        );
                      })}
                    </div>
                  ))}
                </div>
                {!start && (
                  <aside className={styles.rescue}>
                    <span className={styles.art}><ServiceDrawing slug={drawing[0]} index={drawing[1]} /></span>
                    <h2>Jak vybrat odpověď</h2>
                    <p>{helpFor(path)}</p>
                    <Link prefetch={false} href={enquiryLink(path[0] === "pomoc" ? results.konzultace : { ...results.konzultace, enquiry: choice(0)?.label })}>
                      Upřesnit zadání s námi <Arrow />
                    </Link>
                    <Link prefetch={false} href="/sluzby/">Přehled všech služeb</Link>
                  </aside>
                )}
              </div>
            )}
            <noscript><p>Pro otázky je potřeba povolit JavaScript. Případně <Link prefetch={false} href="/sluzby/">vyberte službu z přehledu</Link>.</p></noscript>
          </>
        )}
        {showRelated && related && <div className={styles.related}>
          <button type="button" onClick={() => go(readGuidePath(related[1]))}>{related[0]} <Arrow /></button>
        </div>}
        <footer className={styles.footer}>
          <p>Výsledek je orientační. Pro Váš případ rozhodují platné předpisy a podmínky vydaných rozhodnutí.</p>
          {result && <button type="button" onClick={() => window.print()}>Vytisknout výsledek</button>}
        </footer>
      </div>
    </main>
  );
}
