import { Video } from "@/components/video";
import { work } from "@/lib/work";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-heading" className="container-x section scroll-mt-0">
      <h2 id="work-heading" className="heading heading-2">
        What I film
      </h2>
      <ul className="mt-14 md:mt-20">
        {work.map((w) => (
          <li key={w.title} className="border-t border-line py-10 md:py-12">
            <div className="grid gap-3 lg:grid-cols-2 lg:gap-10">
              <h3 className="heading heading-3">{w.title}</h3>
              <div className="max-w-lg">
                <p className="text-pretty">{w.text}</p>
                {w.clients.length > 0 && <p className="mt-3 text-muted">{w.clients.join(", ")}</p>}
              </div>
            </div>
            {w.videos && w.videos.length > 0 && (
              <div className="mt-10 flex flex-col gap-5 sm:flex-row">
                {w.videos.map((v) => (
                  <Video key={v.url} {...v} />
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
