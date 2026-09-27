import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/reveal";
import { projects } from "@/lib/projects";

export function SelectedWork() {
  return (
    <section aria-labelledby="work-heading" className="container-x py-24 md:py-36">
      <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
        <div>
          <SectionLabel index="02">Recent work</SectionLabel>
          <h2 id="work-heading" className="mt-6 text-4xl font-medium tracking-[-0.04em] md:text-6xl">
            {"Things I've made lately"}
          </h2>
        </div>
        <Link href="/projects" className="btn btn-ghost self-start md:self-auto">
          See it all <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </Reveal>

      <ul className="border-t border-line">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/projects#${p.slug}`}
              className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden py-7 md:py-10"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100"
              />
              <span className="label-mono relative col-span-2 pl-0 transition-[color,padding] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:pl-4 group-hover:text-background md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative col-span-10 text-3xl font-medium tracking-[-0.04em] transition-colors duration-500 group-hover:text-background md:col-span-6 md:text-5xl">
                {p.title}
              </span>
              <span className="relative col-span-6 col-start-3 text-base text-muted transition-colors duration-500 group-hover:text-background/70 md:col-span-3 md:col-start-auto">
                {p.type}
              </span>
              <span className="relative col-span-4 flex items-center justify-end gap-4 pr-0 transition-[padding] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:pr-4 md:col-span-2">
                <span className="label-mono transition-colors duration-500 group-hover:text-background/70">{p.year}</span>
                <ArrowUpRight
                  className="size-5 text-muted transition-all duration-700 group-hover:rotate-45 group-hover:text-background"
                  aria-hidden
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
