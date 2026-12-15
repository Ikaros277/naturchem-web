"use client";

import { useState } from "react";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import dutyStyles from "./duties.module.css";

const methods = ["Jednorázové měření", "Kontinuální měření", "Výpočet", "Provozní parametr nebo technická podmínka", "Jiný postup"] as const;
const blank = { outlet: "", pollutant: "", term: "", method: "", interval: "" };
type Condition = typeof blank & { id: number };

export function PermitWorksheet({ hasStatutoryContinuous }: { hasStatutoryContinuous: boolean }) {
  const [draft, setDraft] = useState(blank);
  const [items, setItems] = useState<Condition[]>([]);
  const [index, setIndex] = useState(1);
  const [error, setError] = useState("");

  function change(key: keyof typeof blank, value: string) {
    setDraft({ ...draft, [key]: value });
    setError("");
  }

  function add() {
    const row = { outlet: draft.outlet.trim(), pollutant: draft.pollutant.trim(), term: draft.term.trim(), method: draft.method, interval: draft.interval.trim() };
    if ((!row.pollutant && !row.outlet) || (!row.term && !row.method && !row.interval)) {
      setError("Vyplňte látku nebo výduch a alespoň jednu podmínku z povolení.");
      return;
    }
    setItems([...items, { ...row, id: index }]);
    setIndex(index + 1);
    setDraft(blank);
    setError("");
  }

  return <details className={dutyStyles.permitWorksheet}>
    <summary>Zapsat podmínky z povolení po výduších</summary>
    <p>Výrok rozhodnutí můžete doplnit k přehledu. Zapsané údaje průvodce neověřuje ani jimi nepřepisuje právní pravidla. Nevkládejte osobní údaje ani celé dokumenty; formulář zůstává jen v této kartě.</p>
    <div className={dutyStyles.permitFields}>
      <label className={styles.field}>Výduch<input type="text" maxLength={24} value={draft.outlet} placeholder="např. V1"
        onChange={e => change("outlet", e.target.value)} /></label>
      <label className={styles.field}>Látka nebo parametr<input type="text" maxLength={60} value={draft.pollutant} placeholder="např. TOC"
        onChange={e => change("pollutant", e.target.value)} /></label>
      <label className={styles.field}>Limit nebo podmínka<input type="text" maxLength={150} value={draft.term} placeholder="včetně jednotky a vztažných podmínek"
        onChange={e => change("term", e.target.value)} /></label>
      <label className={styles.field}>Způsob zjišťování<select value={draft.method} onChange={e => change("method", e.target.value)}>
        <option value="">Nevybrán</option>{methods.map(method => <option key={method}>{method}</option>)}
      </select></label>
      <label className={styles.field}>Interval nebo termín<input type="text" maxLength={95} value={draft.interval} placeholder="podle výroku povolení"
        onChange={e => change("interval", e.target.value)} /></label>
    </div>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    <div className={styles.actions}>
      <button type="button" className={styles.secondary} onClick={add} disabled={items.length >= 24}>Přidat podmínku</button>
      {items.length >= 24 && <p className={styles.hint}>Je zobrazeno nejvýše 24 záznamů. Pro další část provozu spusťte samostatné posouzení.</p>}
    </div>
    {hasStatutoryContinuous && items.some(item => item.method && item.method !== "Kontinuální měření") &&
      <p className={styles.notice}>Pokud se zadaný údaj týká stejné látky a stejného výduchu jako zákonná povinnost kontinuálního měření, prověřte rozdíl v povolení. U jiného výduchu nebo látky může být rozdílný režim správný.</p>}
    {items.length > 0 && <ul className={dutyStyles.permitEntries}>{items.map(item => <li key={item.id}>
      <div><strong>{[item.outlet, item.pollutant].filter(Boolean).join(" · ")}</strong><br />{[item.term, item.method, item.interval].filter(Boolean).join(" · ")}</div>
      <button type="button" className={styles.quiet} onClick={() => setItems(items.filter(row => row.id !== item.id))}
        aria-label={"Odebrat podmínku: " + [item.outlet, item.pollutant].filter(Boolean).join(" ")}>Odebrat</button>
    </li>)}</ul>}
  </details>;
}
