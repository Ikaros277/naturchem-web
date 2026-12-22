"use client";
import {useEffect,useRef} from "react";
import { customerGuidance } from "../pruvodce/customer-guidance";
import { localizeGuidance } from "@/lib/i18n/duty-guide/guidance";
import type { Language } from "@/lib/i18n/duty-guide/air-screen";
import type { AirGoal } from "@/lib/air-calendar";
import { guidance2027 } from "../pruvodce/planning";
import { sources, sourceHref } from "../pruvodce/results";
import type {Scenario} from "./AirStartIntl";
import {OperatorPlan} from "./OperatorPlan";
import {focusGuideHeading} from "./GuideInterface";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
export default function PlanningAdviceIntl({locale,path,goal,date,label,back}:{
  locale:Language;path:Scenario;goal:AirGoal;date:string;label:string;back:()=>void
}) {
  const title=useRef<HTMLHeadingElement>(null);
  useEffect(()=>focusGuideHeading(title.current),[]);
  const source=guidance2027(path);
  if(!source) return <button onClick={back}>{locale==="en"?"Back":"Zurück"}</button>;
  const g=customerGuidance(locale,[path],localizeGuidance(locale,source));
  const en=locale==="en";
  const sourceNames: Record<string,string>=en ? {
    air:"Listed sources, Annex 2",classification:"Classification and aggregation, §§ 4a–4b",permits:"Permitting and studies, § 11",terms:"Permit content, § 12",operator:"Operator duties, § 17"
  }:{
    air:"Gelistete Quellen, Anlage 2",classification:"Einstufung und Zusammenrechnung, §§ 4a–4b",permits:"Genehmigung und Gutachten, § 11",terms:"Genehmigungsinhalt, § 12",operator:"Betreiberpflichten, § 17"
  };
  return <section className={styles.panel}>
    <h2 className={styles.question} ref={title} tabIndex={-1}>{en?"Assessment for 2027":"Prüfung für 2027"}</h2>
    <OperatorPlan locale={locale} year={2027} goal={goal} today={date} label={g.title} choices={[label]}
      answers={{stage:path==="novyZdroj"?"new":path==="zmenaZdroje"?"change":undefined}}
      cards={[{id:"situation",label:g.title,headline:g.rule,text:g.docs,items:g.duties?.map(([label,text])=>({label,text})),sources:[],state:"review"}]}
      links={g.sources.map(key=>({label:(sourceNames[key]?sourceNames[key]+" (201/2012)":sources[key].label)+" (CZ)",href:sourceHref(key,true)}))}
      advice={{title:g.answer,action:g.action,help:g.offer,button:g.contactLabel??(en?"Discuss the requirements":"Anforderungen klären"),service:"Povolení provozu zdroje"}}/>
    <h3>{en?"Conditions and documents":"Bedingungen und Unterlagen"}</h3>
    {g.rule!==g.action && <p>{g.rule}</p>}{g.duties?.map(([k,v])=><p key={k}><strong>{k}:</strong> {v}</p>)}<p>{g.docs}</p>
    <button className={styles.secondary} onClick={back}>{en?"Back":"Zurück"}</button>
  </section>;
}
