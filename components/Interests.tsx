import Image from "next/image";

import { INTERESTS, RACES } from "@/lib/profile";

export function Interests() {
  return (
    <section id="racing" aria-labelledby="racing-title" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 id="racing-title" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Beyond work
        </h2>
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {INTERESTS.map(({ title, detail }) => (
            <div key={title}>
              <dt className="font-medium text-foreground">{title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>

        {RACES.map((race) => (
          <figure key={race.title} className="mt-12">
            <figcaption className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="text-lg font-medium text-foreground">{race.title}</span>
              <span className="text-sm text-muted-foreground">{race.detail}</span>
            </figcaption>
            {/* One row: a wide photo and three portraits. On a phone the wide
                one takes the full width and the portraits sit under it. */}
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-[2.25fr_1fr_1fr_1fr]">
              {race.photos.map(({ src, alt }, i) => (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-lg bg-secondary ${
                    i === 0 ? "col-span-3 aspect-[3/2] lg:col-span-1" : "aspect-[2/3]"
                  }`}
                >
                  <Image
                    src={`/images/interests/${src}`}
                    alt={alt}
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 410px, 100vw" : "(min-width: 1024px) 182px, 33vw"}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </figure>
        ))}
      </div>
    </section>
  );
}
