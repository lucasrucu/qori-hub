import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { CardArt } from "@/components/CardArt";
import { Eyebrow } from "@/components/Eyebrow";
import { Stagger } from "@/components/Stagger";
import { pictureName, projectHref, type Project } from "@/lib/profile";

// The one frame every project picture sits in: same light backdrop, same inset,
// same proportions, whether the picture is a screenshot or a drawing. Drawings
// hold still here so no card moves while its neighbours do not.
export function ProjectFrame({ project }: { project: Project }) {
  const lift =
    "motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1.5";
  return (
    <div className="overflow-hidden border-b border-border bg-secondary px-5 pt-5">
      <div className="relative aspect-[16/10]">
        {project.whole ? (
          <div style={pictureName(project.slug)} className={`absolute inset-x-0 bottom-5 top-0 ${lift}`}>
            <WindowShot project={project} sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" />
          </div>
        ) : (
          <div
            style={pictureName(project.slug)}
            className={`absolute inset-0 overflow-hidden rounded-t-md border border-b-0 border-border bg-card shadow-[0_10px_28px_-14px_rgba(120,80,10,0.4)] ${lift}`}
          >
            {project.shot ? (
              <Image
                src={`/images/projects/${project.slug}/thumb.webp`}
                alt={project.shot}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                className="object-cover object-top"
              />
            ) : project.art ? (
              <CardArt art={project.art} className="[&_*]:!animate-none" />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

// The screenshot's own windows, cut out of their backdrop, shown whole. The
// shadow follows their outline. Fills its parent.
export function WindowShot({
  project,
  sizes,
  priority,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/images/projects/${project.slug}/window.webp`}
      alt={project.shot ?? ""}
      fill
      sizes={sizes}
      priority={priority}
      className="object-contain drop-shadow-[0_10px_16px_rgba(120,80,10,0.22)]"
    />
  );
}

// The only project card on the site. Every card has the same five parts, and
// the whole card is one link to that project's page.
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color,box-shadow] focus-within:border-foreground/40 hover:border-primary hover:shadow-[0_18px_40px_-24px_rgba(120,80,10,0.4)]">
      <ProjectFrame project={project} />
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="font-medium">{project.kind}</span>
          <span>{project.status}</span>
        </p>
        <h3 translate="no" className="mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground">
          <a href={projectHref(project)} className="after:absolute after:inset-0">
            {project.name}
          </a>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{project.tagline}</p>
        <p
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-foreground"
          aria-hidden="true"
        >
          See how it works
          <ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}

export function ProjectGrid({
  items,
  wrap,
}: {
  items: Project[];
  // /projects wraps each card so it can move when the filter changes.
  wrap?: (card: ReactNode, key: string) => ReactNode;
}) {
  return (
    <Stagger className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((project) => {
        const card = <ProjectCard key={project.slug} project={project} />;
        return wrap ? wrap(card, project.slug) : card;
      })}
    </Stagger>
  );
}

// The home page section.
export function Projects({
  id,
  items,
  copy,
}: {
  id: string;
  items: Project[];
  copy: { eyebrow: string; title: string; intro: string };
}) {
  return (
    <section id={id} className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 className="mt-6 max-w-2xl text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {copy.title}
        </h2>
        <p className="mb-8 mt-4 max-w-2xl text-muted-foreground">{copy.intro}</p>
        <ProjectGrid items={items} />
        <div className="mt-8 flex justify-center">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            See all projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
