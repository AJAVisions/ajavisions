import { Reveal } from "@/components/reveal";
import { VideoPlayer } from "@/components/video-player";
import type { Project } from "@/lib/projects";

export function ProjectEntry({ project }: { project: Project; index?: number }) {
  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-title`} className="scroll-mt-20 border-t border-line">
      <div className="container-x grid gap-10 py-16 md:grid-cols-12 md:gap-12 md:py-24">
        <Reveal className="md:col-span-4">
          <div className="flex flex-col gap-8 md:sticky md:top-28">
            <div>
              <p className="label-mono">{project.type}</p>
              <h2
                id={`${project.slug}-title`}
                className="mt-3 text-balance text-4xl font-medium leading-none tracking-[-0.045em] md:text-5xl"
              >
                {project.title}
              </h2>
            </div>

            <div className="flex flex-col divide-y divide-line border-t border-line">
              {project.explanation.map((part) => (
                <div key={part.heading} className="flex flex-col gap-2 py-5">
                  <h3 className="label-mono">{part.heading}</h3>
                  <p className="text-pretty text-base leading-relaxed text-foreground/85">{part.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="md:col-span-8">
          <VideoPlayer
            title={project.title}
            label={project.title}
            url={project.videoUrl}
            poster={project.poster}
          />
        </Reveal>
      </div>
    </article>
  );
}
