"use client";

import { contactFormHref } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AirDutyWizard } from "../pruvodce-stacionarnim-zdrojem/AirDutyWizard";
import {
  assessBoiler, boilerQuestions, boilerRules, czechGuideDate,
  type BoilerAnswers, type BoilerQuestion, type BoilerResult,
  type GuideReviewReason, type LimitReviewReason, type PowerUnit
} from "@/lib/boiler-guide";
import styles from "./guide.module.css";

const questions = {
  source: ["Zdroj", "Jaký zdroj řešíte?", "Zvažte i další spalovací zařízení ve stejné provozovně, například záložní kotel."],
  power: ["Příkon", "Jaký má kotel jmenovitý tepelný příkon?", "Na typovém štítku nebo v technickém listu hledejte příkon paliva. Tepelný výkon je jiný údaj."],
  commissioning: ["Uvedení", "Kdy byl kotel uveden do provozu?", "Datum uvedení konkrétního kotle najdete například v předávací dokumentaci."],
  operation: ["Provoz", "V jakém režimu kotel běží?", "Provozní hodiny posuzujte jako klouzavý průměr za tři kalendářní roky."],
  permit: ["Povolení", "Máte pro kotel platné povolení provozu?", "Povolení může stanovit vlastní podmínky. Nemusíte sem vkládat žádný dokument."]
} satisfies Record<BoilerQuestion, [string, string, string]>;

type ChoiceQuestion = Exclude<BoilerQuestion, "power">;
const choices = {
  source: [
    { value: "single", label: "Jeden samostatný kotel výhradně na zemní plyn", detail: "V provozovně nejsou další spalovací zdroje." },
    { value: "multiple", label: "Více kotlů nebo jiná spalovací zařízení v provozovně" },
    { value: "other", label: "Jiné palivo nebo jiný typ zařízení" },
    { value: "unsure", label: "Nevím jistě" }
  ],
  commissioning: [
    { value: "newer", label: "20. prosince 2018 nebo později" },
    { value: "older", label: "Před 20. prosincem 2018" },
    { value: "planned", label: "Kotel teprve plánujeme" },
    { value: "unknown", label: "Datum neznám" }
  ],
  operation: [
    { value: "regular", label: "Více než 500 hodin ročně, bez zvláštního režimu" },
    { value: "special", label: "Nejvýše 500 hodin ročně nebo zvláštní režim" },
    { value: "unknown", label: "Nevím jistě" }
  ],
  permit: [
    { value: "yes", label: "Ano, platné povolení máme" },
    { value: "no", label: "Ne, povolení nemáme" },
    { value: "unknown", label: "Nevím, ověřím to" }
  ]
} satisfies { [K in ChoiceQuestion]: { value: NonNullable<BoilerAnswers[K]>; label: string; detail?: string }[] };

const reviewCopy = {
  date: ["Pravidla čekají na aktualizaci", "Průvodce pro dnešní datum nemá ověřené znění předpisů. Aktuální pravidla s Vámi projdeme individuálně."],
  multiple: ["Více kotlů v provozovně", "Podle jmenovitých příkonů a odvodu spalin prověříme, jestli se příkony sčítají. Zařazení více zdrojů tento průvodce neposuzuje."],
  other: ["Tento zdroj průvodce zatím nepokrývá", "Zařazení prověříme podle typu technologie, paliva a technických parametrů zdroje."],
  "source-unknown": ["Typ spalovacího zařízení", "Podle dokumentace prověříme palivo, typ a počet spalovacích zařízení ve stejné provozovně."],
  "power-unknown": ["Zařazení podle příkonu", "Z technického listu nebo fotografie štítku kotle zjistíme jmenovitý tepelný příkon."],
  "too-large": ["Příkon je mimo rozsah průvodce", "Tato verze posuzuje samostatné kotle do 5 MW včetně. Limity větších zdrojů posoudíme samostatně podle zařízení a povolení."]
} satisfies Record<GuideReviewReason, [string, string]>;

const limitReviewCopy = {
  "exact-threshold": "Kód 1.1 začíná na 300 kW. Nejnižší pásmo v tabulce 3.1.1 začíná nad 300 kW, proto na přesné hranici limit neuvádíme.",
  older: "Pro kotle uvedené do provozu před 20. prosincem 2018 vybereme příslušnou tabulku vyhlášky podle údajů o kotli.",
  planned: "Pro plánovaný kotel prověříme znění vyhlášky k plánovanému spuštění. Vyjmenovaný zdroj vyžaduje povolení před zahájením provozu.",
  "commissioning-unknown": "O výběru tabulky s limity rozhoduje i datum uvedení kotle do provozu.",
  special: "Nízký počet provozních hodin nebo zvláštní režim mohou změnit výsledek. Zohledníme dobu i účel provozu.",
  "operation-unknown": "Pro výběr tabulky s limity prověříme provozní hodiny a případný zvláštní režim."
} satisfies Record<LimitReviewReason, string>;

const permitCopy = {
  yes: "Platné povolení může stanovit přísnější limit nebo další podmínky.",
  no: "Podle zadaných údajů kotel předběžně odpovídá položce přílohy č. 2. Prověříme zařazení a připravíme žádost pro krajský úřad.",
  unknown: "Pro určení závazných podmínek potřebujeme znát stav povolení. Projdeme s Vámi i neúplné podklady."
} satisfies Record<NonNullable<BoilerAnswers["permit"]>, string>;

const emptyPower = { value: "", unit: "kW", unknown: false } as const;
const powerFormat = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 3 });
type Screen =
  | { kind: "question"; step: BoilerQuestion }
  | { kind: "result"; result: BoilerResult; previous: BoilerQuestion; assessedOn: string };

function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-");
  return [Number(day), Number(month), year].join(". ");
}

function GuideResult({ result, assessedOn, headingRef, onDuties }: {
  result: BoilerResult;
  assessedOn: string;
  headingRef: React.Ref<HTMLHeadingElement>;
  onDuties: () => void;
}) {
  const limits = result.kind === "listed" ? result.limits : null;
  const needsReview = result.kind === "review" || limits?.kind === "review";
  const title = result.kind === "listed" ? "Předběžně vyjmenovaný zdroj"
    : result.kind === "below-threshold" ? "Pod hranicí kódu 1.1"
    : reviewCopy[result.reason][0];
  const stale = result.kind === "review" && result.reason === "date";

  return (
    <>
      <p className={styles.eyebrow}>Výsledek průvodce</p>
      <h2 className={styles.question} tabIndex={-1} ref={headingRef}>{title}</h2>
      {!stale && <p className={styles.asOf}>Stav k <time dateTime={assessedOn}>{formatDate(assessedOn)}</time></p>}
      {result.watts !== undefined && (
        <ul className={styles.resultBadges} aria-label="Parametry výsledku">
          {result.kind === "listed" && <li>Kód <strong>{result.code}</strong></li>}
          <li>Příkon <strong>{powerFormat.format(result.watts / 1_000)} kW</strong></li>
        </ul>
      )}
      {result.kind === "review" && <p className={styles.hint}>{reviewCopy[result.reason][1]}</p>}
      {result.kind === "below-threshold" && <p className={styles.hint}>
        Podle zadaných údajů samostatný kotel nedosahuje hranice 300 kW pro kód 1.1. Průvodce nehodnotí jiné zdroje ani další povinnosti.
      </p>}
      {limits?.kind === "review" && (
        <div className={styles.notice}><h3>Emisní limity vyžadují ověření</h3><p>{limitReviewCopy[limits.reason]}</p></div>
      )}
      {limits?.kind === "standard" && limits.permit !== "yes" && (
        <div className={styles.notice}>
          <h3>{limits.permit === "no" ? "Povolení provozu" : "Stav povolení není znám"}</h3>
          <p>{permitCopy[limits.permit]}</p>
        </div>
      )}
      {limits?.kind === "standard" && limits.permit === "yes" && (
        <>
          <h3 className={styles.resultHeading}>Výchozí hodnoty z vyhlášky</h3>
          <dl className={styles.limits}>
            <div><dt>Oxidy dusíku (NOₓ)</dt><dd>{boilerRules.limits.nox} <span>mg/m³</span></dd></div>
            <div><dt>Oxid uhelnatý (CO)</dt><dd>{boilerRules.limits.co} <span>mg/m³</span></dd></div>
          </dl>
          <p className={styles.reference}>
            Normální stavové podmínky, suchý plyn, referenční obsah kyslíku {boilerRules.limits.referenceOxygen} %.
          </p>
          {limits.conditionalNox && <p className={styles.reference}>
            Poznámka 3 připouští {boilerRules.limits.conditionalNox} mg/m³ NOₓ, pokud provozovatel prokáže technickou nemožnost dosáhnout {boilerRules.limits.nox} mg/m³ s nízkoemisním hořákem. Průvodce tuto podmínku nehodnotí.
          </p>}
          <div className={styles.notice}>
            <h3>Jak použít výchozí hodnoty</h3>
            <p>{permitCopy[limits.permit]} Výsledek neurčuje povinnost měření ani to, zda limity plníte.</p>
          </div>
        </>
      )}
      <h3 className={styles.resultHeading}>S čím Vám pomůžeme</h3>
      <p className={styles.hint}>Prověříme zařazení kotelny a upřesníme, zda potřebujete měření. Na úvod nám stačí popis kotelny nebo fotografie štítku.</p>
      <div className={styles.resultLinks}>
        {result.kind === "listed"
          ? <button className={styles.primary} type="button" onClick={onDuties}>Pokračovat k povinnostem kotelny <span aria-hidden="true">→</span></button>
          : <a className={styles.primary} href={localizeHref(contactFormHref, "cs")}>
            {needsReview ? "Probrat zařazení zdroje" : "Probrat povinnosti kotelny"}
          </a>}
        {result.kind === "listed" && <a href={localizeHref(contactFormHref, "cs")}>Probrat kotelnu s námi</a>}
        {result.kind === "listed" && (
          limits?.kind === "standard" && limits.permit === "yes"
            ? <Link href="/sluzby/mereni-emisi/" prefetch={false}>Měření emisí</Link>
            : <Link href="/sluzby/povoleni-provozu/" prefetch={false}>Povolení provozu zdroje</Link>
        )}
      </div>
      <details className={styles.sources}>
        <summary>Právní podklady</summary>
        {stale && <p>Poslední ověření pravidel: <time dateTime={boilerRules.verifiedOn}>{formatDate(boilerRules.verifiedOn)}</time>.</p>}
        <ul>
          <li><a href={boilerRules.sources.classification}>Zákon č. 201/2012 Sb. – příloha č. 2, kód 1.1</a></li>
          <li><a href={boilerRules.sources.aggregation}>§ 4b zákona – sčítání zdrojů</a></li>
          <li><a href={boilerRules.sources.limits}>Vyhláška č. 415/2012 Sb. – příloha č. 2, část II{limits?.kind === "standard" ? ", tabulka 3.1.1" : ""}</a></li>
          <li><a href={boilerRules.sources.permit}>§ 12 zákona – podmínky povolení provozu</a></li>
          {limits?.kind === "standard" && limits.conditionalNox && (
            <li><a href={boilerRules.sources.noxCondition}>Stanovisko MŽP k podmínkám limitu NOₓ</a></li>
          )}
        </ul>
      </details>
    </>
  );
}

export function BoilerGuide() {
  const [answers, setAnswers] = useState<BoilerAnswers>({});
  const [screen, setScreen] = useState<Screen>({ kind: "question", step: "source" });
  const [duties, setDuties] = useState(false);
  const [error, setError] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);
  const step = screen.kind === "question" ? screen.step : screen.previous;
  const index = boilerQuestions.indexOf(step);
  const power = answers.power ?? emptyPower;

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "nearest" });
  }, [screen, duties]);

  function show(next: Screen) {
    moveFocus.current = true;
    setError("");
    setScreen(next);
  }

  function update<K extends BoilerQuestion>(key: K, value: BoilerAnswers[K]) {
    setAnswers((previous) => ({ ...previous, [key]: value }));
    setError("");
  }

  function advance() {
    const assessedOn = czechGuideDate(new Date());
    const confirmed = Object.fromEntries(boilerQuestions.slice(0, index + 1).map(key => [key, answers[key]]));
    const result = assessBoiler(confirmed, assessedOn);
    if (result.kind !== "question") {
      show({ kind: "result", result, previous: step, assessedOn });
    } else if (result.question === step) {
      setError(step === "power" ? "Zadejte kladné číslo (např. 800 kW nebo 0,8 MW), nebo zvolte, že příkon neznáte." : "Vyberte jednu možnost.");
    } else {
      show({ kind: "question", step: result.question });
    }
  }

  function back() {
    if (screen.kind === "result") show({ kind: "question", step: screen.previous });
    else if (index > 0) show({ kind: "question", step: boilerQuestions[index - 1] });
  }

  function reset() {
    setAnswers({});
    show({ kind: "question", step: "source" });
  }

  const help = error ? "boiler-hint boiler-error" : "boiler-hint";
  if (duties && screen.kind === "result" && screen.result.kind === "listed") {
    return <AirDutyWizard input={{
      basis: "screening", code: screen.result.code, label: "Samostatný kotel výhradně na zemní plyn",
      gasBoiler: true, amount: screen.result.watts
    }} initial={{
      age: answers.commissioning === "older" || answers.commissioning === "newer" ? answers.commissioning : undefined,
      stage: answers.commissioning === "planned" ? "new" : answers.commissioning === "older" || answers.commissioning === "newer" ? "running" : undefined,
      permit: answers.permit === "no" ? "missing" : answers.permit === "unknown" ? "unconfirmed" : undefined,
      hours500: answers.operation === "regular" ? "over" : undefined
    }} onBack={() => { moveFocus.current = true; setDuties(false); }} onRestart={() => { setDuties(false); reset(); }} />;
  }
  return (
    <section className={styles.panel} aria-label="Průvodce plynovou kotelnou">
      {screen.kind === "result" ? (
        <GuideResult result={screen.result} assessedOn={screen.assessedOn} headingRef={headingRef} onDuties={() => setDuties(true)} />
      ) : (
        <>
          <ol className={styles.steps} aria-label="Otázky v průvodci">
            {boilerQuestions.map((question, i) => (
              <li key={question} aria-current={i === index ? "step" : undefined} data-complete={i < index}>
                <span className={styles.stepMeter} aria-hidden="true" />
                <span className={styles.stepLabel}>{questions[question][0]}</span>
              </li>
            ))}
          </ol>
          <p className={styles.eyebrow}>Krok {index + 1} z {boilerQuestions.length}</p>
          <h2 className={styles.question} id="boiler-question" tabIndex={-1} ref={headingRef}>{questions[step][1]}</h2>
          <p className={styles.hint} id="boiler-hint">{questions[step][2]}</p>
          {step === "power" ? (
            <div className={styles.controls}>
              <div className={styles.powerRow}>
                <label className={styles.field}>
                  Jmenovitý tepelný příkon
                  <input
                    type="text" inputMode="decimal" maxLength={32} autoComplete="off"
                    placeholder={power.unit === "MW" ? "např. 0,8" : "např. 800"}
                    disabled={power.unknown} value={power.value} aria-invalid={Boolean(error)} aria-describedby={help}
                    onChange={event => update("power", { ...power, value: event.target.value })}
                    onKeyDown={event => { if (event.key === "Enter") advance(); }}
                  />
                </label>
                <label className={styles.field}>
                  Jednotka
                  <select disabled={power.unknown} value={power.unit} onChange={event => update("power", { ...power, unit: event.target.value as PowerUnit })}>
                    <option value="kW">kW</option>
                    <option value="MW">MW</option>
                  </select>
                </label>
              </div>
              <label className={styles.unknownPower}>
                <input type="checkbox" checked={power.unknown} onChange={event => update("power", { ...power, unknown: event.target.checked })} /> Příkon neznám
              </label>
            </div>
          ) : (
            <fieldset className={styles.choices} aria-labelledby="boiler-question" aria-describedby={help}>
              {choices[step].map(option => (
                <label key={option.value} className={styles.option}>
                  <input type="radio" name={"boiler-" + step} value={option.value}
                    checked={answers[step] === option.value} onChange={() => update(step, option.value)} />
                  <span><strong>{option.label}</strong>{"detail" in option && <small>{option.detail}</small>}</span>
                </label>
              ))}
            </fieldset>
          )}
          {error && <p className={styles.error} role="alert" id="boiler-error">{error}</p>}
        </>
      )}
      <div className={styles.actions}>
        {screen.kind === "result" ? (
          <>
            <button className={styles.secondary} type="button" onClick={back}>Upravit odpovědi</button>
            <button className={styles.quiet} type="button" onClick={reset}>Začít znovu</button>
          </>
        ) : (
          <>
            {index > 0 && <button className={styles.secondary} type="button" onClick={back}>Zpět</button>}
            <button className={styles.primary} type="button" onClick={advance}>
              {step === "permit" ? "Zobrazit výsledek" : "Pokračovat"}<span aria-hidden="true">→</span>
            </button>
          </>
        )}
      </div>
      <noscript><p className={styles.hint}>Průvodce potřebuje JavaScript. Informace najdete také v článku o plynových kotelnách.</p></noscript>
    </section>
  );
}
