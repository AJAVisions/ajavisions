"use client";

import { useEffect, useRef, useState } from "react";
import { LoopVideo } from "@/components/loop-video";
import { categories, pieces, type Category, type Piece } from "@/lib/work";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 translate-x-px" fill="currentColor" aria-hidden>
      <path d="M7 4.5v15l13-7.5z" />
    </svg>
  );
}

function Player({ piece, onClose }: { piece: Piece | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (piece && !dialog.open) dialog.showModal();
    if (!piece && dialog.open) dialog.close();
  }, [piece]);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={piece?.title} className="player">
      {piece && (
        <div className="flex flex-col items-end gap-3">
          <button type="button" onClick={onClose} className="btn btn-quiet min-h-11 bg-background px-5">
            Close
          </button>
          <video
            key={piece.slug}
            src={`/work/${piece.slug}.mp4`}
            poster={`/work/${piece.slug}.webp`}
            controls
            autoPlay
            playsInline
            className={`rounded-2xl bg-black ${piece.wide ? "aspect-video w-[min(92vw,70rem,140svh)]" : "aspect-[9/16] w-[min(88vw,45svh,29rem)]"}`}
          />
        </div>
      )}
    </dialog>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Category | "All">("All");
  const [playing, setPlaying] = useState<Piece | null>(null);
  const shown = pieces.filter((p) => filter === "All" || p.category === filter);
  const note = categories.find((c) => c.name === filter)?.text ?? "A few recent projects. Pick a type of work to see more like it.";

  return (
    <section id="work" aria-labelledby="work-heading" className="container-x section scroll-mt-4">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 id="work-heading" className="heading heading-2">
            Recent work
          </h2>
          <p aria-live="polite" className="mt-4 max-w-md text-pretty text-muted lg:min-h-[3.4em]">
            {note}
          </p>
        </div>
        <div role="group" aria-label="Filter the work by type" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0">
          {(["All", ...categories.map((c) => c.name)] as const).map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className="chip">
              {name}
            </button>
          ))}
        </div>
      </div>

      <ul key={filter} className="work-grid mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-14 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-10">
        {shown.map((p, i) => (
          <li key={p.slug} style={{ animationDelay: `${i * 50}ms` }} className={`card-in flex ${p.wide ? "col-span-2" : ""}`}>
            <button type="button" data-card onClick={() => setPlaying(p)} className="card group flex w-full cursor-pointer flex-col text-left">
              <span className={`card-media relative block w-full overflow-hidden rounded-2xl bg-surface ${p.wide ? "aspect-video lg:aspect-auto lg:flex-1" : "aspect-[9/16]"}`}>
                <LoopVideo slug={p.slug} trigger="hover" />
                <span className="card-play">
                  <PlayIcon />
                </span>
              </span>
              <span className="mt-4 block font-medium">{p.title}</span>
              <span className="block text-muted">{p.category}</span>
            </button>
          </li>
        ))}
      </ul>

      <Player piece={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}
