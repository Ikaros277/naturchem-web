"use client";

import { useState, type ReactNode } from "react";
import { operatingReport2027, type AirCase } from "@/lib/air-operator-rules";
import { airSources, operatingHref2027 } from "@/lib/air-regulation-sources";
import { decreeReferencesFor } from "@/lib/air-decree-crosswalk";
import { AirDutyWizard, PermitCodeEntry } from "../pruvodce-stacionarnim-zdrojem/AirDutyWizard";
import styles from "./guide.module.css";

export default function OperatingCheck({ close, contact, intervalFirst }: {
  close: () => void;
  contact: (lines: string[], missing: boolean) => ReactNode;
  intervalFirst: boolean;
}) {
  const [source, setSource] = useState<AirCase>();
  if (!source) return <PermitCodeEntry operating onBack={close} onSelect={input => setSource({ ...input, operation2027: true })} />;
  return <AirDutyWizard input={source} initial={{ stage: "running", permitPresence: "yes" }}
    onBack={() => setSource(undefined)} onRestart={close}
    operatingResult={(answers, records, edit) => {
      const cards = operatingReport2027(source, answers, "2027-01-01");
      const refs = new Set(cards.flatMap(card => [...card.sources, ...(card.scopes?.flatMap(scope => scope.sources) ?? [])]));
      const reference = decreeReferencesFor(source.code);
      const specific = reference.links.filter(link => link.label.startsWith("Příloha č."));
      const missing = answers.operatingScope === "missing";
      const lines = ["Kód zdroje: " + source.code, ...records.map(r => r.title + " " + r.display)];
      if (intervalFirst) cards.sort((a,b) => Number(b.id === "periodic") - Number(a.id === "periodic"));
      return <div className={styles.operating}>
        <h2 tabIndex={-1}>Kód {source.code} pro rok 2027</h2>
        <p>{source.label}</p>
        <div className={styles.readout}>
          {cards.map(card => <article key={card.id} data-state={card.state}>
            <span className={styles.kicker}>{card.label} / {card.state === "review" ? "K ověření" : card.state === "permit" ? "Podle povolení" : "Výchozí pravidlo"}</span>
            <h3>{card.headline}</h3>
            <p>{card.text}</p>
            {card.items?.map(item => <p key={item.label}><strong>{item.label}:</strong> {item.text}</p>)}
            {card.scopes?.map(scope => <p key={scope.id}><strong>{scope.substance}: {scope.limit}</strong> {scope.appliesTo} {scope.method} {scope.detail}</p>)}
          </article>)}
        </div>
        {reference.caution && <p><strong>{reference.caution}</strong></p>}
        {missing ? <p>K prověření zařazení připravte popis zařízení a jeho kapacitu.</p> :
          <p>Každý výduch a látku posuzujte zvlášť. {cards.some(c => c.id === "periodic" && c.headline.startsWith("Jednorázové měření")) &&
            "Pro plánování termínu použijte datum posledního měření, nikoliv datum vystavení protokolu. Minimální odstup není lhůta pro další měření."}</p>}
        {specific.length > 0 && !missing && <p>Pro tento kód zkontrolujte ve vyhlášce: {specific.map(link =>
          <a key={link.href + link.label} href={link.href.replace("/2026-07-01", "/2027-01-01")} target="_blank" rel="noreferrer">{link.label} </a>)}</p>}
        <details className={styles.sources}>
          <summary>Zkontrolovat a opravit odpovědi</summary>
          {records.map(r => <button key={r.index} type="button" onClick={() => edit(r.index)}>{r.title} <strong>{r.display}</strong> – Upravit</button>)}
        </details>
        <details className={styles.sources}>
          <summary>Předpisy pro rok 2027</summary>
          <a href="https://www.zakonyprolidi.cz/cs/2012-201/zneni-20270101" target="_blank" rel="noreferrer">Zákon o ochraně ovzduší, znění pro rok 2027</a>
          <a href="https://www.zakonyprolidi.cz/cs/2012-415/zneni-20270101" target="_blank" rel="noreferrer">Vyhláška č. 415/2012 Sb., znění pro rok 2027</a>
          {Array.from(refs).map(ref => <a key={ref} href={operatingHref2027(ref)} target="_blank" rel="noreferrer">{airSources[ref].label}</a>)}
        </details>
        <div className={styles.pager}>
          <button type="button" onClick={() => setSource(undefined)}>Jiný kód</button>
          <button type="button" onClick={close}>Zpět k zadání</button>
        </div>
        {contact(lines, missing)}
      </div>;
    }} />;
}
