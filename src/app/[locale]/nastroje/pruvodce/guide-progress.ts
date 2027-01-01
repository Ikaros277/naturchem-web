import { useEffect, useRef } from "react";
import { sendGtagEvent } from "@/lib/gtag";

// Only anonymous milestones. No fragment, choice, service name or draft text.
export function guideEvent(name: "guide_start" | "guide_step" | "guide_exit" | "guide_complete" | "guide_inquiry" | "guide_service" | "guide_refine", step?: number) {
  sendGtagEvent(name, {
    page_location: window.location.origin + window.location.pathname,
    ...(step ? { step_number: Math.min(7, step) } : {})
  });
}

export function useGuideProgress(snapshot: string, complete: boolean, valid: boolean) {
  const progress = useRef({ last: "", steps: 0, finished: false });
  useEffect(() => {
    if (!valid) return;
    const run = progress.current;
    const selected = snapshot.replace(/^#(2027\/?)?/, "");
    if (selected === run.last) return;
    if (!selected) {
      if (!run.finished && run.steps) guideEvent("guide_exit", run.steps);
      progress.current = { last: "", steps: 0, finished: false };
      return;
    }
    run.last = selected;
    if (!run.steps) guideEvent("guide_start");
    if (run.finished) return;
    run.steps++;
    if (complete) {
      run.finished = true;
      if (!window.history.state?.guideDone) {
        window.history.replaceState({ ...window.history.state, guideDone: true }, "");
        guideEvent("guide_complete", run.steps);
      }
    } else guideEvent("guide_step", run.steps);
  }, [snapshot, complete, valid]);

  useEffect(() => {
    function exit() {
      const run = progress.current;
      if (run.steps && !run.finished) guideEvent("guide_exit", run.steps);
    }
    function click(event: MouseEvent) {
      const anchor = event.target instanceof Element && event.target.closest("main a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.origin !== location.origin) return;
      if (anchor.pathname.endsWith("/kontakt/")) guideEvent("guide_inquiry");
      else if (/\/(sluzby\/|mereni-)/.test(anchor.pathname)) guideEvent("guide_service");
    }
    window.addEventListener("pagehide", exit);
    document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("pagehide", exit);
      document.removeEventListener("click", click, true);
    };
  }, []);
}
