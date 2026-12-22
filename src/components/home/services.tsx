import { services, site } from "@/lib/site";

export function Services() {
  return (
    <section aria-labelledby="services-heading" className="bg-white text-black">
      <div className="container-x grid gap-14 py-24 md:py-36 lg:grid-cols-12">
        <h2 id="services-heading" className="display text-[clamp(3.2rem,7.4vw,7.5rem)] [font-stretch:80%] lg:col-span-6">
          Everything
          <br />
          you need to
          <br />
          show up online.
        </h2>
        <dl className="flex flex-col gap-10 lg:col-span-5 lg:col-start-8 lg:pt-2">
          {services.map((s) => (
            <div key={s.title}>
              <dt className="text-2xl font-bold tracking-tight md:text-3xl">{s.title}</dt>
              <dd className="mt-2 max-w-xl text-pretty text-lg text-[#333] md:text-xl md:leading-normal">
                {s.description}
                {s.monthly && ` From ${site.pricing.monthlyFrom} a month.`}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
