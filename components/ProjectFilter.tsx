"use client";

import { useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";

import { ProjectGrid } from "@/components/Projects";
import { PROJECTS, type ProjectKind } from "@/lib/profile";

const KINDS = ["All", "Product", "Industry", "Personal"] as const;

export function ProjectFilter() {
  const [kind, setKind] = useState<"All" | ProjectKind>("All");
  const chosen = useRef(false);
  const reduced = useReducedMotion();
  const move = { type: "spring", duration: 0.35, bounce: 0.15 } as const;
  const items = kind === "All" ? PROJECTS : PROJECTS.filter((p) => p.kind === kind);
  return (
    <MotionConfig reducedMotion="user">
      <div role="group" aria-label="Filter projects by kind" className="mb-8 mt-8 flex flex-wrap gap-2">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => {
              chosen.current = true;
              setKind(k);
            }}
            className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
              kind === k
                ? "border-transparent text-background"
                : "border-border bg-card text-foreground hover:bg-accent"
            }`}
          >
            {kind === k ? (
              // The outer span slides to the new choice; the inner one
              // stretches on the way and settles.
              <motion.span layoutId="filter-pill" transition={move} className="absolute -inset-px">
                <motion.span
                  className="block h-full w-full rounded-full bg-foreground"
                  animate={chosen.current && !reduced ? { scaleX: [1, 1.14, 1], scaleY: [1, 0.9, 1] } : undefined}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </motion.span>
            ) : null}
            <span className="relative">{k}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {items.length} projects shown
      </p>
      <ProjectGrid
        items={items}
        wrap={(card, key) => (
          <motion.div
            key={key}
            layout="position"
            initial={chosen.current && !reduced ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut", layout: move }}
          >
            {card}
          </motion.div>
        )}
      />
    </MotionConfig>
  );
}
