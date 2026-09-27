import type { Project } from "@/lib/projects";
import { VideoPlayer } from "@/components/video-player";

export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="border-t border-line py-16 md:py-24"
    >
      <div className={`flex flex-col gap-10 md:items-center md:gap-16 ${reversed ? "md:flex-row-reverse" : "md:flex-row"}`}>
        <div className="md:w-3/5">
          <VideoPlayer title={project.title} url={project.videoUrl} poster={project.poster} />
        </div>
        <div className="flex flex-col gap-5 md:w-2/5">
          <p className="text-sm text-muted">
            {String(index + 1).padStart(2, "0")} &middot; {project.type}
          </p>
          <h2
            id={`${project.slug}-title`}
            className="text-4xl font-light underline decoration-1 underline-offset-[12px] md:text-5xl"
          >
            {project.title}
          </h2>
          <p className="text-lg leading-relaxed text-muted text-pretty">{project.description}</p>
        </div>
      </div>
    </article>
  );
}
