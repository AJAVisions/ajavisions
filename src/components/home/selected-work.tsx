import Link from "next/link";
import { featuredProjects } from "@/lib/projects";
import { Frame } from "@/components/frame";

export function SelectedWork() {
  return (
    <section aria-labelledby="selected-heading" className="px-5 py-24 md:px-10 md:py-36">
      <div className="flex items-end justify-between border-b border-line pb-6">
        <h2 id="selected-heading" className="font-serif text-5xl md:text-7xl">
          Selected <em className="text-muted">reels</em>
        </h2>
        <Link href="/projects" className="text-xs uppercase tracking-[0.3em] text-muted transition-colors hover:text-foreground">
          All work ({"→"})
        </Link>
      </div>

      <ol className="mt-4">
        {featuredProjects.map((p, i) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/projects?play=${p.slug}`}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 py-6 md:grid-cols-[4rem_1fr_12rem_8rem] md:gap-8 md:py-8"
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-3xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 group-hover:italic md:text-6xl">
                {p.title}
              </span>
              <span className="hidden text-xs uppercase tracking-[0.25em] text-muted md:block">{p.category}</span>
              <span className="text-right font-mono text-xs text-muted">{p.year}</span>

              <span
                aria-hidden
                className="pointer-events-none absolute right-[18%] top-1/2 z-10 hidden aspect-video w-72 -translate-y-1/2 scale-90 overflow-hidden rounded-sm opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100 lg:block"
              >
                <Frame grade={p.grade} animated />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
