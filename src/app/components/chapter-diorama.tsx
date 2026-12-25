/** One small isometric figure per work chapter. Pure SVG, drawn from the chapter's own copy, no data behind it. */

import type { ReactNode } from "react";
import "./chapter-diorama.css";

const S = 46;
const OX = 400;
const OY = 150;
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

const xy = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * COS * S, OY + (x + y) * SIN * S - z * S];
const pt = (x: number, y: number, z: number) => xy(x, y, z).map((n) => n.toFixed(1)).join(",");
const pts = (list: [number, number, number][]) => list.map((p) => pt(...p)).join(" ");

type Tone = { top: string; left: string; right: string };

const BASE: Tone = { top: "#1b1e26", left: "#101217", right: "#14171d" };
const GRAPHITE: Tone = { top: "#3a3f4b", left: "#1d2027", right: "#2a2e38" };
const SLATE: Tone = { top: "#2b303a", left: "#16181e", right: "#1f232b" };
const SILVER: Tone = { top: "#d9dde3", left: "#8b9099", right: "#b3b8c0" };
const PAPER: Tone = { top: "#ece7df", left: "#9d978d", right: "#c4beb3" };
const RUST: Tone = { top: "#7a3b35", left: "#3b1c19", right: "#562823" };
/** The chapter colour, shaded by overlaying black on the two side faces. */
const ACCENT = "accent" as const;

function Box({ x, y, z = 0, w, d, h, tone, className }: { x: number; y: number; z?: number; w: number; d: number; h: number; tone: Tone | typeof ACCENT; className?: string }) {
  const top = pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]);
  const left = pts([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]]);
  const right = pts([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]]);
  if (tone === ACCENT) {
    return (
      <g className={className}>
        <polygon points={left} className="cd-accent" />
        <polygon points={left} fill="rgba(0,0,0,0.5)" />
        <polygon points={right} className="cd-accent" />
        <polygon points={right} fill="rgba(0,0,0,0.28)" />
        <polygon points={top} className="cd-accent" />
      </g>
    );
  }
  return (
    <g className={className}>
      <polygon points={left} fill={tone.left} />
      <polygon points={right} fill={tone.right} />
      <polygon points={top} fill={tone.top} />
    </g>
  );
}

function Wire({ path, delay = 0, live = true }: { path: [number, number][]; delay?: number; live?: boolean }) {
  const points = path.map(([x, y]) => pt(x, y, 0.02)).join(" ");
  return (
    <g>
      <polyline points={points} fill="none" stroke="rgba(236,231,223,0.16)" strokeWidth="1.5" />
      {live && <polyline className="cd-pulse" points={points} fill="none" strokeWidth="2" strokeDasharray="10 150" style={{ animationDelay: `${delay}s` }} />}
    </g>
  );
}

type TagSpec = { name: string; role: string; to: [number, number, number] };

const CORNERS: { lx: number; ly: number; anchor: "start" | "end" }[] = [
  { lx: 152, ly: 116, anchor: "start" },
  { lx: 728, ly: 116, anchor: "end" },
  { lx: 152, ly: 452, anchor: "start" },
  { lx: 728, ly: 462, anchor: "end" },
];

/** A label parked in a corner of the drawing, with a leader line to the part it names. */
function Tag({ spec, corner }: { spec: TagSpec; corner: number }) {
  const { lx, ly, anchor } = CORNERS[corner];
  const [tx, ty] = xy(...spec.to);
  const inset = anchor === "start" ? 26 : -26;
  const fromY = ly < 250 ? ly + 30 : ly - 26;
  return (
    <g>
      <polyline className="cd-leader" points={`${lx + inset},${fromY} ${tx.toFixed(1)},${ty.toFixed(1)}`} fill="none" strokeWidth="1" strokeDasharray="2 4" />
      <circle className="cd-accent cd-dot" cx={tx} cy={ty} r="3" />
      <g className="cd-num">
        <circle className="cd-num-disc" cx={tx} cy={ty} r="15" />
        <text x={tx} y={ty + 6} textAnchor="middle">
          {corner + 1}
        </text>
      </g>
      <g className="cd-tag">
        <text x={lx} y={ly} textAnchor={anchor} className="cd-name">
          {spec.name}
        </text>
        <text x={lx} y={ly + 21} textAnchor={anchor} className="cd-role">
          {spec.role}
        </text>
      </g>
    </g>
  );
}

function Floor() {
  return (
    <>
      <Box x={0} y={0} z={-0.35} w={8} d={6} h={0.35} tone={BASE} />
      <polygon points={pts([[0, 0, 0], [8, 0, 0], [8, 6, 0], [0, 6, 0]])} fill="none" stroke="rgba(236,231,223,0.14)" />
    </>
  );
}

type Scene = { label: string; caption: string; tags: TagSpec[]; art: ReactNode };

/* I. Weights: tokens walk into a stack of layers, a loss curve falls on the board behind, one token comes out. */
const weights: Scene = {
  label: "Isometric drawing of a small model: tokens enter a stack of four layers, a board behind shows a falling loss curve, and one next token leaves",
  caption: "Tokens go in, the layers are trained until the loss falls, and one next token comes out.",
  tags: [
    { name: "The layers", role: "pre-training · alignment · RL", to: [3.8, 2.7, 1.8] },
    { name: "Training", role: "the loss, falling", to: [6.6, 0.56, 1.7] },
    { name: "Tokens in", role: "text, in pieces", to: [0.58, 3.2, 0.3] },
    { name: "Next token", role: "inference, at memory level", to: [6.75, 3.3, 0.36] },
  ],
  art: (
    <>
      {/* board with the loss curve */}
      <Box x={5.4} y={0.5} w={2.2} d={0.12} h={1.7} tone={SLATE} />
      <polygon points={pts([[5.55, 0.63, 1.55], [7.45, 0.63, 1.55], [7.45, 0.63, 0.2], [5.55, 0.63, 0.2]])} fill="#0e1015" />
      <polyline className="cd-line cd-draw" pathLength={1} points={pts([[5.7, 0.63, 1.4], [5.95, 0.63, 0.95], [6.25, 0.63, 0.7], [6.6, 0.63, 0.52], [7.0, 0.63, 0.42], [7.35, 0.63, 0.38]])} fill="none" strokeWidth="2.2" />
      <Wire path={[[0.5, 3.2], [3.4, 3.2]]} delay={0} />
      <Wire path={[[5.4, 3.2], [6.9, 3.2]]} delay={1.6} />
      {/* tokens waiting in line */}
      <Box x={0.4} y={3.02} w={0.36} d={0.36} h={0.3} tone={SILVER} />
      <Box x={1.0} y={3.02} w={0.36} d={0.36} h={0.3} tone={SILVER} />
      <Box x={1.6} y={3.02} w={0.36} d={0.36} h={0.3} tone={SILVER} />
      {/* four layers, lit one after the other */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={3.4} y={2.3} z={i * 0.5} w={2} d={1.8} h={0.3} tone={GRAPHITE} />
          <polygon className="cd-glow" style={{ animationDelay: `${i * 0.5}s` }} points={pts([[3.4, 2.3, i * 0.5 + 0.3], [5.4, 2.3, i * 0.5 + 0.3], [5.4, 4.1, i * 0.5 + 0.3], [3.4, 4.1, i * 0.5 + 0.3]])} />
        </g>
      ))}
      {/* the answer */}
      <Box x={6.55} y={3.0} w={0.4} d={0.4} h={0.36} tone={ACCENT} />
    </>
  ),
};

const TOWERS = [
  { x: 0.7, h: 1.2 },
  { x: 2.1, h: 1.6 },
  { x: 3.5, h: 1.0 },
  { x: 4.9, h: 1.4 },
  { x: 6.3, h: 1.1 },
];
const TRIPPED = 3;

/* II. Plumbing: one gateway in front of five providers, one of them tripped, and a cache at the side. */
const plumbing: Scene = {
  label: "Isometric drawing of a gateway: one block takes a request and routes it to five provider towers, skips one that has tripped, and checks a cache cabinet first",
  caption: "One request comes in. The gateway checks the cache, picks a provider, and routes around the one that is down.",
  tags: [
    { name: "Five providers", role: "routed by cost", to: [1.15, 1.0, 1.2] },
    { name: "Circuit breaker", role: "one down, traffic moves on", to: [5.35, 1.0, 1.4] },
    { name: "One API", role: "OpenAI-compatible", to: [3.3, 4.5, 0.6] },
    { name: "Semantic cache", role: "asked before, answered again", to: [7.0, 4.6, 0.9] },
  ],
  art: (
    <>
      {TOWERS.map((t, i) => (
        <Wire key={t.x} path={[[4, 3.3], [4, 2.3], [t.x + 0.45, 2.3], [t.x + 0.45, 1.4]]} delay={i * 0.7} live={i !== TRIPPED} />
      ))}
      <Wire path={[[1.2, 5.1], [1.2, 3.9], [3.2, 3.9]]} delay={0.3} />
      <Wire path={[[4.8, 3.9], [6.0, 3.9]]} delay={1.3} />
      {TOWERS.map((t, i) => (
        <g key={t.x}>
          <Box x={t.x} y={0.6} w={0.9} d={0.8} h={t.h} tone={i === TRIPPED ? RUST : GRAPHITE} />
          {i !== TRIPPED && <polygon className="cd-accent cd-lamp" style={{ animationDelay: `${i * 0.7}s` }} points={pts([[t.x + 0.25, 0.8, t.h], [t.x + 0.65, 0.8, t.h], [t.x + 0.65, 1.2, t.h], [t.x + 0.25, 1.2, t.h]])} />}
        </g>
      ))}
      {/* gateway */}
      <Box x={3.2} y={3.3} w={1.6} d={1.2} h={0.6} tone={ACCENT} />
      {/* cache cabinet with three drawers */}
      <Box x={6.0} y={3.4} w={1.3} d={1.2} h={0.9} tone={SLATE} />
      {[0.2, 0.45, 0.7].map((z) => (
        <polyline key={z} points={pts([[6.15, 4.61, z], [7.15, 4.61, z]])} fill="none" stroke="rgba(236,231,223,0.4)" strokeWidth="1.4" />
      ))}
      {/* the caller */}
      <Box x={0.8} y={5.0} w={0.8} d={0.6} h={0.28} tone={SILVER} />
    </>
  ),
};

const CHAIN = [1.1, 2.3, 3.5, 4.7, 5.9];

/* III. Trust: cited sources, an agent that proposes, a gate a person lifts, and a chained record of each step. */
const trust: Scene = {
  label: "Isometric drawing of an approval line: a stack of source documents feeds an agent block, a gate with a barrier stands before the action, and a chain of record blocks runs along the front",
  caption: "The agent reads the sources and proposes. Nothing passes the gate until a person lifts it, and every step is written down.",
  tags: [
    { name: "Cited sources", role: "answers grounded in them", to: [1.2, 2.8, 0.41] },
    { name: "Human gate", role: "approves every action", to: [5.12, 2.0, 1.5] },
    { name: "Audit trail", role: "a record that can be checked", to: [1.45, 5.45, 0.25] },
    { name: "The action", role: "only after a yes", to: [7.0, 3.3, 0.2] },
  ],
  art: (
    <>
      <Wire path={[[1.9, 3.0], [6.5, 3.0]]} delay={0} />
      {CHAIN.slice(0, -1).map((x) => (
        <polyline key={x} points={pts([[x + 0.7, 5.2, 0.12], [x + 1.2, 5.2, 0.12]])} fill="none" stroke="rgba(236,231,223,0.4)" strokeWidth="1.6" />
      ))}
      {/* three source documents */}
      {[0, 1, 2].map((i) => (
        <Box key={i} x={0.9 - i * 0.14} y={2.5 - i * 0.14} z={i * 0.16} w={1.2} d={1.3} h={0.09} tone={PAPER} />
      ))}
      {/* agent */}
      <Box x={2.9} y={2.4} w={1.2} d={1.2} h={0.7} tone={GRAPHITE} />
      <polygon className="cd-accent cd-lamp" points={pts([[3.25, 2.75, 0.7], [3.75, 2.75, 0.7], [3.75, 3.25, 0.7], [3.25, 3.25, 0.7]])} />
      {/* gate: far post, barrier, near post, beam */}
      <Box x={5} y={1.9} w={0.24} d={0.24} h={1.4} tone={SLATE} />
      <Box x={5.04} y={2.14} z={0.1} w={0.16} d={1.72} h={0.5} tone={ACCENT} className="cd-barrier" />
      <Box x={5} y={3.86} w={0.24} d={0.24} h={1.4} tone={SLATE} />
      <Box x={5} y={1.9} z={1.4} w={0.24} d={2.2} h={0.14} tone={GRAPHITE} />
      {/* the action */}
      <Box x={6.5} y={2.6} w={1} d={0.8} h={0.2} tone={SILVER} />
      {/* audit chain */}
      {CHAIN.map((x, i) => (
        <g key={x}>
          <Box x={x} y={4.95} w={0.7} d={0.5} h={0.25} tone={GRAPHITE} />
          <polygon className="cd-glow" style={{ animationDelay: `${i * 0.5}s` }} points={pts([[x, 4.95, 0.25], [x + 0.7, 4.95, 0.25], [x + 0.7, 5.45, 0.25], [x, 5.45, 0.25]])} />
        </g>
      ))}
    </>
  ),
};

/* IV. Market: a live page standing on its domain, a sign-in door in front, people walking up to it. */
const market: Scene = {
  label: "Isometric drawing of a live product: an upright page with a header and a button, a signpost for its domain, a sign-in door, and a short line of visitors walking up",
  caption: "A page on a real domain, a door to sign in, and people walking up to it.",
  tags: [
    { name: "Live today", role: "a page people can open", to: [2.9, 1.27, 2.1] },
    { name: "A real domain", role: "its own address", to: [6.85, 3.15, 1.5] },
    { name: "Real people", role: "walking up to it", to: [4.0, 5.55, 0.5] },
    { name: "Sign-in", role: "real accounts", to: [4.35, 3.3, 0.55] },
  ],
  art: (
    <>
      {/* the page */}
      <Box x={2.4} y={1.2} w={3.2} d={0.14} h={2.1} tone={SLATE} />
      <polygon points={pts([[2.52, 1.35, 1.98], [5.48, 1.35, 1.98], [5.48, 1.35, 0.14], [2.52, 1.35, 0.14]])} fill="#0e1015" />
      <polygon points={pts([[2.52, 1.35, 1.98], [5.48, 1.35, 1.98], [5.48, 1.35, 1.76], [2.52, 1.35, 1.76]])} fill="#262a33" />
      <polyline points={pts([[2.8, 1.35, 1.45], [4.5, 1.35, 1.45]])} fill="none" stroke="#ece7df" strokeWidth="5" />
      <polyline points={pts([[2.8, 1.35, 1.2], [4.0, 1.35, 1.2]])} fill="none" stroke="rgba(236,231,223,0.35)" strokeWidth="3" />
      <polyline points={pts([[2.8, 1.35, 1.02], [4.3, 1.35, 1.02]])} fill="none" stroke="rgba(236,231,223,0.35)" strokeWidth="3" />
      <polygon className="cd-accent cd-lamp" points={pts([[2.8, 1.35, 0.78], [3.6, 1.35, 0.78], [3.6, 1.35, 0.52], [2.8, 1.35, 0.52]])} />
      {/* domain signpost */}
      <Box x={6.8} y={3.1} w={0.1} d={0.1} h={1.5} tone={SILVER} />
      <Box x={6.3} y={3.2} z={1.15} w={1.1} d={0.08} h={0.35} tone={PAPER} />
      <Wire path={[[4, 5.7], [4, 3.6]]} delay={0} />
      {/* sign-in door */}
      <Box x={3.4} y={3.1} w={1.2} d={0.4} h={0.55} tone={ACCENT} />
      {/* visitors */}
      {[4.1, 4.75, 5.4].map((y, i) => (
        <g key={y} className="cd-walk" style={{ animationDelay: `${i * 0.4}s` }}>
          <Box x={3.85} y={y} w={0.3} d={0.3} h={0.5} tone={SILVER} />
        </g>
      ))}
    </>
  ),
};

const SCENES: Record<string, Scene> = { weights, plumbing, trust, market };

export function ChapterDiorama({ id }: { id: string }) {
  const scene = SCENES[id];
  if (!scene) return null;
  return (
    <figure className="cd">
      <svg className="cd-svg" viewBox="140 88 600 420" role="img" aria-label={scene.label}>
        <Floor />
        {scene.art}
        {scene.tags.map((spec, i) => (
          <Tag key={spec.name} spec={spec} corner={i} />
        ))}
      </svg>
      <ul className="cd-legend" aria-hidden="true">
        {scene.tags.map((spec, i) => (
          <li key={spec.name}>
            <span className="cd-legend-name">
              <b>{i + 1}</b> {spec.name}
            </span>
            <span className="cd-legend-role">{spec.role}</span>
          </li>
        ))}
      </ul>
      <figcaption className="cd-caption">{scene.caption}</figcaption>
    </figure>
  );
}
