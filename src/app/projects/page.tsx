import type { Metadata } from "next";
import { ProjectEntry } from "@/components/projects/project-entry";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Promotional films, event montages and social content by AJA Visions.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container-x pb-16 pt-32 md:pb-24 md:pt-44">
        <p className="label-mono animate-fade">{"Some of the things I've filmed"}</p>
        <h1 className="mt-6 text-[clamp(3.5rem,14vw,14rem)] font-medium leading-[0.85] tracking-[-0.065em]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="block animate-rise [animation-delay:100ms]">Work</span>
          </span>
        </h1>
        <div className="mt-10 grid animate-fade gap-8 border-t border-line pt-6 [animation-delay:500ms] md:grid-cols-12">
          <p className="text-pretty text-lg leading-relaxed text-muted md:col-span-5">
            {"Every one of these started with a simple chat. If something here gives you an idea for your own business, I'd love to hear it."}
          </p>
          <nav aria-label="Jump to project" className="md:col-span-5 md:col-start-8">
            <ul className="flex flex-col">
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <a
                    href={`#${p.slug}`}
                    className="group flex items-baseline justify-between border-b border-line py-2.5 text-base transition-colors hover:text-foreground"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="label-mono">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-muted transition-colors group-hover:text-foreground">{p.title}</span>
                    </span>
                    <span className="label-mono">{p.type}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="flex flex-col">
        {projects.map((p, i) => (
          <ProjectEntry key={p.slug} project={p} index={i} />
        ))}
      </div>
    </>
  );
}
