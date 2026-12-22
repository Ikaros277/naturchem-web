"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { leaveGuide, type GuideDraft } from "@/lib/guide-handoff";
import { sendGtagEvent } from "@/lib/gtag";
import { prepareDraft, sectionsFor, type Detail } from "./brief";
import { ServiceDrawing } from "@/components/ServiceDrawing";
import { GuidePdf } from "@/components/GuidePdf";
import { ServiceIcon } from "@/components/ServiceIcon";
import { resolveGuide } from "./period";
import { customerGuidance, resultDocument, resultLabels } from "./customer-guidance";
import { customerScreen } from "./customer-menu";
import { choiceMenu } from "./choices";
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
  svetloNavrh: "Poptat výpočet osvětlení",
  emise: "Poptat měření emisí", vibrace: "Poptat měření vibrací", svetlo: "Poptat měření osvětlení",
  klima: "Poptat měření mikroklimatu", rozptyl: "Poptat rozptylovou studii", studie: "Poptat hlukovou studii",
  akustika: "Probrat akustiku budovy", model: "Poptat porovnání variant", dopady: "Poptat obě studie",
  posudek: "Probrat zadání posudku", rad: "Poptat provozní řád", povoleni: "Probrat povolení zdroje",
  ippc: "Probrat integrované povolení", eia: "Probrat záměr", zjisteni: "Probrat zjišťovací řízení",
  priloha: "Poptat odborné přílohy", ispop: "Poptat hlášení do ISPOP", ghg: "Probrat výpočet emisí",
  chemie: "Probrat práci s chemikáliemi", skoleni: "Poptat školení", list: "Poptat bezpečnostní list"
} satisfies Record<NonNullable<Guidance["service"]>, string>;

function Request({ result, draft, label, primary = false }: { result: Guidance; draft: GuideDraft; label: string; primary?: boolean }) {
  return <Link prefetch={false} href={enquiryLink(result, draft.services[0])} className={primary ? styles.cta : undefined}
    onClick={event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      leaveGuide(draft);
    }}>
    {label} <Arrow />
  </Link>;
}

const OperatingCheck = dynamic(() => import("./OperatingCheck"), {
  loading: () => <p role="status">Načítáme podmínky pro rok 2027…</p>
});

function Summary({ result, period, preview2027, path, labels, year2027, origin, refine, children }: {
  period: string;
  children: React.ReactNode;
  result: Guidance; preview2027: boolean; path: string[]; labels: string[];
  year2027: boolean; origin?: string; refine: boolean;
}) {
  const service = result.service && getService(result.service);
  const showContact = Boolean(service || result.enquiry);
  const headings = resultLabels("cs", showContact);
  const [checking, setChecking] = useState(false);
  const canCheck = year2027 && path.includes("zdrojRok") && ["limitVyduchu", "terminZdroje", "provozniPodminky"].includes(path.at(-1) ?? "");
  const entryButton = useRef<HTMLButtonElement>(null);
  const sections = refine ? sectionsFor(path, result) : [];
  // A result renders only on the client after resolving the fragment. Keep
  // optional choices on this history entry rather than in a shared URL.
  const options = sections.flatMap(group => group.options);
  const [selected, select] = useState<Detail[]>(() => {
    const saved = window.history.state?.guidePicks;
    return Array.isArray(saved) ? options.filter(option => saved.includes(option.label)) : [];
  });
  const [step, setStep] = useState(() => {
    const index = window.history.state?.guideStep;
    return Number.isInteger(index) && sections[index] ? Number(index) : 0;
  });
  function remember(next: Detail[], index: number) {
    select(next);
    setStep(index);
    window.history.replaceState({
      ...window.history.state, guidePicks: next.map(x => x.label), guideStep: index
    }, "");
  }
  const section = sections[step];
  const offerHeading = useRef<HTMLHeadingElement>(null);
  const extras = useRef<HTMLDetailsElement>(null);
  const pickerHeading = useRef<HTMLHeadingElement>(null);
  function showStep(index: number) {
    remember(selected, index);
    pickerHeading.current?.focus({ preventScroll: true });
    pickerHeading.current?.scrollIntoView({ block: "start" });
  }
  function showAdvice() {
    offerHeading.current?.focus({ preventScroll: true });
    offerHeading.current?.scrollIntoView({ block: "start" });
  }
  const draft = prepareDraft(result, labels, selected, year2027, origin, path.at(-1));
  // The detailed check can invalidate the original assumption about a permit.
  // Replace the entire preliminary advice, including its heading and print trail.
  if (canCheck && checking) return <>
    <h1 className={styles.kicker}>Posouzení zdroje pro rok 2027</h1>
    <OperatingCheck intervalFirst={path.at(-1) === "terminZdroje"}
    close={() => {
      setChecking(false);
      requestAnimationFrame(() => entryButton.current?.focus());
    }}
    contact={(lines, missing, help) => {
      const target = missing ? results.bezPovoleni : result;
      const inquiry = prepareDraft(target, lines, missing ? [] : selected, true, origin, missing ? "bezPovoleni" : path.at(-1));
      return <div className={styles.summary}><aside className={styles.offer} style={{ gridColumn: "1 / -1" }}>
        <h2>{missing ? "Pomůžeme Vám se zařazením zdroje" : "Prověříme Váš konkrétní provoz"}</h2>
        <p>{help}</p>
        <Request result={target} draft={inquiry} primary label={missing ? "Probrat povolení" : "Ověřit podmínky s technikem"} />
        <details className={styles.preview}><summary>Náhled poptávky</summary><p>{inquiry.message}</p>
          <small>Ve formuláři můžete text upravit. Nic se neodešle automaticky.</small></details>
      </aside></div>;
    }} />
  </>;
  return (
    <>
    {children}
    {canCheck && <section className={styles.checkEntry}>
      <div><h2>Máte kód z povolení?</h2>
        <p>Pro samostatný zdroj v běžném provozu ověříme výchozí hodnoty. U individuálního režimu Vám ukážeme, které údaje rozhodují.</p></div>
      <button ref={entryButton} type="button" onClick={() => setChecking(true)}>Zjistit limit a četnost pro rok 2027 <Arrow /></button>
    </section>}
    <div className={styles.summary}>
      <article className={styles.nextStep}>
        <section className={styles.requirement}>
          <h2>{headings.rule}</h2>
          <p>{result.rule}</p>
        </section>
        {result.duties && (
          <section className={styles.duties}>
            <h2>{result.dutiesTitle ?? headings.duties}</h2>
            <dl>{result.duties.map(([label, text]) => (
              <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
            ))}</dl>
          </section>
        )}
        <div className={styles.practical}>
            {["vysvetleniPrace", "vysvetleniHluk", "mereni-vysledky", "protokolPrace"].includes(path.at(-1) ?? "") &&
              <Link prefetch={false} className={styles.deep} href="/nastroje/jak-cist-merici-protokol/">Jak číst měřicí protokol <Arrow /></Link>}
            {result.context?.map(([label, text]) => (
              <p className={styles.context} key={label}><strong>{label}</strong> {text}</p>
            ))}
            {result.airGuide && <Link prefetch={false} className={styles.deep} href={airGuidePath}>Prověřit povinnosti podle zdroje <Arrow /></Link>}
        </div>
      </article>
      <aside className={showContact ? styles.offer : styles.tip}>
        <h2 ref={offerHeading} tabIndex={-1}>{headings.offer}</h2>
        <p>{result.offer}</p>
        {showContact && <>
          <Request result={result} draft={draft} primary label={draft.services.length > 1 ? "Poptat společný rozsah" :
            result.contactLabel ?? (result.service ? requests[result.service] : "Popsat situaci technikovi")} />
          {section && <button className={styles.customize} type="button" onClick={() => {
            if (extras.current) extras.current.open = true;
            showStep(step);
          }}>Upřesnit poptávku{selected.length ? " (" + selected.length + ")" : ""}</button>}
          <details className={styles.preview}>
            <summary>Náhled poptávky</summary>
            <p>{draft.message}</p><small>Ve formuláři můžete text upravit. Nic se neodešle automaticky.</small>
          </details>
        </>}
        {service && <Link prefetch={false} className={styles.detail} href={service.href + "/"}>{service.title}</Link>}
      </aside>
      <div className={styles.documents}>
        <section className={styles.advice}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M8 5H4v16h16V5h-4M8 3h8v4H8zM8 12h8M8 16h6" />
          </svg>
          <div><h2>{headings.docs}</h2><p>{result.docs}</p></div>
        </section>
        {result.sources.length > 0 && (
          <details className={styles.sources}>
            <summary>Předpisy a další zdroje</summary>
            {result.sources.map(key => <a key={key} href={sourceHref(key, preview2027)} target="_blank" rel="noreferrer">{sources[key].label}</a>)}
          </details>
        )}
      </div>
    </div>
    {section && <details ref={extras} className={styles.extras}>
      <summary>Upřesnit poptávku <span>{selected.length ? "Vybráno: " + selected.length : "Nepovinné"}</span></summary>
      <section className={styles.brief}>
      <div className={styles.picker}>
        <p className={styles.kicker}>Upřesnit zadání{sections.length > 1 && " (" + (step + 1) + " z " + sections.length + ")"}</p>
        <h2 ref={pickerHeading} tabIndex={-1} aria-live="polite">{section.title}</h2>
        <p>Můžete označit více možností. <button className={styles.skip} onClick={showAdvice} type="button">Přejít k poptávce</button></p>
        <div className={styles.picks} role="group" aria-label={section.title}>
          {section.options.map(option => <button key={option.label} type="button" aria-pressed={selected.includes(option)}
            onClick={() => remember(selected.includes(option) ? selected.filter(x => x !== option) : [...selected, option], step)}>
            <span aria-hidden="true">{selected.includes(option) ? "✓" : "+"}</span>{option.label}
          </button>)}
        </div>
        <div className={styles.pager}>
          {step > 0 && <button type="button" onClick={() => showStep(step - 1)}>Předchozí oblast</button>}
          {step < sections.length - 1 ? <button type="button" onClick={() => showStep(step + 1)}>Další oblast <Arrow /></button> :
            <button type="button" onClick={showAdvice}>Zpět k poptávce <Arrow /></button>}
        </div>
      </div>
      <div className={styles.briefResult} aria-live="polite">
        <h2>{selected.length ? "Váš návrh zadání" : "Co pro Vás prověříme"}</h2>
        {!selected.length ? <p>Po výběru zde uvidíte konkrétní doporučení. Zvolené body Vám přeneseme do jedné poptávky.</p> :
          <><p>Podle těchto údajů s Vámi ověříme potřebný rozsah služeb.</p>
          {selected.map(detail => <div key={detail.label}>
            <strong>{detail.topic}</strong><p>{detail.advice}</p>
            <button type="button" aria-label={"Odebrat: " + detail.label}
              onClick={() => remember(selected.filter(x => x !== detail), step)}>Odebrat</button>
          </div>)}</>}
      </div>
      </section>
    </details>}
    <GuidePdf report={resultDocument("cs", result, period,
      [...(origin ? [origin] : []), ...labels, ...selected.map(item => item.label)],
      preview2027, selected.map(item => [item.topic, item.advice]))} />
    </>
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
  const fragment = snapshot.slice(10);
  const [hash, section] = fragment.split("!");
  const date = snapshot.slice(0, 10);
  const state = resolveGuide(hash, date);
  const { path, origin, invalid, planning, limited, year2027, graph: questions, airAvailable, canPlan, annual, annualResult, preparationOnly } = state;
  const result = state.result && !preparationOnly ? customerGuidance("cs", path, state.result) : state.result;
  const title = useRef<HTMLHeadingElement>(null);
  const previous = useRef("");

  useEffect(() => {
    if (previous.current === fragment) return;
    const changedPeriod = ["", "#", "#2027"].includes(previous.current) && ["", "#", "#2027"].includes(fragment);
    previous.current = fragment;
    if (changedPeriod) return;
    title.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [fragment]);

  const profile = snapshot && typeof window.history.state?.guideProfile === "string" ? window.history.state.guideProfile : "";
  function go(next: string[], from = origin, plan = planning, branch = "", profileName = "") {
    // Native fragment changes create history entries without Next's route state.
    // Use the App Router's patched History API, including when resetting to step one.
    const url = new URL(window.location.href);
    const route = plan ? ["2027", ...next] : next;
    url.hash = route.join("/") + (from && next.length && next[0] !== "soubeh" ? "~" + from : "");
    if (branch) url.hash += "!" + branch;
    window.history.pushState({ guideParent: true, guideProfile: profileName }, "", url);
    window.dispatchEvent(new Event("guide:step"));
  }

  const completed = useRef(false);
  useEffect(() => {
    if (!fragment && snapshot) completed.current = false;
    if (!result || invalid || preparationOnly || completed.current) return;
    completed.current = true;
    if (window.history.state?.guideDone) return;
    window.history.replaceState({ ...window.history.state, guideDone: true }, "");
    sendGtagEvent("guide_complete", { page_location: window.location.origin + window.location.pathname });
  }, [fragment, snapshot, result, invalid, preparationOnly]);

  const current = path.at(-1) ?? "start";
  const showTrail = !limited || !preparationOnly;
  const checklist = result && checklists[current];
  const related = result && !preparationOnly && relatedQuestion(current);
  const showRelated = related && !path.includes(related[1].split("/").at(-1)!)
    && !(path.includes("eia") && related[1] === "projekt/eia/zamer");
  const area = path.find(id => Object.hasOwn(art, id) && id !== "pomoc") ?? path[0];
  const drawing = art[path.slice().reverse().find(id => Object.hasOwn(art, id)) ?? "pomoc"];
  const screen = customerScreen(state, section);
  const { items, extra, quick, returnLabel } = screen;
  const selectionHelp = returnLabel
    ? "Ověřte v rozhodnutí, zda se vztahuje právě na toto pracoviště. Započítejte i případné prodloužení."
    : screen.tip || helpFor(path);
  const start = current === "start" && !section;
  function choose(item: typeof items[number]) {
    const next = item.parent ? path.slice(0, -1) :
      item.via ? [...path, ...item.via] : item.panel ? path : [...path, item.next];
    go(next, origin, planning, item.panel, item.profile ?? profile);
  }

  function editAnswer(index: number) {
    const parent = path.slice(0, index);
    const parentState = resolveGuide([...(planning ? ["2027"] : []), ...parent].join("/"), date);
    const parentMenu = customerScreen(parentState);
    const direct = [...parentMenu.items, ...(parentMenu.quick?.links ?? [])]
      .some(o => !o.panel && !o.parent && o.next === path[index]);
    const branch = direct ? undefined : choiceMenu(parent.at(-1) ?? "start", parentState.question?.options ?? [])
      .find(item => item.followUp?.items.some(child => child.next === path[index]));
    go(parent, origin, planning, branch?.next, parent.includes("kolaudace") || (parent[0] === "prace" && parent.length > 1) ? profile : "");
  }

  function back() {
    if (window.history.state?.guideParent && window.history.length > 1) return window.history.back();
    if (section) return go(path);
    if (!annual && path.includes("rocni")) return go(path.slice(0, path.indexOf("rocni")));
    editAnswer(path.length - 1);
  }
  const choice = (i: number) => questions[path[i - 1] ?? "start"].options.find(item => item.next === path[i]);
  const answers = path.map((id, i) => ({ id, i, label: choice(i)?.label }))
    .filter(({id, i}) => !(id === "kategorieVic" && path[i - 1] === "kategorie"));
  const labels = invalid || preparationOnly ? [] : answers.flatMap(a => a.label ? [a.label] : []);
  if (profile) labels.splice(1, 0, profile);
  const shortcut = quick ? (
    <div className={styles.quick} role="group" aria-label={quick.title}>
      <strong>{quick.title}</strong>
      <div>{quick.links.map(item => (
        <button type="button" key={item.next} onClick={() => choose(item)}>{item.label}</button>
      ))}</div>
    </div>
  ) : extra && (extra.codeEntry ? (
    <a className={styles.shortcut} href={airGuidePath + "#kod"}>{extra.label} <Arrow /></a>
  ) : (
    <button className={styles.shortcut} type="button" onClick={() => choose(extra)}>{extra.label}
      {extra.note && <span>{extra.note}</span>} <Arrow /></button>
  ));
  const trail = path.length > 0 && (
    <div className={styles.trail} aria-label="Změnit odpověď">
      {answers.map(({id, i}) => <button key={id} type="button" onClick={() => editAnswer(i)}
        aria-label={"Změnit odpověď: " + choice(i)?.label}>
        {choice(i)?.label}
      </button>)}
    </div>
  );

  return (
    <main className={styles.main} data-area={area}>
      <div className={styles.wrap}>
        <nav className={styles.nav} aria-label="Navigace v průvodci">
          {start ? <Link prefetch={false} href="/"><Arrow back /> Zpět na úvod</Link> : <button type="button" onClick={back}><Arrow back /> Zpět</button>}
          {origin && <button type="button" className={styles.return} onClick={() => go(["soubeh", origin])}>
            Zpět k přehledu: {results[origin].title}
          </button>}
          {!start && <button type="button" onClick={() => go([])}>Začít znovu</button>}
          {path.length > 0 && showTrail && !invalid && (
            <details className={styles.editChoices} key={snapshot}>
              <summary>Upravit odpovědi</summary>
              {trail}
            </details>
          )}
          <span>Orientační posouzení</span>
        </nav>

        {start && !invalid && (canPlan || shortcut) && (
          <div className={styles.period}>
            {canPlan && <fieldset className={styles.year}>
              <legend>Pro které období potřebujete zjistit povinnosti?</legend>
              <div>
                {[false, true].map(nextYear => (
                  <label key={String(nextYear)}>
                    <input type="radio" name="guide-year" value={nextYear ? "2027" : "2026"}
                      checked={planning === nextYear} onChange={() => go([], undefined, nextYear)} />
                    {nextYear ? "Rok 2027" : "Současný provoz (2026)"}
                  </label>
                ))}
              </div>
            </fieldset>}
            {shortcut}
          </div>
        )}
        {year2027 && !invalid && !path.includes("rocni") && (
          <p role="status" className={styles.notice}>
            {canPlan && start
              ? "Průvodce nyní zohledňuje pravidla pro rok 2027 podle stavu k 16. 12. 2026. U ročních hlášení zůstává rozhodující ohlašovací rok."
              : "Rok 2027 – stav k 16. 12. 2026."}
            {path.some(key => ["emise", "zdrojRok", "vyzvaOvzdusi", "povoleni", "mereni"].includes(key)) &&
              " Pro přesný rozsah zohledněte také individuální podmínky provozu."}
          </p>
        )}
        {profile && !invalid && <p className={styles.profile}>{profile}
          <button type="button" onClick={() => go(path.slice(0, path.indexOf("kolaudace") >= 0 ? path.indexOf("kolaudace")+1 : 1), origin, planning, path.includes("kolaudace") ? "objekt" : "profese")}>Změnit výběr</button>
        </p>}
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
              <>
              <Summary key={snapshot} result={result} preview2027={canPlan && year2027 && !annualResult}
                period={preparationOnly ? "Příprava podkladů" : annualResult ? "Roční podání za rok 2026" :
                  year2027 ? "Rok 2027 – stav k 16. 12. 2026" : "Rok 2026"}
                labels={labels} path={path} year2027={year2027 && !annualResult && !preparationOnly}
                origin={origin && results[origin].title} refine={!preparationOnly}>
                <header className={styles.verdict}>
                  <div>
                    <p className={styles.kicker}>{result.title}</p>
                    <h1 ref={title} tabIndex={-1}>{result.answer}</h1>
                    <p className={styles.rule}>{result.action}</p>
                  </div>
                  <span className={styles.figure}>
                    <ServiceDrawing slug={drawing[0]} index={drawing[1]} />
                  </span>
                </header>
                {showTrail && <p className={styles.printPath}>Vaše odpovědi: {labels.join(" / ")}</p>}
                {annualResult && !preparationOnly && <p className={styles.printPath}>Roční podání za rok 2026.</p>}
              </Summary>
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

              </>
            ) : (
              <header>
                <p className={styles.kicker}>{choice(0)?.label ?? "Průvodce povinnostmi"}</p>
                <h1 ref={title} tabIndex={-1}>{screen.title}</h1>
                {start && <p className={styles.intro}>{limited
                  ? "Vyberte situaci. Ukážeme Vám, jaké údaje si připravit a s čím Vám pomůžeme."
                  : "Vyberte téma. Podle Vašich odpovědí upřesníme povinnosti a navrhneme další postup."}</p>}
                {returnLabel && <p className={styles.intro}>Výjimka se týká užívání stavby. Samotné zkoušení nové linky nebo stroje do tohoto režimu nespadá.</p>}
                {screen.hint && <p className={styles.intro}>{screen.hint}</p>}
              </header>
            )}
            {result ? (
              <>
                {origin && <div className={styles.related}>
                  <button type="button" onClick={() => go(["soubeh", origin])}><Arrow back /> Prověřit další oblast</button>
                </div>}
              </>
            ) : (
              <div className={start ? styles.overview : path.length ? styles.questionLayout : styles.refine}>
                <div className={start ? styles.topics : styles.choices}>
                  <div className={styles.group} role="group" aria-label={screen.title}>
                    {items.map(item => {
                      const { label, note, icon, next, panel: branch } = item;
                      if (!branch && next === "zdroj" && !airAvailable) return (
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
                      return !branch && next === "zdroj" ? (
                        <Link prefetch={false} key={next} href={airGuidePath} className={styles.option}>{contents}</Link>
                      ) : (
                        <button type="button" key={item.via?.join("/") ?? next} data-area={next} onClick={() => choose(item)}
                          className={start && icon ? styles.help : styles.option}>{contents}</button>
                      );
                    })}
                    {returnLabel && <button type="button" className={styles.option} onClick={back}>
                      <span className={styles.words}><strong>{returnLabel}</strong></span>
                      <span className={styles.arrow}><Arrow back /></span>
                    </button>}
                  </div>
                  {!start && shortcut}
                  {!start && !quick && !returnLabel && ![...items, ...(extra ? [extra] : [])].some(o=>/nevím|nevíme|nejist|neznám|nejasn|nedokáž/i.test(o.label)) &&
                    <details className={styles.unsure}>
                      <summary>Nevím, kterou možnost vybrat</summary>
                      <p>{selectionHelp}</p>
                      <Request result={results.konzultace} label="Upřesnit situaci s námi"
                        draft={prepareDraft(results.konzultace, labels, [], year2027 && !path.includes("rocni"), origin && results[origin].title)} />
                    </details>}
                </div>
                {path.length > 0 && (
                  <aside className={styles.rescue}>
                    <span className={styles.art}><ServiceDrawing slug={drawing[0]} index={drawing[1]} /></span>
                    <h2>Jak vybrat odpověď</h2>
                    <p>{selectionHelp}</p>
                    <Request result={results.konzultace} label="Upřesnit zadání s námi" draft={prepareDraft(results.konzultace, labels, [],
                      year2027 && !path.includes("rocni"), origin && results[origin].title)} />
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
          {result && !invalid && <button type="button" onClick={() => window.print()}>Vytisknout výsledek</button>}
        </footer>
      </div>
    </main>
  );
}
