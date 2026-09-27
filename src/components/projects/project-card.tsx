import type { Project } from "@/lib/projects";
import { Frame } from "@/components/frame";

const aspectClass: Record<Project["aspect"], string> = {
  wide: "aspect-[16/10]",
  tall: "aspect-[4/5]",
  square: "aspect-square",
};

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <article
      className="group break-inside-avoid animate-rise"
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-left [@media(pointer:fine)]:cursor-none"
        aria-label={`Play ${project.title} — ${project.category}, ${project.year}`}
      >
        <div className={`relative overflow-hidden rounded-sm ${aspectClass[project.aspect]}`}>
          <Frame grade={project.grade} />
          <div className="absolute inset-x-0 top-0 flex justify-between p-4 text-[10px] uppercase tracking-[0.25em] text-foreground/80">
            <span className="font-mono">{String(index + 1).padStart(2, "0")}</span>
            <span className="font-mono">{project.runtime}</span>
          </div>
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
            <p className="max-w-xs text-sm leading-relaxed text-foreground/90 text-pretty">{project.summary}</p>
          </div>
        </div>
        <div className="flex items-baseline justify-between gap-4 pt-4">
          <h2 className="font-serif text-2xl transition-all duration-500 group-hover:italic md:text-3xl">
            {project.title}
          </h2>
          <span className="shrink-0 text-[10px] uppercase tracking-[0.25em] text-muted">
            {project.category} · {project.year}
          </span>
        </div>
        <p className="pt-1 text-xs text-muted">{project.client}</p>
      </button>
    </article>
  );
}
