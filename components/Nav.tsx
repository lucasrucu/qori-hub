"use client";

import { useEffect, useState } from "react";

import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { QoriMark } from "@/components/QoriMark";
import { SOCIALS } from "@/lib/profile";

// The same header on every page. Each entry is a section of the home page, so
// any part of the site is one click away from anywhere. On a phone the row
// scrolls sideways instead of hiding entries.
const LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "racing", label: "Racing" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
];

export function Nav() {
  const [active, setActive] = useState("");

  // Marks the section under the header while the home page scrolls.
  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id]");
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  const link = "shrink-0 border-b-2 py-2 transition-colors hover:text-foreground";
  return (
    // Its own transition layer, so a growing picture passes under it.
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center gap-5 px-6 py-3">
        <a href="/" aria-label="Qori home" className="mr-auto inline-flex shrink-0">
          <QoriMark glyph="q" size={28} />
          <span className="ml-2.5 hidden self-center font-medium tracking-tight sm:inline">Qori</span>
        </a>
        <div className="flex min-w-0 items-center gap-4 overflow-x-auto text-sm text-muted-foreground [scrollbar-width:none] sm:gap-5">
          {LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`${link} ${active === id ? "border-primary text-foreground" : "border-transparent"}`}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className={`${link} border-transparent`}>
            Contact
          </a>
        </div>
        <div className="hidden items-center text-muted-foreground md:flex">
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:text-foreground"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:text-foreground"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
        </div>
      </nav>
    </header>
  );
}
