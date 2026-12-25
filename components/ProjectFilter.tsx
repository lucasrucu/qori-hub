"use client";

import { useState } from "react";

import { ProjectGrid } from "@/components/Projects";
import { PROJECTS, type ProjectKind } from "@/lib/profile";

const KINDS = ["All", "Product", "Industry", "Personal"] as const;

export function ProjectFilter() {
  const [kind, setKind] = useState<"All" | ProjectKind>("All");
  const items = kind === "All" ? PROJECTS : PROJECTS.filter((p) => p.kind === kind);
  return (
    <>
      <div role="group" aria-label="Filter projects by kind" className="mb-8 mt-8 flex flex-wrap gap-2">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              kind === k
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card text-foreground hover:bg-accent"
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {items.length} projects shown
      </p>
      <ProjectGrid items={items} />
    </>
  );
}
