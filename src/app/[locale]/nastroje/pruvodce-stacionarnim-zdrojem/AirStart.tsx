"use client";

import { contactFormHref } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { useAirGuideDate } from "./AirGuidePeriod";
import { goals } from "@/lib/air-advice";
import type { AirGoal } from "@/lib/air-calendar";
import { SourceGuide } from "./SourceGuide";
import { GuideIcon, QuestionHeading, focusGuideHeading, type GuideIconName } from "./GuideInterface";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import ui from "./flow.module.css";
import css from "./plan.module.css";

const Planning = dynamic(()=>import("./Planning"),{loading:()=> <p role="status">Načítáme podmínky pro rok 2027…</p>});
const menu:[AirGoal,GuideIconName,string][] = [
  ["permit","permit","Zařazení zdroje a žádost"],
  ["dates","clock","Intervaly a ohlášení přes ISPOP"],
  ["limits","limits","Látky a podmínky porovnání"],
  ["change","activity","Příprava a první měření"],
  ["all","tune","Povolení, emise, evidence a další podmínky"]
];

export function AirStart(){
  const today=useAirGuideDate();
  const [planning,plan]=useState(false);
  const [goal,choose]=useState<AirGoal>();
  const header=useRef<HTMLHeadingElement>(null);
  const [returning,setReturning]=useState(false);
  const nextYear=planning || today.startsWith("2027");
  useEffect(()=>{
    if (returning && !goal) focusGuideHeading(header.current);
  },[goal,returning]);
  if(!today) return <p role="status">Načítáme průvodce…</p>;
  if(today<"2026-11-21"||today>"2027-12-31")return <p>Pro tento den nemáme ověřená pravidla. <a href={localizeHref(contactFormHref, "cs")}>Probrat zdroj s námi</a></p>;
  const direct = typeof window!=="undefined" && window.location.hash==="#kod" && !returning;
  const selected = goal ?? (direct?"all":undefined);
  function back(){setReturning(true);choose(undefined);plan(nextYear);}
  return <div style={{minWidth:0}}>
    {selected ? <>
      <div className={css.year}><button type="button" onClick={()=>{back();if(direct)window.history.replaceState(null,"",window.location.pathname+window.location.search);}}>Změnit zadání</button>
        <strong>{nextYear?2027:2026} – {goals[selected]}</strong>
      </div>
      {nextYear ? <Planning goal={selected} today={today} back={back} direct={direct}/> :
        <SourceGuide goal={selected} onHome={back} direct={direct}/>}
    </> : <section className={styles.panel+" "+ui.panel}>
      <QuestionHeading phase="source" title="Co potřebujete u zdroje emisí vyřešit?" headingRef={header}/>
      <div className={css.year}><strong>Rok posouzení</strong>
        {today.startsWith("2026") && <button type="button" aria-pressed={!nextYear} onClick={()=>plan(false)}>2026</button>}
        <button type="button" aria-pressed={nextYear} onClick={()=>plan(true)}>2027</button>
      </div>
      <p className={styles.hint}>{nextYear?"Limity a intervaly ověříte pro provozovaný zdroj s kódem z povolení. U nových zdrojů a změn dostanete postup pro svou situaci.":"Vyberte svůj cíl. Pokud kód zdroje neznáte, začněte popisem činnosti."}</p>
      <div className={css.menu}>{menu.map(([key,icon,hint])=>
        <button type="button" key={key} onClick={()=>choose(key)}>
          <GuideIcon name={icon}/><span>{goals[key]}<small>{hint}</small></span><GuideIcon name="arrow"/>
        </button>)}</div>
    </section>}
  </div>;
}
