"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { getLocation, subscribe } from "./guide-location";

// The opening contains no assessment. Any fragment (including a year switch)
// or a change of calendar year must use the live resolver, never the build date.
export function useGuideModule<T>(initialDate: string, load: () => Promise<T>) {
  const snapshot = useSyncExternalStore(subscribe, getLocation, () => initialDate);
  const date = snapshot.slice(0, 10);
  const hash = snapshot.slice(10);
  const needsGuide = !!hash || date.slice(0, 4) !== initialDate.slice(0, 4);
  const [engine, setEngine] = useState<T>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!needsGuide || engine) return;
    let cancelled = false;
    load().then(
      module => { if (!cancelled) setEngine(() => module); },
      () => { if (!cancelled) setFailed(true); }
    );
    return () => { cancelled = true; };
  }, [needsGuide, engine, load]);

  return { date, hash, engine, pending: needsGuide && !engine, failed };
}
