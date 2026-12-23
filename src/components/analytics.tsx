"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ANALYTICS_HOST, ANALYTICS_KEY, hasOptedOut, setClient, track } from "@/lib/track";

/**
 * Loads PostHog only when a key is set, and only for visitors who have not opted out
 * or asked not to be tracked in their browser. It keeps everything in memory: no cookies, no recordings.
 */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!ANALYTICS_KEY || hasOptedOut()) return;
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.doNotTrack === "1" || nav.globalPrivacyControl) return;
    let cancelled = false;
    import("posthog-js").then(({ default: posthog }) => {
      if (cancelled) return;
      posthog.init(ANALYTICS_KEY, {
        api_host: ANALYTICS_HOST,
        persistence: "memory",
        person_profiles: "never",
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: false,
        disable_session_recording: true,
        disable_surveys: true,
        disable_external_dependency_loading: true,
      });
      setClient(posthog);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    track("$pageview", { path: pathname });
  }, [pathname]);

  return null;
}
