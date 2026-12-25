import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { CardArt } from "@/components/CardArt";
import { Eyebrow } from "@/components/Eyebrow";
import { Nav } from "@/components/Nav";
import { ProjectPager } from "@/components/ProjectPager";
import { SiteContact } from "@/components/SiteContact";
import { PROJECTS } from "@/lib/profile";

// The page of every project that has no hand-written case study.
const pages = PROJECTS.filter((p) => !p.page);

export const dynamicParams = false;
export const generateStaticParams = () => pages.map(({ slug }) => ({ slug }));

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const p = pages.find((x) => x.slug === params.slug);
  return p
    ? { alternates: { canonical: `/work/${p.slug}` }, title: `${p.name}: ${p.tagline}`, description: p.description }
    : {};
}

export default function WorkPage({ params }: Props) {
  const p = pages.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="main">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
            <Eyebrow>
              {p.kind} · {p.status}
            </Eyebrow>
            <h1 translate="no" className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              {p.name}
            </h1>
            <p className="mt-4 max-w-2xl text-xl text-foreground/90">{p.tagline}</p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{p.description}</p>
            {p.live || p.repo ? (
              <div className="mt-7 flex flex-wrap gap-3">
                {p.live ? (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Open {new URL(p.live).host}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                {p.repo ? (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                  >
                    Code on GitHub
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="mt-6 max-w-2xl text-sm text-muted-foreground">{p.access}</p>
            )}
            <div className="mt-10 overflow-hidden rounded-lg border border-border">
              {p.shot ? (
                <Image
                  src={`/images/projects/${p.slug}/card.webp`}
                  alt={p.shot}
                  width={1600}
                  height={900}
                  sizes="(min-width: 1024px) 976px, calc(100vw - 48px)"
                  priority
                  className="h-auto w-full"
                />
              ) : p.art ? (
                <CardArt art={p.art} className="aspect-video" />
              ) : null}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/60">
          <div className="mx-auto max-w-5xl px-6 py-14 sm:py-16">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">What it does</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {p.points?.map((point) => (
                <div key={point.title} className="border-t border-foreground/20 pt-4">
                  <dt className="font-medium">{point.title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-muted-foreground">{point.detail}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-12 text-sm font-medium text-foreground">Built with</h2>
            <p className="mt-1.5 text-muted-foreground">{p.tech.join(", ")}</p>
          </div>
        </section>
        <ProjectPager slug={p.slug} />
      </main>
      <SiteContact />
    </div>
  );
}
