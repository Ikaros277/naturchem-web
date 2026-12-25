"use client";

import Link from "next/link";
import { useGuideModule } from "./use-guide-module";
import { GuideOpening, type Opening } from "./GuideOpening";
import styles from "./guide.module.css";

type Guide = typeof import("./DutyGuide").DutyGuide;
let pending: Promise<Guide> | undefined;
function loadGuide() {
  pending ??= import("./DutyGuide").then(m => m.DutyGuide).catch(error => {
    pending = undefined;
    throw error;
  });
  return pending;
}
function warm() {
  // A speculative load must not prevent a later retry on a real choice.
  void loadGuide().catch(() => {});
}

export function DutyGuide({ initialDate, first }: { initialDate: string; first: Opening }) {
  const { engine: Guide, pending, failed } = useGuideModule(initialDate, loadGuide);
  if (Guide) return <Guide initialDate={initialDate} />;
  if (!pending) return <GuideOpening first={first} warm={warm} />;
  return <main className={styles.main}>
    <div className={styles.wrap}>
      {failed ? <>
        <h1>Další krok se nenačetl</h1>
        <p>Vaše volby zůstaly v odkazu.</p>
        <button className={styles.option} type="button" onClick={() => window.location.reload()}>Načíst znovu</button>
        <Link prefetch={false} href="/sluzby/">Vybrat službu z přehledu</Link>
      </> : <p role="status">Načítáme průvodce…</p>}
    </div>
  </main>;
}
