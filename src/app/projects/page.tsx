import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { ProjectRow } from "@/components/projects/project-row";

export const metadata: Metadata = {
  title: "Projects",
  description: "Promotional films, social content and video campaigns by AJA Visions.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 md:px-12 md:pt-44">
      <header className="flex flex-col items-center gap-6 pb-16 text-center">
        <h1 className="text-5xl font-extralight tracking-tight md:text-7xl">Projects</h1>
        <p className="max-w-xl text-lg text-muted text-pretty">
          A selection of work for local businesses, charities and brands.
        </p>
      </header>

      {projects.map((p, i) => (
        <ProjectRow key={p.slug} project={p} index={i} />
      ))}

      <section className="flex flex-col items-center gap-8 border-t border-line py-24 text-center">
        <h2 className="text-3xl text-balance md:text-4xl">Want your business here next?</h2>
        <Link href="/contact" className="btn-outline">
          Start a project
        </Link>
      </section>
    </div>
  );
}
