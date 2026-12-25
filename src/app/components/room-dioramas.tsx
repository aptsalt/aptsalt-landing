/** Small isometric figures for workshop rooms 05, 08 and 09. Pure SVG, drawn in the manner of machines-diorama.tsx. */
import "./room-dioramas.css";

const S = 46;
const OX = 400;
const OY = 150;
const COS = Math.cos(Math.PI / 6);

type P3 = [number, number, number];
type Tone = { top: string; left: string; right: string };

const xy = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * COS * S, OY + (x + y) * 0.5 * S - z * S];
const pt = (x: number, y: number, z: number) => xy(x, y, z).map((n) => n.toFixed(1)).join(",");
const pts = (list: P3[]) => list.map((p) => pt(...p)).join(" ");

const AMBER = "#ffb65c";
const CREAM = "#ece7df";
const BLUE = "#3f8fb0";
const FLOOR: Tone = { top: "#1b1e26", left: "#101217", right: "#14171d" };
const GOLD: Tone = { top: "#e9c98f", left: "#9a7c48", right: "#c2a06a" };
const GRAPHITE: Tone = { top: "#3a3f4b", left: "#1d2027", right: "#2a2e38" };
const SLATE: Tone = { top: "#2b303a", left: "#15181e", right: "#1e222a" };
const SILVER: Tone = { top: "#d9dde3", left: "#8b9099", right: "#b3b8c0" };
const PAPER: Tone = { top: "#ece7df", left: "#8f8a80", right: "#bdb7ac" };
const LIT: Tone = { top: "#ffd9a0", left: "#8a5a1e", right: "#ffb65c" };
const GLASS: Tone = { top: "#3a3f4b", left: "#1d4f66", right: "#205a75" };

function Box({ x, y, z = 0, w, d, h, tone }: { x: number; y: number; z?: number; w: number; d: number; h: number; tone: Tone }) {
  return (
    <g>
      <polygon points={pts([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]])} fill={tone.left} />
      <polygon points={pts([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]])} fill={tone.right} />
      <polygon points={pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={tone.top} stroke="rgba(255,255,255,0.07)" strokeWidth="0.6" />
    </g>
  );
}

function Poly({ at, fill, stroke, opacity }: { at: P3[]; fill: string; stroke?: string; opacity?: number }) {
  return <polygon points={pts(at)} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.8 : undefined} opacity={opacity} />;
}

/** A flat rectangle lying on a horizontal surface. */
function Tile({ x, y, z, w, d, fill, opacity }: { x: number; y: number; z: number; w: number; d: number; fill: string; opacity?: number }) {
  return <Poly at={[[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]} fill={fill} opacity={opacity} />;
}

/** A rectangle on a wall that faces down-right (constant x). */
function OnX({ x, y, z, d, h, fill, opacity }: { x: number; y: number; z: number; d: number; h: number; fill: string; opacity?: number }) {
  return <Poly at={[[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]]} fill={fill} opacity={opacity} />;
}

const ring = (f: (c: number, s: number) => P3, n = 14): P3[] => Array.from({ length: n }, (_, i) => f(Math.cos((i / n) * Math.PI * 2), Math.sin((i / n) * Math.PI * 2)));

/** Head and shoulders on a wall of constant x: the only "person" in these drawings is this abstract mark. */
function BustX({ x, y, z, s = 1, fill = CREAM }: { x: number; y: number; z: number; s?: number; fill?: string }) {
  return (
    <g opacity="0.85">
      <Poly at={ring((c, sn) => [x, y + c * 0.17 * s, z + 0.62 * s + sn * 0.17 * s])} fill={fill} />
      <Poly at={[[x, y - 0.36 * s, z], [x, y + 0.36 * s, z], [x, y + 0.26 * s, z + 0.3 * s], [x, y - 0.26 * s, z + 0.3 * s]]} fill={fill} />
    </g>
  );
}

function Wire({ path, delay = 0, z = 0.02 }: { path: [number, number][]; delay?: number; z?: number }) {
  const points = path.map(([x, y]) => pt(x, y, z)).join(" ");
  return (
    <g>
      <polyline points={points} fill="none" stroke="rgba(236,231,223,0.16)" strokeWidth="1.5" />
      <polyline className="rd-pulse" points={points} fill="none" stroke={AMBER} strokeWidth="2" pathLength={160} strokeDasharray="7 153" style={{ animationDelay: `${delay}s` }} />
    </g>
  );
}

/** A gate across a lane that runs along x: two posts and a lintel. */
function Gate({ x, y, span = 1.3, h = 1.25 }: { x: number; y: number; span?: number; h?: number }) {
  return (
    <g>
      <Box x={x} y={y} w={0.16} d={0.16} h={h} tone={GOLD} />
      <Box x={x} y={y + span} w={0.16} d={0.16} h={h} tone={GOLD} />
      <Box x={x} y={y} z={h} w={0.16} d={span + 0.16} h={0.16} tone={GOLD} />
    </g>
  );
}

function Pawn({ x, y, z = 0, tone = GRAPHITE, head = PAPER }: { x: number; y: number; z?: number; tone?: Tone; head?: Tone }) {
  return (
    <g>
      <Box x={x - 0.13} y={y - 0.13} z={z} w={0.26} d={0.26} h={0.46} tone={tone} />
      <Box x={x - 0.1} y={y - 0.1} z={z + 0.5} w={0.2} d={0.2} h={0.2} tone={head} />
    </g>
  );
}

/** A numbered marker floating above a part, keyed to the list under the drawing. */
function Num({ n, at, lift = 0.55 }: { n: number; at: P3; lift?: number }) {
  const [x0, y0] = xy(...at);
  const [x1, y1] = xy(at[0], at[1], at[2] + lift);
  return (
    <g aria-hidden="true">
      <line x1={x0} y1={y0} x2={x1} y2={y1 + 15} stroke="rgba(255,182,92,0.55)" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx={x0} cy={y0} r="2.5" fill={AMBER} />
      <circle cx={x1} cy={y1} r="15" fill="#0d0f13" stroke={AMBER} strokeWidth="1.5" />
      <text x={x1} y={y1 + 6} textAnchor="middle" className="rd-num">
        {n}
      </text>
    </g>
  );
}

function Floor({ w, d }: { w: number; d: number }) {
  return (
    <g>
      <Box x={0} y={0} z={-0.35} w={w} d={d} h={0.35} tone={FLOOR} />
      <polygon points={pts([[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0]])} fill="none" stroke="rgba(236,231,223,0.14)" />
    </g>
  );
}

function Figure({ label, steps, wide, children }: { label: string; steps: string[]; wide?: boolean; children: React.ReactNode }) {
  return (
    <figure className={`room-dio ${wide ? "is-wide" : ""}`}>
      <svg viewBox="156 72 632 446" role="img" aria-label={label}>
        {children}
      </svg>
      <figcaption>
        <ol className="room-dio-key">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

/** Room 05: one master still and one reading become a host. */
export function CloneDiorama() {
  const bars = [0.18, 0.34, 0.5, 0.28, 0.42, 0.22, 0.12];
  return (
    <Figure
      label="Isometric drawing of two lanes that meet at a small stage. Back lane: a master portrait, an edit bench and a likeness gate. Front lane: a microphone, a tray of short clips and a pace gate."
      steps={["One master still", "One edit, never a chain", "Likeness gate", "48 min of my reading", "230 clean clips", "Pace gate, 160 wpm", "The host, lip-synced"]}
    >
      <Floor w={9.2} d={5.6} />
      <Wire path={[[0.9, 1.4], [7.7, 1.4], [7.7, 2.0]]} />
      <Wire path={[[1.2, 4.0], [7.7, 4.0], [7.7, 3.6]]} delay={1.2} />

      {/* back lane: the face */}
      <Box x={0.5} y={0.85} w={0.45} d={1.1} h={0.14} tone={GRAPHITE} />
      <Box x={0.66} y={0.8} z={0.14} w={0.1} d={1.2} h={1.4} tone={GLASS} />
      <BustX x={0.765} y={1.4} z={0.34} s={1.1} />
      <Box x={2.5} y={0.8} w={1.0} d={1.2} h={0.4} tone={GRAPHITE} />
      <Box x={2.9} y={1.0} z={0.4} w={0.08} d={0.8} h={0.9} tone={GLASS} />
      <BustX x={2.985} y={1.4} z={0.5} s={0.72} />
      <Box x={3.2} y={1.75} z={0.4} w={0.16} d={0.16} h={0.16} tone={LIT} />
      <Gate x={4.7} y={0.7} />

      {/* the stage where both lanes meet */}
      <Box x={6.9} y={1.9} w={1.7} d={1.8} h={0.25} tone={SLATE} />
      <Box x={6.95} y={2.0} z={0.25} w={0.1} d={1.3} h={1.45} tone={GLASS} />
      <BustX x={7.055} y={2.65} z={0.45} s={1.15} />
      {bars.map((b, i) => (
        <Box key={i} x={7.3 + i * 0.17} y={3.3} z={0.25} w={0.1} d={0.14} h={b} tone={LIT} />
      ))}

      {/* front lane: the voice */}
      <Box x={0.8} y={3.8} w={0.4} d={0.4} h={0.06} tone={GRAPHITE} />
      <Box x={0.96} y={3.96} w={0.08} d={0.08} h={0.95} tone={GRAPHITE} />
      <Box x={0.87} y={3.87} z={0.95} w={0.26} d={0.26} h={0.38} tone={SILVER} />
      <Tile x={1.35} y={3.93} z={0.025} w={1.3} d={0.14} fill={AMBER} opacity={0.75} />
      {Array.from({ length: 24 }, (_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        return <Box key={i} x={2.9 + col * 0.26} y={3.4 + row * 0.31} w={0.19} d={0.23} h={0.06} tone={i % 5 === 2 ? LIT : PAPER} />;
      })}
      <Gate x={5.5} y={3.3} />

      <Num n={1} at={[0.7, 1.4, 1.54]} />
      <Num n={2} at={[2.95, 1.4, 1.3]} />
      <Num n={3} at={[4.78, 1.4, 1.41]} lift={0.5} />
      <Num n={4} at={[1.0, 4.0, 1.33]} />
      <Num n={5} at={[3.6, 4.0, 0.06]} lift={0.8} />
      <Num n={6} at={[5.58, 4.0, 1.41]} lift={0.5} />
      <Num n={7} at={[7.0, 2.65, 1.7]} lift={0.5} />
    </Figure>
  );
}

/** Room 08: the Karkhana line in front, Rehearsal Studio and the Taste Brain behind it. */
export function ToolsDiorama() {
  const clips: [number, number, number, string][] = [
    [0.1, 0, 0.7, AMBER], [0.9, 0, 0.5, BLUE], [1.5, 0, 0.35, CREAM],
    [0.3, 1, 0.9, BLUE], [1.3, 1, 0.5, AMBER],
    [0.1, 2, 0.4, CREAM], [0.6, 2, 0.8, AMBER], [1.5, 2, 0.3, BLUE],
    [0.2, 3, 1.5, "#5b616e"],
  ];
  const islands: [number, number, number, string][] = [
    [6.2, 0.8, 0.2, AMBER], [6.5, 1.1, 0.1, AMBER], [6.0, 1.2, 0.08, AMBER],
    [7.2, 0.7, 0.16, BLUE], [7.5, 0.95, 0.09, BLUE],
    [7.7, 1.6, 0.18, CREAM], [7.35, 1.75, 0.08, CREAM], [8.0, 1.3, 0.07, CREAM],
    [6.6, 1.75, 0.13, BLUE], [6.25, 1.7, 0.06, AMBER],
  ];
  return (
    <Figure
      label="Isometric drawing of a workshop floor. In front, a line of five stations: an intake tray, a search cabinet, a queue of tickets, a four-track timeline and a renderer. Behind it, a grey rehearsal set with a camera, and a map of dotted islands."
      steps={["Intake", "Search", "Generation queue", "Timeline editor", "Renderer", "Rehearsal Studio: the camera is chosen on the CPU", "Taste Brain: likes and rejects, as a map"]}
    >
      <Floor w={9.6} d={5.6} />
      <Wire path={[[0.9, 4.0], [8.1, 4.0]]} />
      <Wire path={[[2.6, 2.2], [2.6, 2.9], [4.1, 2.9], [4.1, 3.7]]} delay={0.8} />
      <Wire path={[[6.6, 2.1], [6.6, 3.3]]} delay={1.6} />

      {/* rehearsal set: grey blocking, two figures, one camera */}
      <Box x={1.3} y={0.5} w={2.6} d={1.7} h={0.1} tone={SLATE} />
      <Box x={1.3} y={0.5} z={0.1} w={2.6} d={0.08} h={1.05} tone={{ top: "#3a3f4b", left: "#262a33", right: "#2a2e38" }} />
      <Box x={1.3} y={0.58} z={0.1} w={0.08} d={1.62} h={1.05} tone={{ top: "#3a3f4b", left: "#1d2027", right: "#30353f" }} />
      <Box x={2.9} y={0.9} z={0.1} w={0.7} d={0.4} h={0.3} tone={GRAPHITE} />
      <Pawn x={3.2} y={1.5} z={0.1} tone={{ top: "#555b68", left: "#2c3039", right: "#3d424d" }} head={{ top: "#7b818d", left: "#444954", right: "#5c626e" }} />
      <Pawn x={1.9} y={1.2} z={0.1} tone={{ top: "#555b68", left: "#2c3039", right: "#3d424d" }} head={{ top: "#7b818d", left: "#444954", right: "#5c626e" }} />
      <polygon points={pts([[2.45, 1.95, 0.85], [1.7, 0.9, 1.0], [3.5, 0.9, 0.2]])} fill="rgba(255,182,92,0.08)" stroke="rgba(255,182,92,0.5)" strokeWidth="0.8" strokeDasharray="3 3" />
      <Box x={2.41} y={1.91} z={0.1} w={0.08} d={0.08} h={0.6} tone={GRAPHITE} />
      <Box x={2.3} y={1.8} z={0.7} w={0.3} d={0.3} h={0.26} tone={LIT} />

      {/* taste map */}
      <Box x={5.6} y={0.4} w={2.8} d={1.7} h={0.1} tone={{ top: "#12141a", left: "#0c0d11", right: "#0f1115" }} />
      <polyline points={pts([[6.2, 0.8, 0.11], [7.2, 0.7, 0.11], [7.7, 1.6, 0.11], [6.6, 1.75, 0.11], [6.2, 0.8, 0.11]])} fill="none" stroke="rgba(236,231,223,0.22)" strokeWidth="0.8" strokeDasharray="1 4" />
      {islands.map(([x, y, r, c], i) => (
        <Poly key={i} at={ring((cs, sn) => [x + cs * r, y + sn * r, 0.11])} fill={c} opacity={0.9} />
      ))}

      {/* the Karkhana line */}
      <Box x={0.4} y={3.4} w={1.1} d={1.2} h={0.16} tone={GRAPHITE} />
      <Tile x={0.48} y={3.48} z={0.165} w={0.94} d={1.04} fill="#15181e" />
      <Tile x={0.56} y={3.6} z={0.17} w={0.34} d={0.26} fill={AMBER} />
      <Tile x={0.98} y={3.75} z={0.17} w={0.34} d={0.26} fill={CREAM} opacity={0.8} />
      <Tile x={0.62} y={4.1} z={0.17} w={0.34} d={0.26} fill={BLUE} />

      <Box x={2.1} y={3.5} w={0.9} d={1.0} h={1.1} tone={GRAPHITE} />
      {Array.from({ length: 6 }, (_, i) => {
        const y = 3.58 + (i % 2) * 0.46;
        const z = 0.1 + Math.floor(i / 2) * 0.33;
        return (
          <g key={i}>
            <OnX x={3.005} y={y} z={z} d={0.38} h={0.25} fill="#1d2027" />
            <OnX x={3.01} y={y + 0.15} z={z + 0.1} d={0.08} h={0.05} fill={i === 3 ? AMBER : "#8b9099"} />
          </g>
        );
      })}

      {Array.from({ length: 5 }, (_, i) => (
        <Box key={i} x={3.5 + i * 0.24} y={3.75} w={0.05} d={0.5} h={0.38} tone={i === 4 ? LIT : PAPER} />
      ))}

      <Box x={5.0} y={3.3} w={2.1} d={1.4} h={0.14} tone={SLATE} />
      {clips.map(([x, row, w, c], i) => (
        <Tile key={i} x={5.1 + x} y={3.42 + row * 0.31} z={0.145} w={w} d={0.22} fill={c} opacity={0.9} />
      ))}
      <Tile x={6.08} y={3.36} z={0.15} w={0.03} d={1.28} fill="#fff" />

      <Box x={7.6} y={3.5} w={0.9} d={1.0} h={0.9} tone={GOLD} />
      <OnX x={8.505} y={3.65} z={0.25} d={0.7} h={0.4} fill="#6b5630" />
      {[8.75, 8.97, 9.19].map((x, i) => (
        <Box key={x} x={x} y={3.7} w={0.05} d={0.6} h={0.42} tone={{ top: "#ffd9a0", left: "#8a5a1e", right: i === 2 ? "#ffcf8f" : "#d99a4b" }} />
      ))}

      <Num n={1} at={[0.95, 4.0, 0.17]} lift={0.75} />
      <Num n={2} at={[2.55, 4.0, 1.1]} />
      <Num n={3} at={[4.0, 4.0, 0.38]} lift={0.7} />
      <Num n={4} at={[6.1, 4.0, 0.15]} lift={0.8} />
      <Num n={5} at={[8.05, 4.0, 0.9]} />
      <Num n={6} at={[2.45, 0.6, 1.15]} lift={0.5} />
      <Num n={7} at={[7.0, 1.2, 0.11]} lift={0.85} />
    </Figure>
  );
}

/** Room 09: lessons go on the shelf, every machine gets a copy, and agents queue for one lease. */
export function HarnessDiorama() {
  const spines = [AMBER, CREAM, BLUE, "#8b9099", CREAM, AMBER, "#8b9099", BLUE];
  const note = (x: number, y: number, z: number) => <Tile x={x} y={y} z={z} w={0.24} d={0.3} fill={CREAM} />;
  return (
    <Figure
      wide
      label="Isometric drawing of a room in two lanes. Back lane: a shelf of playbooks, a drawer cabinet of notes and three machines, each holding a copy of a note. Front lane: four agents waiting in line at a gate, one agent past it, and a GPU bench with one large job and one small job."
      steps={["Playbooks: 95 written procedures", "Memory notes: 345", "Synced to all three machines", "Agents read first, then wait", "One GPU lease: 2,208 turns granted", "A small job may run beside a big one"]}
    >
      <Floor w={9.2} d={5.6} />
      <Wire path={[[1.0, 1.4], [7.4, 1.4]]} />
      <Wire path={[[2.5, 2.0], [2.5, 2.9], [0.5, 2.9], [0.5, 4.0], [6.1, 4.0]]} delay={1.1} />

      {/* playbook shelf */}
      <Box x={0.45} y={0.6} w={0.5} d={1.6} h={1.5} tone={GRAPHITE} />
      {[0.12, 0.8].map((z) => (
        <g key={z}>
          <OnX x={0.955} y={0.68} z={z} d={1.44} h={0.6} fill="#14171d" />
          {spines.map((c, i) => (
            <OnX key={i} x={0.96} y={0.72 + i * 0.17} z={z} d={0.13} h={0.42 + ((i * 7 + (z > 0.5 ? 3 : 0)) % 4) * 0.04} fill={c} opacity={0.88} />
          ))}
        </g>
      ))}

      {/* note drawers, one pulled open */}
      <Box x={2.0} y={0.8} w={0.8} d={1.2} h={0.9} tone={GRAPHITE} />
      {Array.from({ length: 9 }, (_, i) => {
        const y = 0.87 + (i % 3) * 0.37;
        const z = 0.08 + Math.floor(i / 3) * 0.27;
        return (
          <g key={i}>
            <OnX x={2.805} y={y} z={z} d={0.32} h={0.21} fill="#1d2027" />
            <OnX x={2.81} y={y + 0.12} z={z + 0.08} d={0.08} h={0.05} fill="#8b9099" />
          </g>
        );
      })}
      <Box x={2.8} y={1.24} z={0.35} w={0.4} d={0.32} h={0.21} tone={{ top: "#14171d", left: "#1d2027", right: "#2a2e38" }} />
      <Box x={2.9} y={1.3} z={0.4} w={0.04} d={0.2} h={0.3} tone={LIT} />
      <Box x={3.02} y={1.3} z={0.4} w={0.04} d={0.2} h={0.24} tone={PAPER} />

      {/* three machines, a copy of the note on each */}
      <Box x={4.0} y={1.0} w={0.8} d={0.8} h={0.35} tone={GOLD} />
      {note(4.28, 1.25, 0.355)}
      <Box x={5.3} y={0.75} w={1.3} d={0.08} h={0.9} tone={GLASS} />
      <Box x={5.3} y={0.83} w={1.3} d={0.95} h={0.08} tone={GRAPHITE} />
      {note(5.83, 1.15, 0.085)}
      <Box x={7.0} y={1.0} w={0.8} d={0.8} h={0.22} tone={SILVER} />
      {note(7.28, 1.25, 0.225)}

      {/* the queue and the gate */}
      {[1.0, 1.7, 2.4, 3.1].map((x) => (
        <Pawn key={x} x={x} y={4.0} />
      ))}
      <Gate x={4.0} y={3.3} />
      <Pawn x={5.1} y={4.0} head={LIT} />

      {/* GPU bench */}
      <Box x={6.1} y={3.1} w={2.6} d={1.8} h={0.2} tone={SLATE} />
      <Box x={6.35} y={3.35} z={0.2} w={1.3} d={1.3} h={0.7} tone={GLASS} />
      <Box x={8.0} y={3.75} z={0.2} w={0.42} d={0.42} h={0.3} tone={LIT} />

      <Num n={1} at={[0.7, 1.4, 1.5]} lift={0.5} />
      <Num n={2} at={[2.4, 1.4, 0.9]} lift={0.6} />
      <Num n={3} at={[5.95, 0.8, 0.9]} lift={0.5} />
      <Num n={4} at={[2.05, 4.0, 0.7]} lift={0.6} />
      <Num n={5} at={[4.08, 4.0, 1.41]} lift={0.5} />
      <Num n={6} at={[8.2, 3.95, 0.5]} lift={0.7} />
    </Figure>
  );
}
