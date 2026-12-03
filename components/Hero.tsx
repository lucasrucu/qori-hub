import { ArrowRight } from "lucide-react";

import { Avatar } from "@/components/Avatar";
import { Eyebrow } from "@/components/Eyebrow";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { QORI } from "@/lib/profile";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      {/* Amber dot-pattern texture, faded toward the edges. Static: the
          animated version put ~1,900 moving nodes behind a 420px mask. */}
      <DotPattern className="[mask-image:radial-gradient(420px_circle_at_30%_40%,white,transparent)]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 sm:py-28 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Eyebrow>{QORI.eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
            {QORI.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{QORI.intro}</p>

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

        <div className="mx-auto w-full max-w-[15rem] sm:max-w-xs md:mx-0">
          <div className="relative">
            {/* Soft amber glow behind the frame. */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-[1.75rem] bg-primary/20 blur-2xl"
            />
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-xl ring-4 ring-primary/15">
              {/* Animated SVG mascot in place of a headshot. */}
              <Avatar />
              {/* Animated amber edge beam, on-brand Sovereign accent. */}
              <BorderBeam size={70} duration={8} borderWidth={2} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
