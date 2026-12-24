import { useSyncExternalStore } from "react";

/**
 * Which video the page takes its background colours from. The video strip sets it; every copy of the
 * background (see components/wash.tsx) follows. It lives in memory only: nothing is stored in the browser.
 */
let current = 0;
const listeners = new Set<() => void>();

export function showWash(index: number) {
  if (index === current) return;
  current = index;
  listeners.forEach((tell) => tell());
}

function subscribe(tell: () => void) {
  listeners.add(tell);
  return () => {
    listeners.delete(tell);
  };
}

export function useWash() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => 0,
  );
}
