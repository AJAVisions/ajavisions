import { Reveal, SectionLabel } from "@/components/reveal";
import { ProjectEntry } from "@/components/projects/project-entry";
import { projects } from "@/lib/projects";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 pt-24 md:pt-36">
      <Reveal className="container-x mb-12 grid gap-10 md:mb-16 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-6">
          <SectionLabel index="01">My work</SectionLabel>
          <h2 id="work-heading" className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">
            {"Brands I've helped grow"}
          </h2>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted">
            {"Three local businesses, three different goals, and one aim: getting them noticed online. Yours could be next."}
          </p>
        </div>

        <nav aria-label="Jump to a project" className="md:col-span-5 md:col-start-8">
          <ul className="flex flex-col border-t border-line">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <a
                  href={`#${p.slug}`}
                  className="group flex min-h-12 items-center justify-between gap-4 border-b border-line py-3 text-lg"
                >
                  <span className="flex items-baseline gap-4 whitespace-nowrap">
                    <span className="label-mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-muted transition-colors group-hover:text-foreground">{p.title}</span>
                  </span>
                  <span className="label-mono hidden whitespace-nowrap sm:inline">{p.type}</span>
                  <span aria-hidden className="text-muted transition-transform group-hover:translate-y-0.5 group-hover:text-foreground sm:hidden">
                    {"↓"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Reveal>

      <div className="flex flex-col">
        {projects.map((p, i) => (
          <ProjectEntry key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
