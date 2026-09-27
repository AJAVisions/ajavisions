import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Music videos, commercials, weddings, documentaries and events filmed by AJA Visions.",
};

export default function ProjectsPage() {
  return (
    <div className="px-5 pb-24 pt-36 md:px-10 md:pt-44">
      <header className="flex flex-col gap-8 border-b border-line pb-10 md:flex-row md:items-end md:justify-between">
        <h1 className="font-serif text-[clamp(4rem,12vw,11rem)] leading-[0.85] tracking-[-0.02em] animate-rise">
          The <em className="text-accent">work</em>
        </h1>
        <p className="max-w-sm text-sm leading-relaxed text-muted animate-rise [animation-delay:200ms]">
          {`${projects.length} films across music, brands, love stories and real lives. Select any frame to play.`}
        </p>
      </header>
      <Suspense>
        <ProjectGallery projects={projects} />
      </Suspense>
    </div>
  );
}
