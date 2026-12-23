import { useSyncExternalStore } from "react";

/**
 * Remembers which type of video a visitor asked about, so "Get a quote" beside a video
 * arrives at the form with that option picked. It lives in memory only and is gone on reload.
 */
let chosen = "";
const listeners = new Set<() => void>();

export function chooseService(next: string) {
  chosen = next;
  listeners.forEach((tell) => tell());
}

export function useChosenService() {
  return useSyncExternalStore(
    (tell) => {
      listeners.add(tell);
      return () => listeners.delete(tell);
    },
    () => chosen,
    () => "",
  );
}
