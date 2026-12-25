"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { GuideOpening, type Opening } from "./GuideOpening";
import { getLocation, subscribe } from "./guide-location";
import styles from "./guide.module.css";

export const DutyGuideIntl = dynamic(() => import("./DutyGuideIntl").then(m => m.DutyGuideIntl));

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
  const snapshot = useSyncExternalStore(subscribe, getLocation, () => initialDate);
  const [Guide, setGuide] = useState<Guide | "error">();
  // Never reuse a previous year's menu, or evaluate an answer against a build date.
  const needsGuide = snapshot.length > 10 || snapshot.slice(0, 4) !== initialDate.slice(0, 4);
  useEffect(() => {
    if (!needsGuide || Guide) return;
    let cancelled = false;
    loadGuide().then(
      module => { if (!cancelled) setGuide(() => module); },
      () => { if (!cancelled) setGuide("error"); }
    );
    return () => { cancelled = true; };
  }, [needsGuide, Guide]);

  if (typeof Guide === "function") return <Guide initialDate={initialDate} />;
  if (!needsGuide) return <GuideOpening first={first} warm={warm} />;
  return <main className={styles.main}>
    <div className={styles.wrap}>
      {Guide === "error" ? <>
        <h1>Další krok se nenačetl</h1>
        <p>Vaše volby zůstaly v odkazu.</p>
        <button className={styles.option} type="button" onClick={() => window.location.reload()}>Načíst znovu</button>
        <Link prefetch={false} href="/sluzby/">Vybrat službu z přehledu</Link>
      </> : <p role="status">Načítáme průvodce…</p>}
    </div>
  </main>;
}
