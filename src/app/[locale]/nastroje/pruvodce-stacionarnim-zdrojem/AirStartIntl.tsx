"use client";

import {useState,useEffect,useRef} from "react";
import dynamic from "next/dynamic";
import { goalLabels } from "@/lib/air-advice";
import type { AirGoal } from "@/lib/air-calendar";
import type { Language } from "@/lib/i18n/duty-guide/air-screen";
import { GuideIcon, focusGuideHeading, type GuideIconName } from "./GuideInterface";
import { EmissionCheckIntl } from "./EmissionCheckIntl";
import { UnlistedGuide } from "./UnlistedGuide";
import { dutyReportIntl } from "@/lib/i18n/duty-guide/air-duty";
import { Flow } from "./AirGuideIntl";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import ui from "./flow.module.css";
import css from "./plan.module.css";

const PlanningAdvice=dynamic(()=>import("./PlanningAdviceIntl"));
const order: [AirGoal,GuideIconName][] = [["permit","permit"],["dates","clock"],["limits","limits"],["change","activity"],["all","tune"]];
export type Scenario="neznamKod"|"novyZdroj"|"zmenaZdroje"|"bezPovoleni";
type Path=Scenario|"unlisted"|"activity"|"code";
export function AirStartIntl({locale,date}:{locale:Language;date:string}) {
  const t=(en:string,de:string)=>locale==="en"?en:de;
  const [year,setYear]=useState(date.startsWith("2027")?2027:2026);
  const direct=typeof window!=="undefined" && window.location.hash==="#kod";
  const [goal,choose]=useState<AirGoal|undefined>(direct?"all":undefined);
  const [path,pick]=useState<Path|undefined>(direct?"code":undefined);
  const panel=useRef<HTMLDivElement>(null);
  const visited=useRef(false);
  useEffect(()=>{
    if(visited.current || goal)focusGuideHeading(panel.current?.querySelector("h2"));
    visited.current=true;
  },[goal,path]);
  const home=()=>{choose(undefined);pick(undefined);if(direct)window.history.replaceState(null,"",window.location.pathname+window.location.search);};
  const names=goalLabels(locale);
  const paths={
    code:year===2027?t("Existing installation with a valid permit code","Bestehende Anlage mit gültigem Genehmigungscode"):t("I know the code","Ich kenne den Code"),
    unlisted:t("Source outside Annex 2","Quelle außerhalb von Anlage 2"),
    activity:t("Find the code by activity","Code nach Tätigkeit ermitteln"),
    neznamKod:t("I do not know the classification","Einstufung unklar"),
    novyZdroj:t("New installation","Neue Anlage"),
    zmenaZdroje:t("Modification of an existing installation","Änderung einer Anlage"),
    bezPovoleni:t("Already operating without a permit","Betrieb ohne Genehmigung")
  };
  const options:Path[]=year===2026?["activity","code","unlisted"]:goal==="change"?["novyZdroj","zmenaZdroje"]:
    goal==="permit"?["neznamKod","bezPovoleni","novyZdroj","zmenaZdroje","code"]:
    ["code","neznamKod","bezPovoleni","novyZdroj","zmenaZdroje"];
  return <div ref={panel} style={{minWidth:0}}>
  {!goal?<section className={styles.panel+" "+ui.panel}>
    <h2 className={styles.question} tabIndex={-1}>{t("What do you need to check?","Was möchten Sie klären?")}</h2>
    <div className={css.year}><strong>{t("Assessment year","Bezugsjahr")}</strong>
      {(date.startsWith("2027")?[2027]:[2026,2027]).map(y=><button key={y} aria-pressed={year===y} onClick={()=>setYear(y)}>{y}</button>)}
    </div>
    <p>{t("Czech law applies. Check each installation, outlet and pollutant separately.","Es gilt tschechisches Recht. Prüfen Sie Anlage, Austrittsstelle und Stoff jeweils einzeln.")}</p>
    <div className={css.menu}>{order.map(([g,icon])=><button key={g} onClick={()=>{choose(g);if(year===2026&&(g==="dates"||g==="limits"))pick("code");}}>
      <GuideIcon name={icon}/><span>{names[g]}</span><GuideIcon name="arrow"/></button>)}</div>
  </section>:<>
    <div className={css.year}><button onClick={home}>{t("Start again","Neu starten")}</button><strong>{year} – {names[goal]}</strong></div>
    {path==="unlisted"?<UnlistedGuide locale={locale} onBack={()=>pick(undefined)} translate={cards=>dutyReportIntl(cards,locale)}/>:
    path==="activity"?<Flow locale={locale} date={date} mode="source" goal={goal} leave={()=>pick(undefined)}/>:
    path==="code"?<EmissionCheckIntl locale={locale} date={date} goal={goal} year={year} close={()=>pick(undefined)}
      unknownCode={()=>pick(year===2027?"neznamKod":"activity")}/>:
    path?<PlanningAdvice path={path} locale={locale} date={date} goal={goal} label={paths[path]} back={()=>pick(undefined)}/>:
    <section className={styles.panel+" "+ui.panel}>
      <h2 className={styles.question} tabIndex={-1}>{t("Which situation applies?","Was trifft auf Sie zu?")}</h2>
      <div className={css.menu}>{options.map(k=><button key={k} onClick={()=>pick(k)}>{paths[k]}<GuideIcon name="arrow"/></button>)}</div>
      <button className={styles.secondary} onClick={home}>{t("Back","Zurück")}</button>
    </section>}
  </>}
  </div>;
}
