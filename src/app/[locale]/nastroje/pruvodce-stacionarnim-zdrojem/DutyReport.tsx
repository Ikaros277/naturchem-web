import Link from "next/link";
import { airEnquiryLink, arrangeAirReport } from "@/lib/air-duty-report";
import type { AirEmissionScope } from "@/lib/air-emission-scopes";
import { buildAirDuties, type AirCase, type DutyAnswers, type DutyCard } from "@/lib/air-operator-rules";
import { decreeReferencesFor } from "@/lib/air-decree-crosswalk";
import { formatAirDate, isProjectCase, permitContext, showProjectRules } from "@/lib/air-permit-context";
import { airRegulationVersion, airSources, normalizeAirDate } from "@/lib/air-regulation-sources";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import { GuideIcon, GuideProgress, type GuideIconName } from "./GuideInterface";
import { PermitWorksheet } from "./PermitWorksheet";
import ui from "./flow.module.css";

export const dutyStatus = {
  rule: "Výchozí pravidlo",
  permit: "Ověřte povolení",
  review: "K ověření"
} satisfies Record<DutyCard["state"], string>;

type Reference = { href: string; label: string };
type CardNotes = { links: readonly Reference[]; caution?: string };

const icons: Record<string, GuideIconName> = {
  periodic: "meter", classification: "permit", limits: "limits", monitor: "tune", initial: "clock",
  records: "permit", notification: "clock", version: "info", permitNext: "permit"
};
const glyph = (id: string) => icons[id] ?? "permit";

function Sources({ links }: { links: readonly Reference[] }) {
  return <ul className={ui.sourceLinks}>
    {[...new Map(links.map(ref => [ref.href, ref])).values()].map(ref =>
      <li key={ref.href}><a href={ref.href} target="_blank" rel="noreferrer">{ref.label} <span aria-hidden="true">↗</span></a></li>)}
  </ul>;
}

function Subpoints({ items }: { items: NonNullable<DutyCard["items"]> }) {
  return <dl className={ui.subpoints}>{items.map(item => <div key={item.label}>
    <dt>{item.label}</dt><dd>{item.text}</dd>
  </div>)}</dl>;
}

function OperatingSchedule({ cards }: { cards: readonly DutyCard[] }) {
  return <section className={ui.reportGroup} aria-labelledby="operating-schedule">
    <h3 id="operating-schedule">Kdo co hlásí a kdy</h3>
    <div className={ui.schedule}>
      {cards.map(card => <article key={card.id}>
        <h4><GuideIcon name={glyph(card.id)} />{card.id === "records" ? "Provozní evidence" : "Jednorázové měření"}</h4>
        <dl>{card.schedule?.map(row => <div key={row.when}>
          <dt>{row.when}</dt><dd>{row.task}</dd>
        </div>)}</dl>
        <details className={ui.scopeLinks}>
          <summary>{card.id === "records" ? "Podmínky evidence a předpisy" : "Výduchy, poplatek a předpisy"}</summary>
          <p>{card.text}</p>
          {card.items && <Subpoints items={card.items} />}
          <Sources links={card.sources.map(key => airSources[key])} />
        </details>
      </article>)}
    </div>
  </section>;
}

function EmissionScopes({ items }: { items: readonly AirEmissionScope[] }) {
  return <section className={ui.scopeGroup} aria-labelledby="air-scope-title">
    <h3 id="air-scope-title"><GuideIcon name="limits" /> Emise podle látek a výduchů</h3>
    <div className={ui.scopeGrid}>
      {items.map(item => <article key={item.id} className={ui.scopeCard} data-state={item.state}>
        <h4>{item.substance}</h4><p className={ui.scopeOutlet}>{item.appliesTo}</p>
        <dl>
          <div><dt>Hodnota z vyhlášky</dt><dd>{item.limit}</dd></div>
          <div><dt>Zjišťování · {dutyStatus[item.state]}</dt><dd>{item.method}</dd></div>
        </dl>
        <details className={ui.scopeLinks}>
          <summary>{item.detail ? "Podmínky a právní zdroje" : "Právní zdroje"}</summary>
          {item.detail && <p>{item.detail}</p>}
          <Sources links={item.sources.map(key => airSources[key])} />
        </details>
      </article>)}
    </div>
  </section>;
}

export function DetailCard({ item, notes }: { item: DutyCard; notes?: CardNotes }) {
  return <details className={ui.detail} data-state={item.state}>
    <summary>
      <span className={ui.detailIcon}><GuideIcon name={glyph(item.id)} /></span>
      <span className={ui.detailLabel}><span>{item.label} <span aria-hidden="true">·</span> {dutyStatus[item.state]}</span>
        <strong>{item.headline}</strong></span>
      <GuideIcon name="chevron" className={ui.detailChevron} />
    </summary>
    <div className={ui.detailBody}>
      <p>{item.text}</p>
      {notes?.caution && <p className={ui.attention}>{notes.caution}</p>}
      {item.items && <Subpoints items={item.items} />}
      <Sources links={notes?.links ?? item.sources.map(key => airSources[key])} />
    </div>
  </details>;
}

export function LeadCard({ item, notes }: { item: DutyCard; notes?: CardNotes }) {
  const priority = item.id === "permitNext";
  const showSteps = priority || item.id === "classification";
  return <article className={ui.lead} data-state={item.state}>
    <div className={ui.leadLabel}>
      <span className={ui.leadIcon}><GuideIcon name={glyph(item.id)} /></span>
      <span>{item.label}</span><span className={ui.seal}>{priority ? "Priorita" : dutyStatus[item.state]}</span>
    </div>
    <h3>{item.headline}</h3>
    <p>{item.brief ?? item.text}</p>
    {showSteps && item.items && <Subpoints items={item.items} />}
    <details className={ui.leadSources}>
      <summary>{item.brief || !showSteps && item.items ? "Podmínky a právní zdroje" : "Právní zdroje"}</summary>
      {item.brief && <p>{item.text}</p>}
      {!showSteps && item.items && <Subpoints items={item.items} />}
      <Sources links={notes?.links ?? item.sources.map(key => airSources[key])} />
    </details>
  </article>;
}

export function DutyReport({ input, answers, date, editAnswers, onEditAnswer, onEditSource, onEditPermit, onChooseActivity, onRestart }: {
  input: AirCase;
  answers: DutyAnswers;
  date: string;
  editAnswers: readonly { index: number; field: keyof DutyAnswers; title: string; display: string }[];
  onEditAnswer: (index: number) => void;
  onEditSource: () => void;
  onEditPermit?: () => void;
  onChooseActivity?: () => void;
  onRestart: () => void;
}) {
  const cards = buildAirDuties(input, answers, date);
  const { lead, findings, unresolved, other } = arrangeAirReport(cards, answers.stage);
  const hasReport = cards.some(item => item.id === "periodic");
  const beforePermit = lead?.id === "permitNext";
  const project = beforePermit && showProjectRules(input, answers);
  const permit = permitContext(answers);
  const permitAnswer = permit === "unread" && lead?.id === "classification" ? editAnswers.find(item => item.field === "permit") : undefined;
  const scheduled = other.filter(item => item.schedule);
  const remaining = other.filter(item => !item.schedule);
  const targetDate = normalizeAirDate(answers.targetDate);
  const scopeRows = cards.find(item => item.id === "limits")?.scopes;
  const longSourceLabel = input.label.length > 85;
  const decree = decreeReferencesFor(input.code);
  function notes(item: DutyCard): CardNotes {
    return {
      links: [...item.sources.map(ref => airSources[ref]), ...(item.id === "limits" || item.id === "periodic" && item.sources.includes("decreeOtherLimits") ? decree.links : [])],
      caution: item.id === "limits" ? decree.caution : undefined
    };
  }
  function displayed(item: DutyCard) {
    return item.id === "limits" && scopeRows ? { ...item, headline: "Podmínky použití hodnot" } : item;
  }

  return <>
    <GuideProgress phase="result" />
    <header className={ui.reportHeader}>
      <div>
        <p className={ui.overline}>Předběžné posouzení <span aria-hidden="true">·</span> kód {input.code}</p>
        <h2 className={styles.question} tabIndex={-1}>{beforePermit ? isProjectCase(input, answers) ? "Podklady před povolením" : "Postup k ověření zdroje" :
          hasReport ? "Přehled povinností" : "Výsledek ověření"}</h2>
        <p className={ui.reportSource}>{!longSourceLabel && <>{input.label} <span aria-hidden="true">·</span> </>}
          Posouzeno <time dateTime={date}>{formatAirDate(date)}</time></p>
        {targetDate && <p className={ui.targetDate}>{answers.stage === "change" ? "Datum změny" : "Plánované spuštění"}: <time dateTime={targetDate}>{formatAirDate(targetDate)}</time></p>}
        {longSourceLabel && <details className={ui.sourceDescription}>
          <summary>Popis položky z přílohy č. 2</summary><p>{input.label}</p>
        </details>}
      </div>
      {editAnswers.length > 0 && <div className={ui.reportControls}>
        <details className={ui.reportEditor}>
          <summary className={ui.editButton}><GuideIcon name="tune" /> Upravit odpovědi <GuideIcon name="chevron" className={ui.editorChevron} /></summary>
          <div className={ui.editorBody}>
            <p>Vyberte otázku, kterou chcete upravit. Navazující odpovědi bude potřeba znovu potvrdit.</p>
            <ol>
              {editAnswers.map(item => <li key={item.index}>
                <button type="button" onClick={() => onEditAnswer(item.index)}>
                  <span>{item.title}<strong>{item.display}</strong></span><GuideIcon name="arrow" />
                </button>
              </li>)}
            </ol>
            <button type="button" className={ui.textButton} onClick={onEditSource}>Změnit zdroj nebo jeho vstupní údaje</button>
          </div>
        </details>
        {onEditPermit && beforePermit && <button type="button" className={ui.textButton} onClick={onEditPermit}>Změnit stav povolení</button>}
      </div>}
    </header>
    {hasReport && !beforePermit && <p className={ui.reportScope}><GuideIcon name="info" /> Výsledek vychází z Vašich odpovědí. Nenahrazuje posouzení pravomocného rozhodnutí ani dalších výduchů.</p>}
    {lead && <LeadCard item={lead} notes={notes(lead)} />}
    {permitAnswer && <button type="button" className={styles.primary} onClick={() => onEditAnswer(permitAnswer.index)}>
      Doplnit podmínky povolení <GuideIcon name="arrow" />
    </button>}
    {(beforePermit || lead?.id === "classification") && input.basis === "permit" && onChooseActivity && <div className={ui.actionStrip}>
      <button type="button" className={ui.textButton} onClick={onChooseActivity}>Prověřit zařazení podle činnosti <GuideIcon name="arrow" /></button>
    </div>}
    {project && <p className={ui.reportScope}><GuideIcon name="info" /> Výchozí hodnoty níže jsou podkladem pro zadané datum spuštění. Závazné podmínky určí účinné předpisy a rozhodnutí pro tento zdroj.</p>}
    {scopeRows && <EmissionScopes items={scopeRows} />}
    {findings.length > 0 && <section className={ui.reportGroup} aria-label="Další pravidla">
      <h3>{project ? "Výchozí hodnoty a pravidla pro projekt" : "Další pravidla pro zadaný případ"}</h3>
      <div className={ui.detailGrid}>{findings.map(item => <DetailCard key={item.id} item={displayed(item)} notes={notes(item)} />)}</div>
    </section>}
    {unresolved.length > 0 && <section className={ui.reportGroup} aria-label="Co ještě ověřit">
      <h3>{project ? "Co připravit nebo prověřit" : "Co ještě ověřit"}</h3>
      <div className={ui.detailGrid}>{unresolved.map(item => <DetailCard key={item.id} item={displayed(item)} notes={notes(item)} />)}</div>
    </section>}
    {scheduled.length > 0 && <OperatingSchedule cards={scheduled} />}
    {remaining.length > 0 && <section className={ui.reportGroup} aria-label="Další povinnosti">
      <h3>Další povinnosti</h3>
      <div className={ui.detailStack}>{remaining.map(item => <DetailCard key={item.id} item={item} notes={notes(item)} />)}</div>
    </section>}
    {hasReport && permit === "reviewed" &&
      <PermitWorksheet hasStatutoryContinuous={Boolean(lead?.statutoryContinuous)} />}
    <footer className={ui.reportFooter}>
      <div><strong>{permit === "absent" ? "Zařazení zdroje a žádost o povolení" : "Posouzení zdroje " + input.code}</strong>
        <p>{permit === "absent"
          ? "Podle popisu technologie a projektované kapacity prověříme zařazení zdroje. Pokud potřebujete povolení, připravíme pro Vás žádost."
          : permit === "reviewed" && hasReport
            ? "Porovnáme podmínky rozhodnutí s provozem jednotlivých výduchů a podle potřeby domluvíme měření emisí. Kód zdroje už ve formuláři najdete."
            : "Popište nám technologii, místo provozu a nejasný bod. Prověříme zařazení a rozsah potřebných podkladů. Kód zdroje už ve formuláři najdete."}</p></div>
      <Link href={permit === "absent" ? "/sluzby/povoleni-provozu/" : airEnquiryLink(input.code)} prefetch={false} className={styles.primary}>
        {permit === "absent" ? "Jak Vám připravíme žádost" : "Probrat podmínky zdroje"} <GuideIcon name="arrow" /></Link>
      <button type="button" className={ui.textButton} onClick={onRestart}>Posoudit jiný zdroj</button>
    </footer>
    <p className={ui.versionLine}>Použité znění: zákon od {formatAirDate(airRegulationVersion.lawEffectiveFrom)}, vyhláška od {formatAirDate(airRegulationVersion.decreeEffectiveFrom)}.</p>
  </>;
}
