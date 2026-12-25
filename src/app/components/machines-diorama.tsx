/** Three machines on one desk, drawn as an isometric figure. Pure SVG, no data behind it. */

const S = 46;
const OX = 400;
const OY = 150;
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

const pt = (x: number, y: number, z: number) => `${(OX + (x - y) * COS * S).toFixed(1)},${(OY + (x + y) * SIN * S - z * S).toFixed(1)}`;

type Tone = { top: string; left: string; right: string };

const DESK: Tone = { top: "#1b1e26", left: "#101217", right: "#14171d" };
const GOLD: Tone = { top: "#e9c98f", left: "#9a7c48", right: "#c2a06a" };
const GRAPHITE: Tone = { top: "#3a3f4b", left: "#1d2027", right: "#2a2e38" };
const SCREEN: Tone = { top: "#3a3f4b", left: "#1d4f66", right: "#2a2e38" };
const SILVER: Tone = { top: "#d9dde3", left: "#8b9099", right: "#b3b8c0" };

function Box({ x, y, z, w, d, h, tone }: { x: number; y: number; z: number; w: number; d: number; h: number; tone: Tone }) {
  const top = [pt(x, y, z + h), pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x, y + d, z + h)].join(" ");
  const left = [pt(x, y + d, z + h), pt(x + w, y + d, z + h), pt(x + w, y + d, z), pt(x, y + d, z)].join(" ");
  const right = [pt(x + w, y, z + h), pt(x + w, y + d, z + h), pt(x + w, y + d, z), pt(x + w, y, z)].join(" ");
  return (
    <g>
      <polygon points={left} fill={tone.left} />
      <polygon points={right} fill={tone.right} />
      <polygon points={top} fill={tone.top} />
    </g>
  );
}

function Wire({ path, delay }: { path: [number, number][]; delay: number }) {
  const points = path.map(([x, y]) => pt(x, y, 0.02)).join(" ");
  return (
    <g>
      <polyline points={points} fill="none" stroke="rgba(236,231,223,0.16)" strokeWidth="1.5" />
      <polyline className="wire-pulse" points={points} fill="none" stroke="#ffb65c" strokeWidth="2" strokeDasharray="10 150" style={{ animationDelay: `${delay}s` }} />
    </g>
  );
}

/** A label parked in an empty corner of the drawing, with a leader line to the thing it names. */
function Tag({ lx, ly, to, name, role, anchor = "start" }: { lx: number; ly: number; to: [number, number, number]; name: string; role: string; anchor?: "start" | "end" }) {
  const [tx, ty] = pt(...to).split(",").map(Number);
  const inset = anchor === "start" ? 26 : -26;
  const fromY = ly < 250 ? ly + 30 : ly - 26;
  return (
    <g>
      <polyline points={`${lx + inset},${fromY} ${tx},${ty}`} fill="none" stroke="rgba(255,182,92,0.5)" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx={tx} cy={ty} r="3" fill="#ffb65c" />
      <text x={lx} y={ly} textAnchor={anchor} className="dio-name">
        {name}
      </text>
      <text x={lx} y={ly + 21} textAnchor={anchor} className="dio-role">
        {role}
      </text>
    </g>
  );
}

export function MachinesDiorama() {
  return (
    <svg className="diorama" viewBox="140 88 600 420" role="img" aria-label="Isometric drawing of a desk with three machines wired to one shared queue: a small DGX Spark, an open laptop and a Mac mini">
      {/* desk */}
      <Box x={0} y={0} z={-0.35} w={8} d={6} h={0.35} tone={DESK} />
      <polygon points={[pt(0, 0, 0), pt(8, 0, 0), pt(8, 6, 0), pt(0, 6, 0)].join(" ")} fill="none" stroke="rgba(236,231,223,0.14)" />

      {/* wires meet at the shared queue */}
      <Wire path={[[1.7, 1.6], [1.7, 3.6], [3.6, 3.6]]} delay={0} />
      <Wire path={[[5.4, 1.4], [5.4, 3.6], [4.4, 3.6]]} delay={0.9} />
      <Wire path={[[4, 5], [4, 4]]} delay={1.8} />

      {/* DGX Spark: back left */}
      <Box x={1} y={0.9} z={0} w={1.4} d={1.4} h={0.55} tone={GOLD} />
      {/* laptop: back right */}
      <Box x={4.2} y={0.55} z={0} w={2.6} d={0.12} h={1.7} tone={SCREEN} />
      <Box x={4.2} y={0.67} z={0} w={2.6} d={1.7} h={0.1} tone={GRAPHITE} />
      {/* shared queue token: centre */}
      <Box x={3.6} y={3.2} z={0} w={0.8} d={0.8} h={0.14} tone={{ top: "#ffb65c", left: "#8a5a1e", right: "#b9792c" }} />
      {/* Mac mini: front */}
      <Box x={3.35} y={4.6} z={0} w={1.3} d={1.3} h={0.34} tone={SILVER} />

      <Tag lx={152} ly={116} to={[1.7, 1.6, 0.55]} name="DGX Spark" role="128 GB · big models" />
      <Tag lx={728} ly={116} to={[5.5, 0.6, 1.7]} name="RTX 4090 laptop" role="16 GB · the fast one" anchor="end" />
      <Tag lx={152} ly={452} to={[3.6, 5.6, 0.34]} name="Mac mini" role="always on · voices" />
      <Tag lx={728} ly={462} to={[4.4, 3.8, 0.14]} name="One GPU queue" role="tickets, memory guard" anchor="end" />
    </svg>
  );
}
