import { Reveal, SectionLabel } from "@/components/reveal";
import { VideoPlayer } from "@/components/video-player";
import { site } from "@/lib/site";

export function Showreel() {
  return (
    <section aria-labelledby="showreel-heading" className="container-x py-24 md:py-36">
      <Reveal className="mb-10 grid gap-8 md:mb-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel index="01">Showreel</SectionLabel>
          <h2
            id="showreel-heading"
            className="mt-6 text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] md:text-6xl"
          >
            {"A quick look at what I do."}
          </h2>
        </div>
        <p className="text-pretty leading-relaxed text-muted md:col-span-4 md:col-start-9">
          {"Some of my favourite moments from recent shoots: barbershops, boxing gyms, Friday night football and plenty more. Hit play and have a watch."}
        </p>
      </Reveal>
      <Reveal delay={120}>
        <VideoPlayer title="AJA Visions Showreel" label="Showreel 2026" url={site.showreel || undefined} />
      </Reveal>
    </section>
  );
}
