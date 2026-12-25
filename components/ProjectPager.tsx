import { ArrowLeft, ArrowRight } from "lucide-react";

import { PROJECTS, projectHref } from "@/lib/profile";

// Previous and next project at the foot of every project page, so a visitor
// can walk the work without going back to the list.
export function ProjectPager({ slug }: { slug: string }) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const n = PROJECTS.length;
  const prev = PROJECTS[(i - 1 + n) % n];
  const next = PROJECTS[(i + 1) % n];
  const link =
    "group flex min-w-0 flex-col gap-1 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary";
  return (
    <nav aria-label="More projects" className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-6 py-10">
      <a href={projectHref(prev)} className={link}>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Previous
        </span>
        <span translate="no" className="font-medium text-foreground">{prev.name}</span>
      </a>
      <a href={projectHref(next)} className={`${link} items-end text-right`}>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          Next
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span translate="no" className="font-medium text-foreground">{next.name}</span>
      </a>
    </nav>
  );
}
