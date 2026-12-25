import type { Metadata } from "next";

import { Eyebrow } from "@/components/Eyebrow";
import { Nav } from "@/components/Nav";
import { ProjectFilter } from "@/components/ProjectFilter";
import { SiteContact } from "@/components/SiteContact";
import { IN_BUILD } from "@/lib/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/projects" },
  title: "All projects",
  description:
    "Everything Lucas Ruiz has built under Qori: products, industrial tools and personal builds, each with a page that shows how it works.",
};

export default function AllProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="main">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            <Eyebrow>Work</Eyebrow>
            <h1 className="mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              All projects
            </h1>
            <ProjectFilter />
          </div>
        </section>

        {/* In build. Renders nothing while IN_BUILD is empty, which is the
            intended resting state: an entry needs a real state or date, and a
            stale "coming soon" list reads worse than no list. */}
        {IN_BUILD.length > 0 ? (
          <section className="border-b border-border">
            <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
              <Eyebrow>In build</Eyebrow>
              <h2 className="mt-6 max-w-2xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                What I am building now
              </h2>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {IN_BUILD.map((item) => (
                  <li key={item.name} className="rounded-lg border border-border bg-card p-6">
                    <h3 className="text-sm font-semibold text-foreground">{item.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{item.state}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.blurb}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
      <SiteContact />
    </div>
  );
}
