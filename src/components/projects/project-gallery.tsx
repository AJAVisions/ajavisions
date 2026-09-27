"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, type Category, type Project } from "@/lib/projects";
import { ProjectCard } from "./project-card";
import { ProjectLightbox } from "./project-lightbox";

type Filter = "All" | Category;

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<Filter>("All");
  const cursorRef = useRef<HTMLDivElement>(null);

  const activeSlug = searchParams.get("play");
  const active = projects.find((p) => p.slug === activeSlug) ?? null;

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const counts = (c: Filter) => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);

  const open = (slug: string) => router.push(`/projects?play=${slug}`, { scroll: false });
  const close = () => router.push("/projects", { scroll: false });

  const moveCursor = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !cursorRef.current) return;
    cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };

  return (
    <>
      <div role="toolbar" aria-label="Filter projects" className="flex flex-wrap gap-2 py-8">
        {(["All", ...categories] as Filter[]).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition-colors duration-500 ${
              filter === c
                ? "border-foreground bg-foreground text-background"
                : "border-line text-muted hover:border-foreground/40 hover:text-foreground"
            }`}
          >
            {c}
            <sup className="ml-1 font-mono text-[9px] opacity-60">{counts(c)}</sup>
          </button>
        ))}
      </div>

      <div
        className="group/grid relative columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5"
        onPointerMove={moveCursor}
      >
        {visible.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} onOpen={() => open(p.slug)} />
        ))}
      </div>

      <div
        ref={cursorRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-50 hidden opacity-0 transition-opacity duration-300 [@media(pointer:fine)]:block [.group\/grid:has(article:hover)~&]:opacity-100"
      >
        <div className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground px-5 py-5 text-[10px] font-medium uppercase tracking-[0.25em] text-background">
          Play
        </div>
      </div>

      {active && <ProjectLightbox project={active} onClose={close} />}
    </>
  );
}
