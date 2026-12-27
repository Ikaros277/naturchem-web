"use client";

import { useSyncExternalStore } from "react";

// The regional selector and the two header actions live in separate React
// subtrees. Share the selector's own link only while the selector is mounted.
// No persistence, URL rewriting, form fields or cross-tab state.
const listeners = new Set<() => void>();
let current: { href: string } | undefined;

export function shareRegionalInquiry(href: string) {
  const owner = { href };
  current = owner;
  listeners.forEach(notify => notify());
  return () => {
    if (current !== owner) return;
    current = undefined;
    listeners.forEach(notify => notify());
  };
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
}

const empty = () => undefined;
const skip = () => empty;
const snapshot = () => current?.href;

export function useRegionalInquiryLink(active: boolean) {
  return useSyncExternalStore(active ? subscribe : skip, active ? snapshot : empty, empty);
}
