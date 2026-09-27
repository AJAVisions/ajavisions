"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "@/lib/projects";
import { Frame } from "@/components/frame";
import { Timecode } from "@/components/timecode";

function Player({ project }: { project: Project }) {
  const url = project.videoUrl;
  if (url && /\.(mp4|webm|mov)(\?|$)/i.test(url)) {
    return <video src={url} controls autoPlay playsInline className="absolute inset-0 size-full bg-black object-contain" />;
  }
  if (url) {
    return (
      <iframe
        src={url}
        title={project.title}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    );
  }
  return (
    <>
      <Frame grade={project.grade} animated />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
        <p className="font-serif text-4xl italic md:text-6xl">{project.title}</p>
        <p className="text-[10px] uppercase tracking-[0.35em] text-foreground/70">Footage coming soon</p>
      </div>
      <div className="absolute bottom-4 right-4 text-[10px] text-foreground/70">
        <Timecode />
      </div>
    </>
  );
}

export function ProjectLightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const details = [
    ["Client", project.client],
    ["Role", project.role],
    ["Discipline", project.category],
    ["Year", String(project.year)],
    ["Runtime", project.runtime],
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-background/95 p-0 text-foreground backdrop:bg-black/80 backdrop:backdrop-blur-sm open:animate-fade"
    >
      <div className="flex min-h-full flex-col gap-8 px-5 py-6 md:px-10 md:py-8">
        <div className="flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-[0.35em] text-muted">Now playing</p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted transition-colors hover:text-foreground"
          >
            Close <X className="size-4" aria-hidden />
          </button>
        </div>

        <div className="relative mx-auto aspect-video w-full max-w-6xl overflow-hidden rounded-sm animate-rise">
          <Player project={project} />
        </div>

        <div className="mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 id="lightbox-title" className="font-serif text-5xl leading-none md:text-6xl">
              {project.title}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted text-pretty">{project.summary}</p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-5">
            {details.map(([k, v]) => (
              <div key={k} className="border-t border-line pt-3">
                <dt className="text-[10px] uppercase tracking-[0.25em] text-muted">{k}</dt>
                <dd className="mt-1 text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </dialog>
  );
}
