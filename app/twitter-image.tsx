/* X/Twitter card: same artwork as the OpenGraph image.
   Declared as its own module (literal exports) so Next.js statically
   recognizes the edge runtime; a bare re-export of `runtime` is not
   recognized as a string literal and falls back to the wrong runtime. */

import { ImageResponse } from "next/og";

import { qoriSymbolPath } from "@/lib/qori-symbol";

export const runtime = "edge";
export const alt = "Qori";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TITLE = "Qori";
const SUBTITLE = "I build tools I actually use.";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "96px",
          background: "#FAF7F0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="96" height="96" viewBox="0 0 96 96">
            <rect width="96" height="96" rx="23.04" fill="#F1AE04" />
            <path d={qoriSymbolPath} fill="#251E18" />
          </svg>
          <div style={{ fontSize: 40, color: "#8A8073" }}>qori.land</div>
        </div>
        <div style={{ marginTop: 56, fontSize: 88, fontWeight: 600, color: "#251E18", letterSpacing: "-0.02em" }}>
          {TITLE}
        </div>
        <div style={{ marginTop: 20, fontSize: 40, color: "#5C5346" }}>{SUBTITLE}</div>
      </div>
    ),
    size
  );
}
