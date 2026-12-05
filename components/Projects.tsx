import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { CardArt } from "@/components/CardArt";
import { Eyebrow } from "@/components/Eyebrow";
import { BorderBeam } from "@/components/ui/border-beam";
import type { Project } from "@/lib/profile";

// Per-accent styling. Full literal class strings so Tailwind's content scan
// picks them up. Beam colors mirror each accent's tokens in globals.css.
// Chips are solid fills: amber text on a 15% amber tint measured 1.7:1.
const ACCENTS = {
  default: {
    card: "border-border hover:shadow-[0_18px_40px_-24px_rgba(120,80,10,0.4)]",
    chip: "bg-primary text-primary-foreground",
    btn: "bg-primary text-primary-foreground",
    beam: { from: "#F1AE04", to: "#F6C44A" },
  },
  experience: {
    card: "border-experience/40 hover:shadow-[0_18px_40px_-24px_rgba(12,90,86,0.5)]",
    chip: "bg-experience text-experience-foreground",
    btn: "bg-experience text-experience-foreground",
    beam: { from: "#0F7E78", to: "#1FB8AD" },
  },
  quorum: {
    card: "border-quorum/40 hover:shadow-[0_18px_40px_-24px_rgba(77,124,254,0.5)]",
    chip: "bg-quorum text-quorum-foreground",
    btn: "bg-quorum text-quorum-foreground",
    beam: { from: "#4D7CFE", to: "#8BA6FF" },
  },
} as const;

// object-cover on the full cards: the square renders keep the product in the middle, so filling
// the frame crops only empty backdrop and shows the screen at nearly twice the
// size object-contain did.
export function ProjectImage({
  image,
  compact = false,
  featured = false,
}: {
  image: NonNullable<Project["image"]>;
  compact?: boolean;
  featured?: boolean;
}) {
  return (
    <div className={`relative h-full bg-[#11181b] ${compact ? "aspect-[16/10]" : "aspect-[16/9]"}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={featured ? "(min-width: 1024px) 560px, 90vw" : "(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"}
        className={compact ? "object-contain" : "object-cover"}
      />
    </div>
  );
}

// The card used for products and case studies, on the home page and at the top
// of /projects. Only a true flagship (project.flagship) gets the badge +
// border-beam; any other card shows its `status` in the same chip slot.
export function ProjectCard({ project }: { project: Project }) {
  const accent = ACCENTS[project.accent ?? "default"];
  const chip = project.flagship ? "Flagship" : project.status;
  const featured = project.featured;
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-lg border bg-card transition-shadow ${accent.card} ${
        featured ? "sm:col-span-2 lg:col-span-3 lg:flex-row" : ""
      }`}
    >
      <div className={`border-b border-border ${featured ? "lg:w-[58%] lg:shrink-0 lg:border-b-0 lg:border-r" : ""}`}>
        {project.image ? (
          <ProjectImage image={project.image} featured={featured} />
        ) : project.art ? (
          <CardArt art={project.art} className={`aspect-[16/9] ${featured ? "lg:h-full" : ""}`} />
        ) : (
          <div className="aspect-[16/9] w-full bg-secondary" />
        )}
      </div>

      <div className={`flex h-full flex-col ${featured ? "p-6 lg:p-8" : "p-4"}`}>
        <div className="flex items-start justify-between gap-2">
          <h3
            translate="no"
            className={`font-semibold leading-snug text-foreground ${featured ? "text-2xl tracking-tight" : "text-base"}`}
          >
            {project.name}
          </h3>
          {chip ? (
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                project.flagship ? accent.chip : "border border-border bg-secondary text-foreground/80"
              }`}
            >
              {chip}
            </span>
          ) : null}
        </div>
        {project.context ? (
          <p className="mt-0.5 font-mono text-xs text-muted-foreground">{project.context}</p>
        ) : null}
        <p
          className={`mt-2 font-medium leading-snug text-foreground/90 ${featured ? "text-lg" : "text-sm"}`}
        >
          {project.tagline}
        </p>
        {/* Clamp only when a page holds the rest; otherwise this is all there is. */}
        <p
          className={`mt-1.5 leading-relaxed text-muted-foreground ${featured ? "text-sm" : "text-[13px]"} ${
            project.page ? "line-clamp-3" : ""
          }`}
        >
          {project.description}
        </p>
        {project.page || project.live || project.repo ? (
          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            {project.page ? (
              <a
                href={project.page}
                className={`inline-flex items-center justify-center gap-1 rounded-md px-3 py-2 text-xs font-medium transition-opacity hover:opacity-90 ${accent.btn}`}
              >
                See how it works
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Open {project.context?.endsWith(".qori.land") ? project.context : "it"}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              >
                GitHub
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Only the flagship gets the slow beam tracing the card border. */}
      {project.flagship ? (
        <BorderBeam
          size={60}
          duration={9}
          className="opacity-90"
          colorFrom={accent.beam.from}
          colorTo={accent.beam.to}
        />
      ) : null}
    </article>
  );
}

// One section of cards. The home page renders it twice (products, then case
// studies); copy comes from SECTIONS in lib/profile.ts.
export function Projects({
  id,
  items,
  copy,
  showAllLink = false,
  tinted = false,
}: {
  id: string;
  items: Project[];
  copy: { eyebrow: string; title: string; intro: string };
  showAllLink?: boolean;
  tinted?: boolean;
}) {
  return (
    <section id={id} className={`border-b border-border ${tinted ? "bg-secondary/60" : ""}`}>
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 className="mt-6 max-w-2xl text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">{copy.intro}</p>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        {showAllLink ? (
          <div className="mt-6 flex justify-center">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              See all work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
