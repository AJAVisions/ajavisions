"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

const Map = dynamic(() => import("./coverage-map-inner"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-surface" />,
});

export function CoverageMap() {
  const { region, base, radiusMiles, places } = site.coverage;

  return (
    <section aria-labelledby="coverage-heading" className="hover-glow overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative isolate h-[26rem] md:h-[34rem]">
        <Map />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[450] bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,10,10,0.85)_100%)]"
        />
        <span className="pointer-events-none absolute right-4 top-4 z-[460] rounded-full border border-line bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] backdrop-blur">
          {`${radiusMiles} mile radius`}
        </span>
      </div>
      <div className="flex flex-col gap-4 border-t border-line p-6 md:p-8">
        <div className="flex items-center gap-3">
          <MapPin className="size-5 shrink-0" aria-hidden />
          <h2 id="coverage-heading" className="text-xl font-medium tracking-[-0.02em] md:text-2xl">
            {`Covering ${region}`}
          </h2>
        </div>
        <p className="text-pretty text-base leading-relaxed text-foreground/85">
          {`Based in ${base} and travelling around ${radiusMiles} miles as standard. Further afield? Just ask.`}
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Areas covered">
          {places.map((p) => (
            <li key={p.name} className="rounded-full border border-line px-3 py-1 text-sm">
              {p.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
