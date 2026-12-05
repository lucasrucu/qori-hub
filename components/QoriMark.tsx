/* Qori lockup: canonical reference component.
   Copy into each app (e.g. components/QoriMark.tsx) and use in nav / login / footer.
   The solid amber tile + dark glyph is the umbrella mark; per-product glyph varies,
   tile geometry + wordmark style stay identical across every property.

   Per-product glyph map:
     hub / umbrella     -> "q"        (the Qori nugget)
     Financial Dashboard-> "wallet"
     Career Agent       -> "briefcase"
     Snip               -> "link"

   Requires: lucide-react (already a dependency in every app) and Tailwind with the
   Qori tokens (bg-primary = amber, text-primary-foreground = near-black brown). */

import { Wallet, Briefcase, Link2 } from "lucide-react";
import { qoriSymbolPath } from "@/lib/qori-symbol";

type Glyph = "q" | "wallet" | "briefcase" | "link";

const LUCIDE: Record<Exclude<Glyph, "q">, typeof Wallet> = {
  wallet: Wallet,
  briefcase: Briefcase,
  link: Link2,
};

export function QoriMark({
  glyph = "q",
  label,
  size = 32,
}: {
  glyph?: Glyph;
  label?: string;
  size?: number;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {glyph === "q" ? (
        <svg
          className="shrink-0"
          width={size}
          height={size}
          viewBox="0 0 96 96"
          role={label ? undefined : "img"}
          aria-label={label ? undefined : "Qori"}
          aria-hidden={label ? true : undefined}
        >
          <rect width="96" height="96" rx="23.04" fill="#F1AE04" />
          <path d={qoriSymbolPath} fill="#251E18" />
        </svg>
      ) : (
        <span
          className="inline-flex shrink-0 items-center justify-center rounded-[0.34em] bg-primary text-primary-foreground"
          style={{ width: size, height: size }}
          aria-hidden={label ? true : undefined}
        >
          {(() => {
            const Icon = LUCIDE[glyph];
            return <Icon size={Math.round(size * 0.5)} strokeWidth={2.25} />;
          })()}
        </span>
      )}
      {label ? (
        <span className="text-base font-medium tracking-tight text-foreground">{label}</span>
      ) : null}
    </span>
  );
}
