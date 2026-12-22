"use client";
import {customerGuidance} from "../pruvodce/customer-guidance";

import { useState,useRef,useEffect } from "react";
import { operatingReport2027, type AirCase } from "@/lib/air-operator-rules";
import type { AirGoal } from "@/lib/air-calendar";
import { decreeReferencesFor } from "@/lib/air-decree-crosswalk";
import { guidance2027 } from "../pruvodce/planning";
import { sources, sourceHref } from "../pruvodce/results";
import { OperatorPlan } from "./OperatorPlan";
import { AirDutyWizard, PermitCodeEntry } from "./AirDutyWizard";
import { focusGuideHeading, GuideIcon, QuestionHeading } from "./GuideInterface";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import ui from "./flow.module.css";
import css from "./plan.module.css";

const paths = {
  code:"Mám kód z platného povolení, zdroj je v provozu",
  neznamKod:"Zařazení zdroje zatím neznám",
  bezPovoleni:"Zařízení už běží bez povolení",
  novyZdroj:"Chystám nové zařízení",
  zmenaZdroje:"Měním stávající zdroj",
};
type Path = keyof typeof paths;

export default function Planning({goal,today,back,direct}:{goal:AirGoal;today:string;back:()=>void;direct:boolean}) {
  const [path,pick]=useState<Path|undefined>(direct?"code":undefined);
  const [input,select]=useState<AirCase>();
  const panel=useRef<HTMLElement>(null);
  useEffect(()=>{focusGuideHeading(panel.current?.querySelector("h2"));},[path,input]);
  if(input) return <AirDutyWizard input={input} goal={goal} onBack={()=>select(undefined)} onRestart={back}
    initial={{stage:"running",permitPresence:"yes"}}
    operatingResult={(answers,records,edit)=>{
      const cards=operatingReport2027(input,answers,"2027-01-01");
      const ref=decreeReferencesFor(input.code);
      const specific=answers.operatingScope==="single" && answers.permit==="standard";
      const links=specific?ref.links.filter(l=>l.label.startsWith("Příloha č.")).map(l=>({...l,href:l.href.replace("/2026-07-01","/2027-01-01")})):[];
      return <>
        <QuestionHeading phase="result" title={"Zdroj "+input.code+" v roce 2027"} hint={input.label}/>
        <OperatorPlan goal={goal} year={2027} code={input.code} label={"Kód "+input.code+" – "+input.label}
          today={today} cards={cards} answers={answers} choices={records.map(r=>r.title+" "+r.display)}
          links={links} caution={specific?ref.caution:undefined}/>
        {cards.map(c=><details key={c.id} className={ui.detail} data-state={c.state}>
          <summary><span className={ui.detailLabel}><span>{c.label} – {c.state==="rule"?"výchozí pravidlo":c.state==="permit"?"podle povolení":"k ověření"}</span><strong>{c.headline}</strong></span><GuideIcon name="chevron"/></summary>
          <div className={ui.detailBody}><p>{c.text}</p>
            {c.items?.map(i=><p key={i.label}><strong>{i.label}:</strong> {i.text}</p>)}
            {c.scopes?.map(s=><p key={s.id}><strong>{s.substance}: {s.limit}</strong> {s.appliesTo} {s.method} {s.detail}</p>)}
          </div>
        </details>)}
        <details className={ui.reportEditor}><summary className={ui.editButton}>Upravit odpovědi</summary>
          {records.map(r=><button type="button" className={css.choice} key={r.index} onClick={()=>edit(r.index)}>{r.title} {r.display}</button>)}
        </details>
        <div className={styles.actions}><button type="button" className={styles.secondary} onClick={()=>select(undefined)}>Změnit kód</button>
        <button type="button" className={styles.secondary} onClick={back}>Posoudit jiný zdroj</button></div>
      </>;
    }}/>;
  if(path==="code") return <PermitCodeEntry operating onUnknown={()=>pick('neznamKod')} onBack={()=>pick(undefined)} onSelect={source=>select({...source,operation2027:true})}/>;
  const raw=path?guidance2027(path):undefined;
  const g=path && raw?customerGuidance("cs",[path],raw):undefined;
  const order:Path[]=goal==="change"?["novyZdroj","zmenaZdroje"]:goal==="permit"?
    ["neznamKod","bezPovoleni","novyZdroj","zmenaZdroje","code"]:["code","neznamKod","bezPovoleni","novyZdroj","zmenaZdroje"];
  return <section ref={panel} className={styles.panel+" "+ui.panel}>
    {g && path ? <>
      <QuestionHeading phase="result" title={g.answer===g.title?"Posouzení pro rok 2027":g.title}/>
      <OperatorPlan year={2027} today={today} label={g.title} goal={goal} answers={{stage:path==="novyZdroj"?"new":path==="zmenaZdroje"?"change":undefined}} choices={[paths[path]]}
        links={g.sources.map(key=>({label:sources[key].label,href:sourceHref(key,true)}))}
        cards={[{id:"situation",label:g.title,headline:g.rule,text:"Podklady: "+g.docs,items:g.duties?.map(([label,text])=>({label,text})),sources:[],state:"review"}]}
        advice={{title:g.answer,action:g.action,help:g.offer,button:g.contactLabel??"Probrat podklady",service:"Povolení provozu zdroje"}}/>
      <h3>Podmínky a podklady</h3>{g.rule!==g.action && <p>{g.rule}</p>}
      {g.duties?.map(([title,text])=><p key={title}><strong>{title}:</strong> {text}</p>)}<p>{g.docs}</p>
    </>:<>
      <QuestionHeading phase="source" title="V jaké situaci jste?" hint="Pro posouzení konkrétního limitu nebo intervalu použijte kód z platného povolení."/>
      <div className={css.menu}>{order.map(k=><button type="button" key={k} onClick={()=>pick(k)}>{paths[k]}<GuideIcon name="arrow"/></button>)}</div>
    </>}
    <button type="button" className={styles.secondary} onClick={()=>path?pick(undefined):back()}>Zpět</button>
  </section>;
}
