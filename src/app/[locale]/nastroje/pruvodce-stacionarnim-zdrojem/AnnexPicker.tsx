"use client";

import { useEffect, useRef, useState } from "react";
import { annexRowsInSector, sourceSectors } from "@/lib/air-source-codes";
import type { AirCase } from "@/lib/air-operator-rules";
import { airSources } from "@/lib/air-regulation-sources";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import dutyStyles from "./duties.module.css";
import { focusGuideHeading, QuestionHeading } from "./GuideInterface";
import ui from "./flow.module.css";

const contexts = new Map([
  ["4.1", "Pražení a spékání rud"], ["4.2", "Výroba železa"], ["4.3", "Výroba oceli"],
  ["4.6", "Slévárny železných kovů"], ["4.8", "Metalurgie neželezných kovů"],
  ["5.1", "Výroba cementu a vápna a příbuzné činnosti"]
]);

export function AnnexPicker({ onSelect, onBack, onUnlisted }: { onSelect: (input: AirCase) => void; onBack: () => void; onUnlisted: () => void }) {
  const [draft, setDraft] = useState("");
  const [sector, setSector] = useState("");
  const [rowValue, setRowValue] = useState("");
  const [error, setError] = useState("");
  const [unmatched, setUnmatched] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const choices = annexRowsInSector(sector);
  const selected = choices.find(({ index }) => String(index) === rowValue);
  useEffect(() => { focusGuideHeading(title.current); }, [sector, unmatched]);

  function submit() {
    if (!sector) {
      if (draft) setSector(draft);
      else setError("Vyberte oblast provozu.");
    } else if (selected) {
      const { row: [code, label], index } = selected;
      onSelect({ code, label, basis: "candidate", annexRow: index });
    } else setError("Vyberte činnost nebo možnost, že ji v seznamu nevidíte.");
  }

  return (
    <section className={styles.panel + " " + ui.panel} aria-label="Výběr podle přílohy zákona">
      <QuestionHeading phase="source" caption={`Katalog · ${sector ? "Výběr činnosti" : "Výběr oboru"}`}
        title={unmatched ? "Zařazení z výběru nevyplývá" : sector ? "Která položka odpovídá Vaší činnosti?" : "O jaký typ provozu jde?"}
        hint={unmatched ? undefined : sector ? "Ověřte popis činnosti a prahovou hodnotu v projektové dokumentaci." : "Vyberte obor. Potom se zobrazí jeho činnosti."}
        headingRef={title} hintId="annex-help" />
      {unmatched ? (
        <>
          <p className={styles.hint}>Jiný výsledek může vyjít po zohlednění více technologií nebo ročních emisí. Pokud žádná položka nesedí, potřebujete popis činnosti, projektované údaje a případné povolení.</p>
          <p className={styles.reference}><a href={airSources.classification.href}>Pravidla zařazování a sčítání (§ 4a a § 4b)</a></p>
        </>
      ) : (
        <>
          <div className={dutyStyles.catalogControl}>
            {sector ? (
              <label className={styles.field}>Položka z přílohy č. 2
                <select value={rowValue} aria-describedby={error ? "annex-help annex-error" : "annex-help"}
                  onChange={event => { setRowValue(event.target.value); setError(""); }}>
                  <option value="">Vyberte činnost</option>
                  {choices.map(({ row: [code, label], index }) => {
                    const context = code.split(".").length === 3 && contexts.get(code.split(".").slice(0, 2).join("."));
                    return <option key={index} value={index}>{code} · {context ? context + ": " : ""}{label}</option>;
                  })}
                </select>
              </label>
            ) : (
              <label className={styles.field}>Oblast provozu
                <select value={draft} aria-describedby={error ? "annex-help annex-error" : "annex-help"}
                  onChange={event => { setDraft(event.target.value); setError(""); }}>
                  <option value="">Vyberte oblast</option>
                  {sourceSectors.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </label>
            )}
          </div>
          {selected && <p className={dutyStyles.catalogChoice}><strong>Kód {selected.row[0]}</strong><br />{selected.row[1]}</p>}
        </>
      )}
      {error && <p className={styles.error} id="annex-error" role="alert">{error}</p>}
      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={() => {
          setError("");
          if (unmatched) setUnmatched(false);
          else if (sector) { setSector(""); setRowValue(""); }
          else onBack();
        }}>{sector ? "Zpět" : "Zpět k hlavnímu výběru"}</button>
        {!unmatched && <button type="button" className={styles.primary} onClick={submit}>{sector ? "Prověřit povinnosti této položky" : "Pokračovat"} <span aria-hidden="true">→</span></button>}
        {sector && !unmatched && <button type="button" className={styles.quiet} onClick={() => { setError(""); setUnmatched(true); }}>Svou činnost nevidím</button>}
        {unmatched && <button type="button" className={styles.primary} onClick={onUnlisted}>Projít obecné povinnosti</button>}
      </div>
    </section>
  );
}
