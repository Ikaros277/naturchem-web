import type { ReactNode, Ref } from "react";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import ui from "./flow.module.css";

const paths = {
  activity: <><path d="M3 20h18M5 20V9l5 3V9l5 3V5h4v15"/><path d="M8 16h1m3 0h1m3 0h1"/></>,
  permit: <><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 12h6m-6 4h6"/></>,
  branch: <><path d="M5 5v9a4 4 0 0 0 4 4h9M5 10h9a4 4 0 0 0 4-4"/><path d="m15 15 3 3-3 3M15 3l3 3 3-3"/></>,
  meter: <><path d="M4 17a8 8 0 1 1 16 0v2H4z"/><path d="m12 15 4-4m-8 5h.01m7 0h.01"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  chevron: <path d="m7 10 5 5 5-5"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
  shield: <><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="m9 12 2 2 4-4"/></>,
  clock: <><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></>,
  limits: <path d="M4 19h16M6 15v-4m4 4V7m4 8v-4m4 4V5M4 9h16"/>,
  tune: <><path d="M4 7h16M4 17h16"/><path d="M9 4v6m6 4v6"/></>
} satisfies Record<string, ReactNode>;

export type GuideIconName = keyof typeof paths;
export type GuidePhase = "source" | "conditions" | "result";

export function GuideIcon({ name, className }: { name: GuideIconName; className?: string }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="24" height="24" className={className}
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

const phases = [
  ["source", "Výběr zdroje"], ["conditions", "Podmínky"], ["result", "Výsledek"]
] as const;

export function GuideProgress({ phase }: { phase: GuidePhase }) {
  const current = phases.findIndex(([value]) => value === phase);
  return <ol className={ui.progress} aria-label="Fáze průvodce">{phases.map(([value, label], index) =>
    <li key={value} aria-current={value === phase ? "step" : undefined} data-complete={index < current || undefined}>
      <span aria-hidden="true" className={ui.progressNumber}>{index < current ? <GuideIcon name="check" /> : index + 1}</span>
      {label}
    </li>)}</ol>;
}

export function QuestionHeading({ phase, caption, title, hint, id, hintId, headingRef, children }: {
  phase: GuidePhase;
  caption?: string;
  title: string;
  hint?: string;
  id?: string;
  hintId?: string;
  headingRef?: Ref<HTMLHeadingElement>;
  children?: ReactNode;
}) {
  return <>
    <GuideProgress phase={phase} />
    <header className={ui.questionHeader}>
      {caption && <p className={ui.overline}>{caption}</p>}
      <h2 id={id} className={styles.question} tabIndex={-1} ref={headingRef}>{title}</h2>
      {hint && <p className={styles.hint} id={hintId}>{hint}</p>}
      {children}
    </header>
  </>;
}

export function focusGuideHeading(heading: HTMLHeadingElement | null | undefined) {
  if (!heading) return;
  heading.focus({ preventScroll: true });
  const panel = heading.closest("section");
  if (panel) {
    const top = panel.getBoundingClientRect().top;
    const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const anchor = scrollPadding + (Number.parseFloat(getComputedStyle(panel).scrollMarginTop) || 0);
    if (Math.abs(top - anchor) > 18) panel.scrollIntoView({ block: "start", behavior: "instant" });
  }
}
