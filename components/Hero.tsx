import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Eyebrow } from "@/components/Eyebrow";
import { DotPattern } from "@/components/ui/dot-pattern";
import { QORI } from "@/lib/profile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      {/* Amber dot-pattern texture, faded toward the edges. Static: the
          animated version put ~1,900 moving nodes behind a 420px mask. */}
      <DotPattern className="[mask-image:radial-gradient(420px_circle_at_30%_40%,white,transparent)]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-6 px-6 py-16 sm:py-24 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12 lg:py-28">
        <Image
          src="/icon.svg"
          alt=""
          width={160}
          height={160}
          className="size-12 md:col-start-2 md:row-start-1 md:size-32 lg:size-40"
          priority
          unoptimized
        />
        <div className="min-w-0 md:col-start-1 md:row-start-1">
          <Eyebrow>{QORI.eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-3xl text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
            {QORI.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{QORI.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              See the products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
