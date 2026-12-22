"use client";

import { useState, type ReactNode } from "react";
import { GuidePdf } from "@/components/GuidePdf";
import { operatingReport2027, type AirCase } from "@/lib/air-operator-rules";
import { airSources, operatingHref2027 } from "@/lib/air-regulation-sources";
import { decreeReferencesFor } from "@/lib/air-decree-crosswalk";
import { results } from "./journey";
import { AirDutyWizard, PermitCodeEntry } from "../pruvodce-stacionarnim-zdrojem/AirDutyWizard";
import styles from "./guide.module.css";

export default function OperatingCheck({ close, contact, intervalFirst }: {
  close: () => void;
  contact: (lines: string[], missing: boolean, help: string) => ReactNode;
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
      const scope = answers.operatingScope;
      const missing = scope === "missing" || answers.permit === "missing";
      const lines = ["Kód zdroje: " + source.code, ...records.map(r => r.title + " " + r.display)];
      if (intervalFirst) cards.sort((a,b) => Number(b.id === "periodic") - Number(a.id === "periodic"));
      const stateLabel = (card: typeof cards[number]) =>
        card.label + " / " + (card.state === "review" ? "K ověření" : card.state === "permit" ? "Podle povolení" : "Výchozí pravidlo");
      const periodic = cards.some(c => c.id === "periodic" && c.headline.startsWith("Jednorázové měření"));
      const step = missing ? results.bezPovoleni.action :
        scope === "change" ? "Zapište si datum spuštění nebo změny zařízení. Hned ověřte, zda musíte zajistit první měření a do kdy." :
        scope === "multiple" ? "Sepište zařízení, která jsou v provozu společně, a vyznačte, kam odvádějí spaliny nebo odpadní plyn." :
        scope !== "single" ? "Najděte v povolení popis technologie a porovnejte jej s tím, co dnes provozujete. Označte nejasnosti v zařazení zdroje." :
        cards.every(c => c.state === "review") ? "Připravte část rozhodnutí, která popisuje Váš zdroj a podmínky jeho provozu. Z těchto odpovědí nelze spolehlivě určit konkrétní hodnoty." :
        intervalFirst && periodic ? "Najděte v posledním protokolu den měření. Podle četnosti uvedené níže a podmínek povolení naplánujte další měření." :
        intervalFirst ? "V povolení vyhledejte, jak máte emise zjišťovat. Podle toho ověřte, zda máte objednat jednorázové měření." :
        "Vyhledejte v povolení konkrétní výduch a látku. Při porovnání s protokolem ověřte, že se shodují jednotky a vztažné podmínky.";
      const help = missing ? results.bezPovoleni.offer :
        scope === "change" ? "Prověříme, zda se na Vás vztahuje povinnost prvního měření, a navrhneme jeho rozsah a termín." :
        scope !== "single" ? "Podle popisu zařízení a odtahů prověříme zařazení zdrojů a vysvětlíme, které podmínky se na ně vztahují." :
        "Porovnáme podmínky Vašeho povolení s předpisy a posledním protokolem. Navrhneme rozsah měření a vhodný termín.";
      const note = missing ? results.bezPovoleni.rule :
        "Každý výduch a látku posuzujte zvlášť." + (periodic ?
          " Termín plánujte podle dne měření. Datum vystavení protokolu se může lišit. Minimální odstup není lhůta pro další měření." : "");
      const links = [
        { href: "https://www.zakonyprolidi.cz/cs/2012-201/zneni-20270101", label: "Zákon o ochraně ovzduší, znění pro rok 2027" },
        { href: "https://www.zakonyprolidi.cz/cs/2012-415/zneni-20270101", label: "Vyhláška č. 415/2012 Sb., znění pro rok 2027" },
        ...Array.from(refs, ref => ({ href: operatingHref2027(ref), label: airSources[ref].label }))
      ];
      return <div className={styles.operating}>
        <h2 tabIndex={-1}>Kód {source.code} pro rok 2027</h2>
        <p>{source.label}</p>
        <p><strong>{step}</strong></p>
        <p>{note}</p>
        {reference.caution && <p><strong>{reference.caution}</strong></p>}
        <div className={styles.readout}>
          {cards.map(card => <article key={card.id} data-state={card.state}>
            <span className={styles.kicker}>{stateLabel(card)}</span>
            <h3>{card.headline}</h3>
            <p>{card.text}</p>
            {card.items?.map(item => <p key={item.label}><strong>{item.label}:</strong> {item.text}</p>)}
            {card.scopes?.map(scope => <p key={scope.id}><strong>{scope.substance}: {scope.limit}</strong> {scope.appliesTo} {scope.method} {scope.detail}</p>)}
          </article>)}
        </div>
        {specific.length > 0 && !missing && <p>Pro tento kód zkontrolujte ve vyhlášce: {specific.map(link =>
          <a key={link.href + link.label} href={link.href.replace("/2026-07-01", "/2027-01-01")} target="_blank" rel="noreferrer">{link.label} </a>)}</p>}
        <details className={styles.sources}>
          <summary>Zkontrolovat a opravit odpovědi</summary>
          {records.map(r => <button key={r.index} type="button" onClick={() => edit(r.index)}>{r.title} <strong>{r.display}</strong> – Upravit</button>)}
        </details>
        <details className={styles.sources}>
          <summary>Předpisy pro rok 2027</summary>
          {links.map(link => <a key={link.href + link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
        </details>
        <div className={styles.pager}>
          <button type="button" onClick={() => setSource(undefined)}>Jiný kód</button>
          <button type="button" onClick={close}>Zpět k zadání</button>
        </div>
        {contact(lines, missing, help)}
        <GuidePdf report={{
          locale: "cs", period: "Rok 2027", title: "Kód " + source.code, answer: source.label,
          lead: step, ruleLabel: "Co pro Vás platí",
          rule: [note, reference.caution].filter(Boolean).join(" "), choices: lines,
          sections: [...cards.flatMap((card): [string, string][] => [
            [stateLabel(card), card.headline + "\n" + card.text],
            ...(card.items ?? []).map((item): [string, string] => [item.label, item.text]),
            ...(card.scopes ?? []).map((scope): [string, string] => [
              scope.substance + ": " + scope.limit, [scope.appliesTo, scope.method, scope.detail].filter(Boolean).join(" ")
            ])
          ]), ["S čím Vám pomůžeme", help]],
          links: missing ? links : [...links, ...specific.map(link => ({
            label: link.label, href: link.href.replace("/2026-07-01", "/2027-01-01")
          }))]
        }} />
      </div>;
    }} />;
}
