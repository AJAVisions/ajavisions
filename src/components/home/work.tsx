"use client";

import { useEffect, useRef, useState } from "react";
import { Video } from "@/components/video";
import { work } from "@/lib/work";

export function Work() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(-1);

  // Phones have no pointer, so the row in the middle of the screen lights up instead.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const rows = Array.from(list.current?.querySelectorAll(".row") ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = rows.indexOf(e.target);
          setActive((a) => (e.isIntersecting ? i : a === i ? -1 : a));
        }
      },
      { rootMargin: "-46% 0px -46% 0px" },
    );
    rows.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" aria-labelledby="work-heading" className="section">
      <h2 id="work-heading" className="heading heading-2 container-x">
        What I film
      </h2>
      <ul ref={list} className="mt-12 border-b border-line md:mt-16">
        {work.map((w, i) => (
          <li key={w.title} className="border-t border-line">
            <div
              className="row"
              data-on={i === active}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(-1)}
            >
              <div className="container-x grid gap-4 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center lg:gap-10 xl:grid-cols-[minmax(0,1fr)_25rem]">
                <h3 className="row-title heading heading-1 whitespace-nowrap">{w.title}</h3>
                <div className="max-w-lg">
                  <p className="row-text text-pretty">{w.text}</p>
                  {w.clients.length > 0 && <p className="row-clients mt-3">{w.clients.join(", ")}</p>}
                </div>
              </div>
            </div>
            {w.videos && w.videos.length > 0 && (
              <div className="container-x flex flex-col gap-5 pb-16 pt-2 sm:flex-row md:pb-24">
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
