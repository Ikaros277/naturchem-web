"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { openGuideInquiry, type GuideDraft } from "@/lib/guide-handoff";
import { useGuideProgress } from "./guide-progress";
import { prepareDraft, sectionsFor, type Detail } from "./brief";
import { ServiceDrawing } from "@/components/ServiceDrawing";
import { ServiceIcon } from "@/components/ServiceIcon";
import { delivery } from "./customer-outcomes";
import { measurementPlan } from "./measurement-plan";
import { resolveGuide } from "./period";
import { customerGuidance, decisionBasis, resultLabels } from "./customer-guidance";
import { customerScreen } from "./customer-menu";
import { subscribe, getLocation, navigateGuide } from "./guide-location";
import { art, Arrow, GuideOpening } from "./GuideOpening";
import { choiceMenu } from "./choices";
import { airGuidePath } from "./questions";
import { checklists, helpFor, results, readGuidePath, relatedQuestion } from "./journey";
import { getService, sourceHref, sources, workplaceExtra, type Guidance } from "./results";
import { WorkplaceChoice } from "./WorkplaceChoice";
import { GuideChoices, nextQuestions, withPicks, draftHref, type Picks } from "./GuideChoices";
import { GuideEvidence } from "./GuideEvidence";
import { JobImpact } from "./JobImpact";
import { MeasurementSteps } from "./MeasurementSteps";
import styles from "./guide.module.css";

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

function Request({ draft, label, primary = false }: {
  draft: GuideDraft; label: string; primary?: boolean;
}) {
  const href = draftHref(draft, "cs");
  return <Link prefetch={false} href={href} className={primary ? styles.cta : undefined}
    onNavigate={event => openGuideInquiry(event, href, draft)}>
    {label} <Arrow />
  </Link>;
}

const OperatingCheck = dynamic(() => import("./OperatingCheck"), {
  loading: () => <p role="status">Načítáme podmínky pro rok 2027…</p>
});

function Summary({ result, preview2027, path, labels, year2027, origin, refine, children }: {
  children: React.ReactNode;
  result: Guidance; preview2027: boolean; path: string[]; labels: string[];
  year2027: boolean; origin?: string; refine: boolean;
}) {
  const service = result.service && getService(result.service);
  const showContact = Boolean(service || result.enquiry);
  const plan = refine ? measurementPlan("cs", path, result) : undefined;
  const timing = refine && delivery("cs", path, result);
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
  const option = refine && !origin ? workplaceExtra(path, result) : undefined;
  const [combined, setCombined] = useState(false);
  const extra = combined ? option : undefined;
  const id = path.at(-1) ?? "";
  const [picks, setPicks] = useState<Picks>([]);
  const groups = showContact && refine && id !== "prevzeti" && !(id === "zadani" && result.service) ? nextQuestions("cs", id, path) : [];
  const draft = withPicks(prepareDraft(result, labels, selected, year2027, origin, id, extra), picks, "cs", id);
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
        <Request draft={inquiry} primary label={missing ? "Probrat povolení" : "Ověřit podmínky s technikem"} />
        <details className={styles.preview}><summary>Náhled poptávky</summary><p>{inquiry.message}</p>
          <small>Ve formuláři můžete text upravit. Nic se neodešle automaticky.</small></details>
      </aside></div>;
    }} />
  </>;
  return (
    <>
    {children}
    {timing && <div className={styles.schedule}>
      <strong>Termín zakázky</strong><p>{timing}</p>
    </div>}
    {timing && (!plan || plan.priority) && <div className={styles.firstStep}>
      <strong>Co udělat jako první</strong><p>{result.action}</p>
    </div>}
    <GuideChoices groups={groups} picks={picks} change={setPicks} locale="cs" />
    {canCheck && <section className={styles.checkEntry}>
      <div><h2>Máte kód z povolení?</h2>
        <p>Pro samostatný zdroj v běžném provozu ověříme výchozí hodnoty. U individuálního režimu Vám ukážeme, které údaje rozhodují.</p></div>
      <button ref={entryButton} type="button" onClick={() => setChecking(true)}>Zjistit limit a četnost pro rok 2027 <Arrow /></button>
    </section>}
    <div className={styles.summary}>
      <article className={styles.nextStep}>
        <MeasurementSteps key={id} locale="cs" plan={plan} docs={result.action}>
          {result.rule!==result.action && <section className={styles.requirement}>
            <h2>{headings.rule}</h2>
            <p>{result.rule}</p>
          </section>}
          {result.duties && (
            <section className={styles.duties}>
              <h2>{result.dutiesTitle ?? headings.duties}</h2>
              <dl>{result.duties.map(([label, text]) => (
                <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
              ))}</dl>
            </section>
          )}
        </MeasurementSteps>
        {refine && <JobImpact locale="cs" path={path} />}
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
        <p>{timing ? result.docs : result.offer}</p>
        {timing && <p>Stačí i část podkladů. Osobní údaje a přístupové kódy vynechte.</p>}
        {showContact && <>
          {option && <WorkplaceChoice checked={combined} onChange={setCombined}>
            {option === "hluk" ? "Přidat do poptávky měření hluku na pracovišti" : "Přidat do poptávky měření vibrací na pracovišti"}
          </WorkplaceChoice>}
          {extra && <p aria-live="polite">{extra === "hluk"
            ? "Uveďte i dobu u hlučných strojů. Při práci změříme hluk poblíž ucha pracovníka."
            : "Uveďte nářadí nebo stroj a dobu práce. Vibrace měříme u rukojeti, na sedadle nebo pod nohama obsluhy."}</p>}
          <Request draft={draft} primary label={picks.some(p => p.service) ? "Probrat vybrané oblasti" : extra ? "Poptat měření hluku a vibrací" : draft.services.length > 1 ? "Poptat společný rozsah" :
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
        {!timing && <section className={styles.advice}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M8 5H4v16h16V5h-4M8 3h8v4H8zM8 12h8M8 16h6" />
          </svg>
          <div><h2>{headings.docs}</h2><p>{result.docs}</p>{showContact && <p>Stačí i část podkladů. Osobní údaje z dokumentů a přístupové kódy vynechte.</p>}</div>
        </section>}
        {showContact && <GuideEvidence locale="cs" path={path} service={result.service} />}
        {result.sources.length > 0 && (
          <details className={styles.sources}>
            <summary>Předpisy a další zdroje</summary>
            {result.sources.map(key => <a key={key} href={sourceHref(key, preview2027)} target="_blank" rel="noreferrer">{sources[key].label}</a>)}
          </details>
        )}
      </div>
    </div>
    {section && <details open={id === "prevzeti" || undefined} ref={extras} className={styles.extras}>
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
        <h2>Co pro Vás prověříme</h2>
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
    </>
  );
}

export function DutyGuide({ initialDate }: { initialDate: string }) {
  // Only the start menu is prerendered. A route with answers always uses
  // the browser's live Prague date and the current fragment together.
  const snapshot = useSyncExternalStore(subscribe, getLocation, () => initialDate);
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

  const profile = fragment && typeof window.history.state?.guideProfile === "string" ? window.history.state.guideProfile : "";
  function go(next: string[], from = origin, plan = planning, branch = "", profileName = "") {
    navigateGuide(next, from, plan, branch, profileName);
  }

  useGuideProgress(fragment, Boolean(result), !invalid && !preparationOnly);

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
  const basis = result && !preparationOnly && decisionBasis(path, labels, "cs");
  if (start && !invalid && !origin) {
    return <GuideOpening first={{ screen, canPlan, planning, limited, year2027 }} heading={title} />;
  }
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

        {year2027 && !invalid && !path.includes("rocni") && (
          <p role="status" className={styles.notice}>
            Pravidla pro rok 2027
            {path.some(key => ["emise", "zdrojRok", "vyzvaOvzdusi", "povoleni", "mereni"].includes(key)) &&
              " · Pro přesný rozsah zohledněte také individuální podmínky provozu."}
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
                labels={labels} path={path} year2027={year2027 && !annualResult && !preparationOnly}
                origin={origin && results[origin].title} refine={!preparationOnly}>
                <header className={styles.verdict}>
                  <div>
                    <p className={styles.kicker}>{result.title===result.answer?"Výsledek průvodce":result.title}</p>
                    {basis && <p className={styles.basis}><strong>Vycházíme z Vaší volby</strong> · {basis}</p>}
                    <h1 ref={title} tabIndex={-1}>{result.answer}</h1>
                    <p className={styles.rule}>{!preparationOnly && (result.service || result.enquiry) ? result.offer : result.action}</p>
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
              <div className={path.length ? styles.questionLayout : styles.refine}>
                <div className={styles.choices}>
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
                      const contents = (
                        <>
                          {icon && <span className={styles.icon}><ServiceIcon icon={icon} variant="plain" size={27} /></span>}
                          <span className={styles.words}><strong>{label}</strong>{note && <span>{note}</span>}</span>
                          <span className={styles.arrow}><Arrow /></span>
                        </>
                      );
                      return !branch && next === "zdroj" ? (
                        <Link prefetch={false} key={next} href={airGuidePath} className={styles.option}>{contents}</Link>
                      ) : (
                        <button type="button" key={item.via?.join("/") ?? next} data-area={next} onClick={() => choose(item)}
                          className={styles.option}>{contents}</button>
                      );
                    })}
                    {returnLabel && <button type="button" className={styles.option} onClick={back}>
                      <span className={styles.words}><strong>{returnLabel}</strong></span>
                      <span className={styles.arrow}><Arrow back /></span>
                    </button>}
                  </div>
                  {shortcut}
                  {!quick && !returnLabel && ![...items, ...(extra ? [extra] : [])].some(o=>/nevím|nevíme|nejist|neznám|nejasn|nedokáž/i.test(o.label)) &&
                    <details className={styles.unsure}>
                      <summary>Nevím, kterou možnost vybrat</summary>
                      <p>{selectionHelp}</p>
                      <Request label="Upřesnit situaci s námi"
                        draft={prepareDraft(results.konzultace, labels, [], year2027 && !path.includes("rocni"), origin && results[origin].title)} />
                    </details>}
                </div>
                {path.length > 0 && (
                  <aside className={styles.rescue}>
                    <span className={styles.art}><ServiceDrawing slug={drawing[0]} index={drawing[1]} /></span>
                    <h2>Jak vybrat odpověď</h2>
                    <p>{selectionHelp}</p>
                    <Request label="Upřesnit zadání s námi" draft={prepareDraft(results.konzultace, labels, [],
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
          <p>{year2027 && !invalid && !path.includes("rocni") && <small>Podklady ze dne 16. 12. 2026. Znění citovaných českých předpisů jsme porovnali k 1. 1. 2027. </small>}Výsledek je orientační. Pro Váš případ rozhodují platné předpisy a podmínky vydaných rozhodnutí.</p>
          {result && !invalid && <button type="button" onClick={() => window.print()}>Vytisknout výsledek</button>}
        </footer>
      </div>
    </main>
  );
}
