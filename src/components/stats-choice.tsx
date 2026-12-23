"use client";

import { useEffect, useState } from "react";
import { OPT_OUT_KEY } from "@/lib/track";

/** Lets a visitor switch visitor statistics off for their browser. */
export function StatsChoice() {
  const [off, setOff] = useState(false);

  useEffect(() => {
    try {
      setOff(window.localStorage.getItem(OPT_OUT_KEY) === "1");
    } catch {}
  }, []);

  const toggle = () => {
    const next = !off;
    try {
      if (next) window.localStorage.setItem(OPT_OUT_KEY, "1");
      else window.localStorage.removeItem(OPT_OUT_KEY);
    } catch {}
    setOff(next);
    if (next) window.location.reload();
  };

  return (
    <p className="flex flex-wrap items-center gap-4">
      <button type="button" onClick={toggle} aria-pressed={off} className="btn btn-quiet min-h-11 px-5">
        {off ? "Turn statistics back on" : "Turn statistics off for me"}
      </button>
      <span role="status">{off ? "Statistics are off in this browser." : "Statistics are on."}</span>
    </p>
  );
}
