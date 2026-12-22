import { Video } from "@/components/video";
import { site } from "@/lib/site";

/** Appears on its own as soon as a showreel link is added in src/lib/site.ts. */
export function Showreel() {
  if (!site.showreel) return null;
  return (
    <section aria-labelledby="showreel-heading">
      <h2 id="showreel-heading" className="sr-only">
        Showreel
      </h2>
      <Video title={`${site.name} showreel`} url={site.showreel} />
    </section>
  );
}
