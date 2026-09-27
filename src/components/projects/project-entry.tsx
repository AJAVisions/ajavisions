import { Reveal } from "@/components/reveal";
import { VideoPlayer } from "@/components/video-player";
import type { Project } from "@/lib/projects";

export function ProjectEntry({ project }: { project: Project; index?: number }) {

  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-title`} className="scroll-mt-20 border-t border-line">
      <div className="container-x grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
        <Reveal className="md:col-span-4">
          <div className="flex flex-col gap-8 md:sticky md:top-28">
            <div>
              <p className="label-mono flex items-center justify-between gap-4">
                <span>{project.type}</span>
                <span>{project.year}</span>
              </p>
              <h2
                id={`${project.slug}-title`}
                className="mt-3 text-4xl font-medium leading-none tracking-[-0.045em] md:text-5xl"
              >
                {project.title}
              </h2>
            </div>
            <p className="text-pretty leading-relaxed text-muted">{project.description}</p>
            {project.results && (
              <dl className="grid grid-cols-2 gap-3">
                {project.results.map((r) => (
                  <div key={r.label} className="hover-glow rounded-2xl border border-line bg-surface p-5">
                    <dt className="sr-only">{r.label}</dt>
                    <dd className="text-3xl font-medium leading-none tracking-[-0.04em] md:text-4xl">{r.value}</dd>
                    <dd className="mt-2 text-sm text-foreground/85">{r.label}</dd>
                  </div>
                ))}
              </dl>
            )}
            <dl className="grid grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <dt className="label-mono mb-2">Made for</dt>
                <dd className="text-base">{project.client}</dd>
              </div>
              <div>
                <dt className="label-mono mb-2">What I did</dt>
                <dd>
                  <ul className="flex flex-col gap-1 text-base">
                    {project.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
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
