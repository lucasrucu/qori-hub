// Bespoke, coded project-card artwork. One consistent visual system in the
// Sovereign amber palette: every card gets a distinct scene that says what the
// project does, drawn in SVG/CSS instead of a screenshot. Motion is subtle and
// respects prefers-reduced-motion (keyframes in globals.css).
//
// Palette (hex mirrors the HSL tokens in globals.css):
//   amber  #F1AE04   gold-lite #F6C44A   deep #C97A04
//   ink    #221C14   cream-art #FBF6EA   line #E0D4B8   green #2E7D44

import { SCALE } from "@/lib/profile";
import { cn } from "@/lib/utils";

export type ArtKey =
  | "radar"
  | "flow"
  | "orb"
  | "pages"
  | "pipeline"
  | "link"
  | "noe"
  | "commissioning"
  | "quorum"
  | "amaru"
  | "kallpa"
  | "tupu"
  | "rccplus"
  | "wasi";

const AMBER = "#F1AE04";
const GOLD = "#F6C44A";
const INK = "#221C14";
const TEAL = "#0F7E78";
const TEAL_BRIGHT = "#1FB8AD";

const spin = (s: number, rev = false): React.CSSProperties => ({
  animation: `otto-spin${rev ? "-rev" : ""} ${s}s linear infinite`,
  transformOrigin: "center",
  transformBox: "fill-box",
});

const breathe = (s: number, d = 0): React.CSSProperties => ({
  animation: `otto-breathe ${s}s ease-in-out ${d}s infinite`,
  transformOrigin: "center",
  transformBox: "fill-box",
});

function ArtFrame({
  children,
  dark = false,
  title,
}: {
  children: React.ReactNode;
  dark?: boolean;
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full"
    >
      <rect width="320" height="200" fill={dark ? "#1E1813" : "#FBF6EA"} />
      {children}
    </svg>
  );
}

// Career Agent, a match radar: rings + a sweeping beam + job pins, a % readout.
function Radar() {
  return (
    <ArtFrame title="Match radar">
      {/* rings + blips, centered on the radar origin (160,100) */}
      <g transform="translate(160,100)">
        <circle r="78" fill="none" stroke="#E7D9B4" strokeWidth="1.2" />
        <circle r="54" fill="none" stroke="#E7D9B4" strokeWidth="1.2" />
        <circle r="30" fill="none" stroke="#E7D9B4" strokeWidth="1.2" />
        <circle cx="34" cy="-22" r="4" fill={AMBER} />
        <circle cx="-44" cy="14" r="4" fill={INK} />
        <circle cx="10" cy="46" r="4" fill={INK} />
        <circle cx="-18" cy="-40" r="4" fill={AMBER} />
      </g>
      {/* sweep beam in absolute coords, pinned to the radar center so it rotates
          cleanly around (160,100) instead of around its own bounding box */}
      <g
        style={{
          animation: "otto-spin 4s linear infinite",
          transformOrigin: "160px 100px",
          transformBox: "view-box",
        }}
      >
        <path d="M160 100 L160 20 A80 80 0 0 1 216 44 Z" fill="#F1AE0433" />
        <line x1="160" y1="100" x2="160" y2="20" stroke={AMBER} strokeWidth="2" />
      </g>
      <text x="22" y="34" fontSize="22" fontWeight="700" fill={INK} fontFamily="monospace">
        92%
      </text>
      <text x="23" y="48" fontSize="9" fill="#A89A7E" fontFamily="monospace">
        match
      </text>
    </ArtFrame>
  );
}

// Financial Dashboard: money streams flowing into rising bars.
function Flow() {
  return (
    <ArtFrame title="Money flow into a chart">
      <path
        d="M0 60 C 80 60, 90 120, 160 120 S 240 150, 320 150"
        fill="none"
        stroke={AMBER}
        strokeWidth="2.5"
        strokeDasharray="6 6"
        style={{ animation: "qart-flow 1.6s linear infinite" }}
      />
      <path
        d="M0 92 C 90 92, 100 70, 160 70 S 250 96, 320 96"
        fill="none"
        stroke={INK}
        strokeOpacity="0.32"
        strokeWidth="2"
        strokeDasharray="5 7"
        style={{ animation: "qart-flow 2.2s linear infinite" }}
      />
      <g transform="translate(0,178)">
        {[
          { x: 34, h: 46, c: AMBER, d: 0 },
          { x: 86, h: 72, c: AMBER, d: 0.2 },
          { x: 138, h: 58, c: GOLD, d: 0.4 },
          { x: 190, h: 92, c: AMBER, d: 0.6 },
          { x: 242, h: 66, c: GOLD, d: 0.8 },
        ].map((b) => (
          <rect
            key={b.x}
            x={b.x}
            y={-b.h}
            width="26"
            height={b.h}
            rx="3"
            fill={b.c}
            style={{
              animation: `qart-rise 2.6s ease-in-out ${b.d}s infinite`,
              transformOrigin: "bottom",
              transformBox: "fill-box",
            }}
          />
        ))}
      </g>
    </ArtFrame>
  );
}

// Otto: the gold orb with rotating rings on a dark HUD.
function Orb() {
  return (
    <ArtFrame title="Otto voice orb" dark>
      <g transform="translate(160,100)">
        <circle
          r="62"
          fill="none"
          stroke="#F1AE0440"
          strokeWidth="1"
          strokeDasharray="3 6"
          style={spin(14)}
        />
        <circle
          r="46"
          fill="none"
          stroke="#F1AE0430"
          strokeWidth="1"
          strokeDasharray="2 7"
          style={spin(10, true)}
        />
        <circle
          r="30"
          fill={AMBER}
          opacity="0.25"
          style={{ animation: "otto-breathe 3.2s ease-in-out infinite", transformOrigin: "center", transformBox: "fill-box" }}
        />
        <circle
          r="22"
          fill={GOLD}
          style={{ animation: "otto-breathe 3.2s ease-in-out infinite", transformOrigin: "center", transformBox: "fill-box" }}
        />
        <circle cx="-7" cy="-7" r="5" fill="#FFFFFF" opacity="0.8" />
      </g>
      <text x="160" y="182" textAnchor="middle" fontSize="9" fill="#F1AE0499" fontFamily="monospace">
        listening…
      </text>
    </ArtFrame>
  );
}

// rapid-pdf: three pages, the middle one lifted, being reordered.
function Pages() {
  return (
    <ArtFrame title="Reordering PDF pages">
      <rect x="70" y="58" width="62" height="84" rx="5" fill="#FFFDF8" stroke="#D9CDB2" strokeWidth="1.5" transform="rotate(-7 101 100)" />
      <rect x="186" y="58" width="62" height="84" rx="5" fill="#FFFDF8" stroke="#D9CDB2" strokeWidth="1.5" transform="rotate(7 217 100)" />
      <rect x="128" y="46" width="62" height="84" rx="5" fill="#FFFDF8" stroke={AMBER} strokeWidth="1.6" />
      <line x1="138" y1="62" x2="180" y2="62" stroke="#E0D4B8" strokeWidth="3" />
      <line x1="138" y1="72" x2="180" y2="72" stroke="#E0D4B8" strokeWidth="3" />
      <rect x="150" y="90" width="20" height="14" rx="2" fill="none" stroke={AMBER} strokeWidth="2" />
      <line x1="150" y1="118" x2="168" y2="118" stroke={AMBER} strokeWidth="2.5" />
      <defs>
        <marker id="art-ah" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 z" fill={AMBER} />
        </marker>
      </defs>
      <path d="M133 152 q26 16 52 0" fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#art-ah)" />
    </ArtFrame>
  );
}

// PIMS & RFCC: records flow through a validation node into a signed package.
function Pipeline() {
  return (
    <ArtFrame title="Records validated into a signed package">
      <rect x="20" y="70" width="46" height="60" rx="4" fill="#FFFDF8" stroke="#D9CDB2" />
      <line x1="28" y1="84" x2="58" y2="84" stroke="#E0D4B8" strokeWidth="2" />
      <line x1="28" y1="94" x2="58" y2="94" stroke="#E0D4B8" strokeWidth="2" />
      <line x1="28" y1="104" x2="50" y2="104" stroke="#E0D4B8" strokeWidth="2" />
      <text x="24" y="146" fontSize="8" fill="#A89A7E" fontFamily="monospace">
        records
      </text>
      <path d="M68 100 h40" stroke={AMBER} strokeWidth="2" strokeDasharray="5 5" style={{ animation: "qart-flow 1.4s linear infinite" }} />
      <circle cx="128" cy="100" r="20" fill="#F1AE0420" stroke={AMBER} strokeWidth="1.5" />
      <path d="M120 100 l6 6 l10 -12" fill="none" stroke={AMBER} strokeWidth="2.5" strokeLinecap="round" />
      <text x="128" y="140" textAnchor="middle" fontSize="8" fill="#A89A7E" fontFamily="monospace">
        validate
      </text>
      <path d="M150 100 h40" stroke={AMBER} strokeWidth="2" strokeDasharray="5 5" style={{ animation: "qart-flow 1.4s linear infinite" }} />
      <g transform="translate(208,66)">
        <rect width="78" height="68" rx="6" fill="#FFFDF8" stroke={AMBER} strokeWidth="1.5" />
        <circle cx="39" cy="30" r="15" fill="#2E7D44" />
        <path d="M32 30 l5 5 l9 -11" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <text x="39" y="58" textAnchor="middle" fontSize="8" fill="#7A5800" fontFamily="monospace">
          SIGNED
        </text>
      </g>
    </ArtFrame>
  );
}

// Snip: a long URL collapsing into a short link, with a click count.
function Link() {
  return (
    <ArtFrame title="Long URL shortened">
      <rect x="26" y="62" width="186" height="22" rx="11" fill="#F2EAD7" stroke="#E0D4B8" />
      <text x="36" y="77" fontSize="9" fill="#A89A7E" fontFamily="monospace">
        long-url.com/a/b/c?ref=x123…
      </text>
      <defs>
        <marker id="art-ah2" markerWidth="8" markerHeight="8" refX="3" refY="6" orient="auto">
          <path d="M0 0 L6 0 L3 6 z" fill={AMBER} />
        </marker>
      </defs>
      <path d="M150 96 v16" stroke={AMBER} strokeWidth="2" markerEnd="url(#art-ah2)" />
      <rect
        x="92"
        y="120"
        width="120"
        height="26"
        rx="13"
        fill="#F1AE0420"
        stroke={AMBER}
        strokeWidth="1.5"
        style={{ animation: "otto-breathe 3s ease-in-out infinite", transformOrigin: "center", transformBox: "fill-box" }}
      />
      <text x="152" y="137" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7A5800" fontFamily="monospace">
        qori.link/x9
      </text>
      <text x="244" y="128" fontSize="16" fontWeight="700" fill={INK} fontFamily="monospace">
        1.2k
      </text>
      <text x="244" y="140" fontSize="8" fill="#A89A7E" fontFamily="monospace">
        clicks
      </text>
    </ArtFrame>
  );
}

// NoE Toolkit: the launcher window with three tool tiles, one gently pulsing.
function Noe() {
  const tiles = [
    { x: 36, glyph: "doc" as const, d: 0 },
    { x: 130, glyph: "brush" as const, d: 0.5 },
    { x: 224, glyph: "find" as const, d: 1 },
  ];
  return (
    <ArtFrame title="NoE launcher with three commissioning tools">
      {/* App window chrome */}
      <rect x="20" y="30" width="280" height="140" rx="10" fill="#FFFDF8" stroke="#D9CDB2" strokeWidth="1.5" />
      <rect x="20" y="30" width="280" height="24" rx="10" fill="#F1AE0420" />
      <circle cx="34" cy="42" r="3.5" fill="#C97A04" />
      <circle cx="46" cy="42" r="3.5" fill={GOLD} />
      <circle cx="58" cy="42" r="3.5" fill="#2E7D44" />
      <text x="160" y="46" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK} fontFamily="monospace">
        NoE Toolkit
      </text>

      {/* Three tool tiles */}
      {tiles.map((t) => (
        <g key={t.x} transform={`translate(${t.x},72)`}>
          <rect
            width="60"
            height="78"
            rx="7"
            fill="#FBF6EA"
            stroke={AMBER}
            strokeWidth="1.3"
            style={{ animation: `otto-breathe 3.2s ease-in-out ${t.d}s infinite`, transformOrigin: "center", transformBox: "fill-box" }}
          />
          <g transform="translate(30,30)" stroke={AMBER} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {t.glyph === "doc" && (
              <>
                <rect x="-11" y="-13" width="22" height="26" rx="2" fill="#F1AE0418" />
                <line x1="-6" y1="-6" x2="6" y2="-6" />
                <line x1="-6" y1="0" x2="6" y2="0" />
                <line x1="-6" y1="6" x2="2" y2="6" />
              </>
            )}
            {t.glyph === "brush" && (
              <>
                <path d="M-9 11 q-2 -8 6 -10 l8 -10 6 6 -10 8 q-2 8 -10 6 z" fill="#F1AE0418" />
                <line x1="3" y1="-3" x2="9" y2="-9" />
              </>
            )}
            {t.glyph === "find" && (
              <>
                <circle cx="-3" cy="-3" r="9" fill="#F1AE0418" />
                <line x1="4" y1="4" x2="12" y2="12" />
              </>
            )}
          </g>
        </g>
      ))}
    </ArtFrame>
  );
}

// Industrial commissioning automation: the umbrella card. A ring of automation
// nodes feeding a central hub carrying the project's scale, on a deep teal HUD. Color-coded to
// the experience accent, distinct from the amber cards.
function Commissioning() {
  const nodes = [-90, -38, 14, 66, 118, 170, 222, 274];
  const cx = 160;
  const cy = 100;
  const r = 64;
  return (
    <ArtFrame title="A toolkit of automations across the project's equipment tags" dark>
      <rect width="320" height="200" fill="#0A2A28" />
      <g transform={`translate(${cx},${cy})`}>
        <circle r={r} fill="none" stroke={`${TEAL_BRIGHT}22`} strokeWidth="1" />
      </g>
      {nodes.map((a, i) => {
        const rad = (a * Math.PI) / 180;
        const x = cx + Math.cos(rad) * r;
        const y = cy + Math.sin(rad) * r;
        return (
          <g key={i}>
            <line
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke={`${TEAL_BRIGHT}3a`}
              strokeWidth="1.4"
              strokeDasharray="4 5"
              style={{ animation: `qart-flow ${1.4 + (i % 3) * 0.3}s linear infinite` }}
            />
            <circle
              cx={x}
              cy={y}
              r="6.5"
              fill="#0C3633"
              stroke={i % 3 === 0 ? GOLD : TEAL_BRIGHT}
              strokeWidth="1.5"
              style={{ animation: `otto-breathe ${3 + (i % 4) * 0.4}s ease-in-out ${i * 0.2}s infinite`, transformOrigin: "center", transformBox: "fill-box" }}
            />
          </g>
        );
      })}
      <g transform={`translate(${cx},${cy})`}>
        <circle r="32" fill="#0C3633" stroke={TEAL_BRIGHT} strokeWidth="1.6" />
        <circle r="38" fill="none" stroke={`${GOLD}55`} strokeWidth="1" strokeDasharray="3 6" style={spin(12)} />
        {/* The scale anchor, not an hours figure. This thumbnail is the first
            thing a visitor sees, and nothing on the site states a time saved. */}
        <text x="0" y="2" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF" fontFamily="monospace">
          {SCALE.tags}
        </text>
        <text x="0" y="14" textAnchor="middle" fontSize="7" fill={TEAL_BRIGHT} fontFamily="monospace">
          equipment tags
        </text>
      </g>
    </ArtFrame>
  );
}

// Quorum: the agent hexagon from its brand mark: six agent nodes around an
// orchestrator core, on the Quorum navy. Its own palette, like the mark.
function Quorum() {
  const NAVY = "#141626";
  const PANEL = "#1B1E33";
  const BLUE = "#4D7CFE";
  const LAVENDER = "#8388AD";
  const cx = 160;
  const cy = 100;
  const r = 58;
  const angles = [-90, -30, 30, 90, 150, 210];
  const pts = angles.map((a) => {
    const rad = (a * Math.PI) / 180;
    return { x: cx + Math.cos(rad) * r, y: cy + Math.sin(rad) * r };
  });
  return (
    <ArtFrame title="Six agent nodes around an orchestrator core" dark>
      <rect width="320" height="200" fill={NAVY} />
      {/* hexagon edges, flowing */}
      {pts.map((p, i) => {
        const q = pts[(i + 1) % pts.length];
        return (
          <line
            key={i}
            x1={p.x}
            y1={p.y}
            x2={q.x}
            y2={q.y}
            stroke={`${LAVENDER}55`}
            strokeWidth="1.3"
            strokeDasharray="4 5"
            style={{ animation: `qart-flow ${1.6 + (i % 3) * 0.3}s linear infinite` }}
          />
        );
      })}
      {/* spokes into the core */}
      {pts.map((p, i) => (
        <line
          key={`s${i}`}
          x1={p.x}
          y1={p.y}
          x2={cx}
          y2={cy}
          stroke={`${BLUE}30`}
          strokeWidth="1.2"
          strokeDasharray="3 6"
          style={{ animation: `qart-flow ${1.4 + (i % 2) * 0.4}s linear infinite` }}
        />
      ))}
      {/* agent nodes */}
      {pts.map((p, i) => (
        <circle
          key={`n${i}`}
          cx={p.x}
          cy={p.y}
          r="6.5"
          fill={PANEL}
          stroke={i % 3 === 0 ? BLUE : LAVENDER}
          strokeWidth="1.6"
          style={{ animation: `otto-breathe ${3 + (i % 4) * 0.4}s ease-in-out ${i * 0.25}s infinite`, transformOrigin: "center", transformBox: "fill-box" }}
        />
      ))}
      {/* orchestrator core */}
      <g transform={`translate(${cx},${cy})`}>
        <circle r="30" fill="none" stroke={`${BLUE}45`} strokeWidth="1" strokeDasharray="3 6" style={spin(12)} />
        <circle r="22" fill={PANEL} stroke={BLUE} strokeWidth="1.6" />
        <circle
          r="11"
          fill={BLUE}
          opacity="0.9"
          style={{ animation: "otto-breathe 3.2s ease-in-out infinite", transformOrigin: "center", transformBox: "fill-box" }}
        />
        <circle cx="-3.5" cy="-3.5" r="3" fill="#FFFFFF" opacity="0.85" />
      </g>
      <text x="160" y="188" textAnchor="middle" fontSize="8" fill={`${BLUE}cc`} fontFamily="monospace">
        6 agents · 1 operator · frozen
      </text>
    </ArtFrame>
  );
}

// Amaru: v2 of the assistant. A voice-first app on the left feeds a queue of
// jobs into a router, which fans out to specialist agents. Same dark HUD as
// Otto's orb, so the two read as one lineage.
function Amaru() {
  const agents = [
    { y: 46, label: "coach" },
    { y: 82, label: "money" },
    { y: 118, label: "personal" },
    { y: 154, label: "master" },
  ];
  return (
    <ArtFrame title="An installed app over one record, read by specialist agents" dark>
      {/* the app: a phone frame with the listening orb */}
      <rect x="26" y="40" width="58" height="120" rx="10" fill="#2A221A" stroke="#F1AE0455" strokeWidth="1.4" />
      <rect x="44" y="47" width="22" height="3" rx="1.5" fill="#F1AE0440" />
      <circle cx="55" cy="100" r="13" fill={AMBER} opacity="0.25" style={breathe(3.2)} />
      <circle cx="55" cy="100" r="8" fill={GOLD} style={breathe(3.2)} />
      <text x="55" y="146" textAnchor="middle" fontSize="7" fill="#F1AE0499" fontFamily="monospace">
        today
      </text>
      {/* the queue: jobs flowing from the app to the router */}
      <path d="M86 100 h50" stroke="#F1AE0455" strokeWidth="1.6" strokeDasharray="5 5" style={{ animation: "qart-flow 1.4s linear infinite" }} />
      {[92, 106, 120].map((x, i) => (
        <rect
          key={x}
          x={x}
          y="92"
          width="10"
          height="16"
          rx="2"
          fill="#F1AE0430"
          stroke={AMBER}
          strokeWidth="1"
          style={breathe(2.6, i * 0.3)}
        />
      ))}
      {/* the router */}
      <g transform="translate(160,100)">
        <circle r="26" fill="none" stroke="#F1AE0440" strokeWidth="1" strokeDasharray="3 6" style={spin(12)} />
        <circle r="18" fill="#2A221A" stroke={AMBER} strokeWidth="1.6" />
        <path d="M-7 -6 h14 M-7 0 h14 M-7 6 h9" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* fan-out to the specialist agents */}
      {agents.map((a, i) => (
        <g key={a.label}>
          <path
            d={`M178 100 C 210 100, 210 ${a.y}, 236 ${a.y}`}
            fill="none"
            stroke="#F1AE0440"
            strokeWidth="1.4"
            strokeDasharray="4 5"
            style={{ animation: `qart-flow ${1.3 + i * 0.25}s linear infinite` }}
          />
          <g transform={`translate(240,${a.y})`}>
            <rect
              x="0"
              y="-11"
              width="54"
              height="22"
              rx="6"
              fill="#2A221A"
              stroke={i === 0 ? GOLD : "#F1AE0470"}
              strokeWidth="1.3"
              style={breathe(3 + i * 0.4, i * 0.3)}
            />
            <circle cx="10" cy="0" r="3" fill={i === 0 ? GOLD : AMBER} />
            <text x="19" y="3" fontSize="8" fill="#F6E7BF" fontFamily="monospace">
              {a.label}
            </text>
          </g>
        </g>
      ))}
      <text x="160" y="186" textAnchor="middle" fontSize="8" fill="#F1AE0499" fontFamily="monospace">
        one record, specialist agents, scheduled jobs
      </text>
    </ArtFrame>
  );
}

// Kallpa: a film playing full screen, and the see-through training HUD on top
// of it. The power line inside the HUD settles onto the ERG target.
function Kallpa() {
  const trace = "M196 172 C 206 172, 210 160, 222 159 S 246 158, 258 159 S 284 158, 296 158";
  return (
    <ArtFrame dark title="A see-through training HUD over a film">
      {/* the film: a dusk sky, a sun, two ridgelines */}
      <rect width="320" height="200" fill="#2B2118" />
      <circle cx="226" cy="70" r="22" fill={GOLD} fillOpacity="0.55" style={breathe(6)} />
      <path d="M0 120 L48 92 L92 112 L148 76 L204 108 L250 88 L320 116 V200 H0 Z" fill="#3A2C1E" />
      <path d="M0 138 L62 118 L120 134 L178 112 L236 132 L292 120 L320 128 V200 H0 Z" fill="#46351F" />
      {/* letterbox bars */}
      <rect width="320" height="16" fill="#120E0A" />
      <rect y="184" width="320" height="16" fill="#120E0A" />
      {/* the HUD: a translucent strip, readable, with the film still visible through it */}
      <rect x="14" y="140" width="292" height="40" rx="8" fill={AMBER} fillOpacity="0.14" stroke={GOLD} strokeOpacity="0.5" strokeWidth="1" />
      <text x="26" y="156" fontSize="7" fill="#F6E7BF" fillOpacity="0.75" fontFamily="monospace">WATTS</text>
      <text x="26" y="172" fontSize="13" fontWeight="700" fill="#FFF6DC" fontFamily="monospace">215</text>
      <text x="82" y="156" fontSize="7" fill="#F6E7BF" fillOpacity="0.75" fontFamily="monospace">CADENCE</text>
      <text x="82" y="172" fontSize="13" fontWeight="700" fill="#FFF6DC" fontFamily="monospace">88</text>
      <text x="138" y="156" fontSize="7" fill="#F6E7BF" fillOpacity="0.75" fontFamily="monospace">STEP</text>
      <text x="138" y="172" fontSize="13" fontWeight="700" fill="#FFF6DC" fontFamily="monospace">3:12</text>
      <line x1="196" y1="158" x2="296" y2="158" stroke={GOLD} strokeWidth="1.4" strokeDasharray="5 4" />
      <path d={trace} fill="none" stroke={AMBER} strokeWidth="2" strokeLinecap="round" strokeDasharray="8 8" style={{ animation: "qart-flow 1.2s linear infinite" }} />
      <text x="296" y="150" textAnchor="end" fontSize="7" fill="#F6E7BF" fillOpacity="0.75" fontFamily="monospace">ERG target</text>
    </ArtFrame>
  );
}

// Tupu: a coached training week. Seven days of planned sessions, a coach on
// the left, and one finished session checked off with a note on it.
function Tupu() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const heights = [34, 52, 0, 44, 28, 70, 40];
  return (
    <ArtFrame title="A coached training week, planned and checked off">
      {/* coach */}
      <g transform="translate(34,58)">
        <circle r="14" fill="#FFFDF8" stroke={INK} strokeOpacity="0.5" strokeWidth="2" />
        <circle cy="-3" r="4.5" fill={INK} fillOpacity="0.55" />
        <path d="M-7 8 q7 -8 14 0" fill="none" stroke={INK} strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      </g>
      <text x="34" y="86" textAnchor="middle" fontSize="7" fill="#A89A7E" fontFamily="monospace">coach</text>
      {/* the plan line from the coach to the week */}
      <path d="M50 58 C 70 58, 72 80, 86 88" fill="none" stroke={AMBER} strokeWidth="1.6" strokeDasharray="3 5" style={{ animation: "qart-flow 1.6s linear infinite" }} />
      {/* the week */}
      {days.map((d, i) => {
        const x = 92 + i * 31;
        const h = heights[i];
        const done = i === 1;
        return (
          <g key={i}>
            <rect x={x} y="78" width="24" height="96" rx="5" fill="#FFFDF8" stroke="#E0D4B8" strokeWidth="1.2" />
            {h > 0 ? (
              <rect
                x={x + 3}
                y={171 - h}
                width="18"
                height={h}
                rx="3"
                fill={done ? AMBER : i === 5 ? "#F1AE0466" : "#F1AE0433"}
                stroke={done ? "#C97A04" : "none"}
                strokeWidth="1.2"
              />
            ) : null}
            <text x={x + 12} y="190" textAnchor="middle" fontSize="8" fill="#A89A7E" fontFamily="monospace">
              {d}
            </text>
          </g>
        );
      })}
      {/* the check on Tuesday and the note that came back */}
      <path d="M128 106 l5 5 l9 -11" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <g style={breathe(4)}>
        <rect x="150" y="22" width="132" height="34" rx="8" fill="#FFFDF8" stroke={AMBER} strokeWidth="1.4" />
        <path d="M150 48 l-14 18 l22 -10 Z" fill="#FFFDF8" stroke={AMBER} strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="149" y="45" width="6" height="8" fill="#FFFDF8" />
        <text x="162" y="37" fontSize="8" fill={INK} fontFamily="monospace">Felt strong. RPE 6.</text>
        <text x="162" y="49" fontSize="8" fill="#A89A7E" fontFamily="monospace">Coach: good, hold it.</text>
      </g>
    </ArtFrame>
  );
}

// RCCPlus: work packages filling in, row by row, toward one readiness ring.
// Generic on purpose: rows, status, a gauge. Nothing about how it works.
function Rccplus() {
  const rows = [0, 1, 2, 3, 4];
  return (
    <ArtFrame title="Work packages tracked out to the field and back">
      {rows.map((r) => (
        <g key={r} transform={`translate(28,${42 + r * 26})`}>
          <rect width="58" height="16" rx="3" fill="#FFFDF8" stroke="#E0D4B8" strokeWidth="1.2" />
          <rect x="6" y="6" width="34" height="4" rx="2" fill="#E0D4B8" />
          {[0, 1, 2, 3, 4].map((c) => {
            const on = c <= 4 - r;
            return (
              <rect
                key={c}
                x={66 + c * 20}
                y="1"
                width="14"
                height="14"
                rx="3"
                fill={on ? TEAL : "#FFFDF8"}
                fillOpacity={on ? 0.35 + c * 0.13 : 1}
                stroke={on ? TEAL : "#E0D4B8"}
                strokeWidth="1.2"
              />
            );
          })}
        </g>
      ))}
      {/* the readiness ring */}
      <g transform="translate(250,100)">
        <circle r="40" fill="none" stroke="#E0D4B8" strokeWidth="8" />
        <circle
          r="40"
          fill="none"
          stroke={TEAL_BRIGHT}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="176 252"
          transform="rotate(-90)"
        />
        <circle r="40" fill="none" stroke={TEAL} strokeWidth="8" strokeDasharray="6 246" transform="rotate(-90)" style={spin(6)} />
        <text y="4" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK} fontFamily="monospace">
          70%
        </text>
        <text y="18" textAnchor="middle" fontSize="7" fill="#A89A7E" fontFamily="monospace">
          back and filed
        </text>
      </g>
    </ArtFrame>
  );
}

// Wasi ("house" in Quechua): a listing, its price history kept step by step,
// and the property's videos queued as scheduled posts.
function Wasi() {
  return (
    <ArtFrame title="A property listing with its price history and scheduled posts">
      {/* the house */}
      <g transform="translate(30,40)">
        <rect x="0" y="0" width="104" height="120" rx="10" fill="#FFFDF8" stroke="#E0D4B8" strokeWidth="1.4" />
        <path d="M22 54 L52 30 L82 54" fill="none" stroke={INK} strokeOpacity="0.6" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="30" y="54" width="44" height="34" rx="2" fill="#F1AE0426" stroke={INK} strokeOpacity="0.6" strokeWidth="2" />
        <rect x="47" y="68" width="10" height="20" fill={AMBER} />
        <rect x="14" y="98" width="52" height="6" rx="3" fill="#E0D4B8" />
        <rect x="14" y="108" width="34" height="5" rx="2.5" fill="#EFE5CF" />
        <text x="96" y="16" textAnchor="end" fontSize="7" fill="#A89A7E" fontFamily="monospace">for sale</text>
      </g>
      {/* price history: every change kept, never overwritten */}
      <g transform="translate(150,40)">
        <text x="0" y="8" fontSize="8" fill="#A89A7E" fontFamily="monospace">price history</text>
        <path d="M0 52 H34 V40 H70 V46 H140" fill="none" stroke={INK} strokeOpacity="0.55" strokeWidth="2" />
        {[[0, 52], [34, 40], [70, 46]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" fill={AMBER} />
        ))}
        <line x1="0" y1="64" x2="140" y2="64" stroke="#E0D4B8" strokeWidth="1.2" />
      </g>
      {/* the property's videos, queued as scheduled posts */}
      <g transform="translate(150,118)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 48},0)`} style={breathe(3.4 + i * 0.4, i * 0.3)}>
            <rect width="40" height="42" rx="6" fill="#FFFDF8" stroke={i === 0 ? AMBER : "#E0D4B8"} strokeWidth="1.4" />
            <path d="M16 13 L27 20 L16 27 Z" fill={i === 0 ? AMBER : "#E0D4B8"} />
            <rect x="8" y="33" width={i === 0 ? 24 : 16} height="4" rx="2" fill={i === 0 ? "#2E7D44" : "#E0D4B8"} />
          </g>
        ))}
      </g>
    </ArtFrame>
  );
}

const ART: Record<ArtKey, () => JSX.Element> = {
  radar: Radar,
  flow: Flow,
  orb: Orb,
  pages: Pages,
  pipeline: Pipeline,
  link: Link,
  noe: Noe,
  commissioning: Commissioning,
  quorum: Quorum,
  amaru: Amaru,
  kallpa: Kallpa,
  tupu: Tupu,
  rccplus: Rccplus,
  wasi: Wasi,
};

export function CardArt({ art, className }: { art: ArtKey; className?: string }) {
  const Art = ART[art];
  return (
    <div className={cn("relative aspect-[16/10] w-full overflow-hidden", className)}>
      <Art />
    </div>
  );
}
