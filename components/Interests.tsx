import Image from "next/image";

const interests = [
  {
    title: "Triathlon",
    detail: "Qualified for the 2026 age-group world championship in Spain and won regional races in Peru.",
  },
  {
    title: "Endurance",
    detail: "Completed a half Ironman and a full marathon.",
  },
  {
    title: "Enduro MTB",
    detail: "Competitive enduro mountain biking on technical trails.",
  },
  {
    title: "Snowboarding",
    detail: "Off-season riding.",
  },
];

const racePhotos = [
  { id: 4, alt: "Lucas riding in the aero position during the Paracas Triathlon bike leg" },
  { id: 1, alt: "Lucas at the Paracas Triathlon finish line" },
  { id: 2, alt: "Lucas running in his wetsuit during the Paracas Triathlon" },
  { id: 3, alt: "Lucas on the Paracas Triathlon awards podium" },
];

export function Interests() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="border-b border-border">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 sm:py-20 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
        <div>
          <h2
            id="interests-title"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Beyond work
          </h2>
          <dl className="mt-5 divide-y divide-border">
            {interests.map(({ title, detail }) => (
              <div key={title} className="py-3">
                <dt className="font-medium text-foreground">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure>
          <div className="grid grid-cols-2 gap-3">
            {racePhotos.map(({ id, alt }) => (
              <Image
                key={id}
                src={`/images/interests/tri-paracas-${id}.jpg`}
                alt={alt}
                width={1200}
                height={1200}
                sizes="(min-width: 1024px) 265px, 50vw"
                className="aspect-square w-full rounded-lg bg-secondary object-cover"
              />
            ))}
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Paracas Triathlon, Peru
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
