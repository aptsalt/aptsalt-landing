import * as THREE from "three";

/**
 * One particle sculpture that re-forms as the page scrolls.
 * Each shape is a set of xyz targets plus a phase (w) that a light pulse travels along.
 */

export type StoryState = {
  /** Shape position as a float: 2.4 is 40% of the way from shape 2 to shape 3. */
  shape: number;
  /** 1 when a chapter opening is centred in the viewport, 0 while reading lists. */
  focus: number;
  /** 0 keeps the sculpture centred, 1 moves it to the right half. */
  side: number;
  /** 1 when a drawing or a list fills the viewport, so the sculpture steps back behind it. */
  quiet: number;
};

export type StoryScene = {
  setState: (s: StoryState) => void;
  dispose: () => void;
};

export const SHAPE_COUNT = 7;

const PALETTE = ["#ffd9b0", "#9aa6ff", "#62ccff", "#63e2ac", "#ffb65c", "#e9e4da", "#ffd9b0"];

const mulberry = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

type V3 = [number, number, number];
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const bezier = (a: V3, b: V3, c: V3, d: V3, t: number): V3 => {
  const ab = lerp3(a, b, t);
  const bc = lerp3(b, c, t);
  const cd = lerp3(c, d, t);
  return lerp3(lerp3(ab, bc, t), lerp3(bc, cd, t), t);
};

type Writer = (i: number, p: V3, phase: number) => void;
type Shape = (n: number, rnd: () => number, put: Writer) => void;

const gauss = (rnd: () => number) => {
  const u = Math.max(rnd(), 1e-6);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/** 0 and 6: a dense seed with three faint orbits. */
const seed: Shape = (n, rnd, put) => {
  for (let i = 0; i < n; i++) {
    if (rnd() < 0.68) {
      const s = 0.42;
      put(i, [gauss(rnd) * s, gauss(rnd) * s, gauss(rnd) * s], rnd());
    } else {
      const ring = Math.floor(rnd() * 3);
      const r = 1.55 + ring * 0.42 + gauss(rnd) * 0.012;
      const a = rnd() * Math.PI * 2;
      const tilt = [0.5, -0.9, 1.3][ring];
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * Math.sin(tilt);
      const z = Math.sin(a) * r * Math.cos(tilt);
      put(i, [x, y, z], a / (Math.PI * 2));
    }
  }
};

/** 1: a layered network, signal moving left to right. */
const network: Shape = (n, rnd, put) => {
  const counts = [5, 8, 12, 8, 5];
  const layers: V3[][] = counts.map((count, l) => {
    const x = -3 + (6 / (counts.length - 1)) * l;
    return Array.from({ length: count }, (_, k) => {
      const r = 0.6 * Math.sqrt(k + 0.6);
      const a = k * 2.399963;
      return [x, Math.cos(a) * r, Math.sin(a) * r] as V3;
    });
  });
  for (let i = 0; i < n; i++) {
    const l = Math.floor(rnd() * (counts.length - 1));
    const a = layers[l][Math.floor(rnd() * layers[l].length)];
    const b = layers[l + 1][Math.floor(rnd() * layers[l + 1].length)];
    if (rnd() < 0.42) {
      const node = rnd() < 0.5 ? a : b;
      const s = 0.04;
      put(i, [node[0] + gauss(rnd) * s, node[1] + gauss(rnd) * s, node[2] + gauss(rnd) * s], (node[0] + 3) / 6);
    } else {
      const t = rnd();
      const p = lerp3(a, b, t);
      put(i, [p[0], p[1] + gauss(rnd) * 0.008, p[2] + gauss(rnd) * 0.008], (p[0] + 3) / 6);
    }
  }
};

/** 2: many requests in, one router, five providers out. */
const flow: Shape = (n, rnd, put) => {
  const hub: V3 = [0, 0, 0];
  const ins: V3[] = Array.from({ length: 9 }, (_, k) => [-3.3, -1.7 + (3.4 / 8) * k, Math.sin(k * 1.9) * 0.9]);
  const outs: V3[] = Array.from({ length: 5 }, (_, k) => [3.3, -1.5 + (3 / 4) * k, Math.cos(k * 2.3) * 0.6]);
  for (let i = 0; i < n; i++) {
    const u = rnd();
    const j = 0.014;
    if (u < 0.44) {
      const a = ins[Math.floor(rnd() * ins.length)];
      const t = rnd();
      const p = bezier(a, [a[0] + 1.9, a[1], a[2]], [hub[0] - 1.5, 0, 0], hub, t);
      put(i, [p[0], p[1] + gauss(rnd) * j, p[2] + gauss(rnd) * j], t * 0.5);
    } else if (u < 0.56) {
      const a = rnd() * Math.PI * 2;
      const r = 0.36 + gauss(rnd) * 0.012;
      put(i, [gauss(rnd) * 0.02, Math.cos(a) * r, Math.sin(a) * r], 0.5);
    } else {
      const b = outs[Math.floor(rnd() * outs.length)];
      const t = rnd();
      const p = bezier(hub, [1.5, 0, 0], [b[0] - 1.9, b[1], b[2]], b, t);
      put(i, [p[0], p[1] + gauss(rnd) * j, p[2] + gauss(rnd) * j], 0.5 + t * 0.5);
    }
  }
};

const TILT = 0.95;
const tilt = (p: V3): V3 => [
  p[0],
  p[1] * Math.cos(TILT) - p[2] * Math.sin(TILT),
  p[1] * Math.sin(TILT) + p[2] * Math.cos(TILT),
];

/** 3: a closed chain of blocks, each linked to the next. */
const chain: Shape = (n, rnd, put) => {
  const blocks = 9;
  const radius = 2.15;
  const half = 0.33;
  const edges: [V3, V3][] = [];
  const c = [-1, 1];
  for (const a of c) for (const b of c) {
    edges.push([[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]]);
  }
  for (let i = 0; i < n; i++) {
    const k = Math.floor(rnd() * blocks);
    const ang = (k / blocks) * Math.PI * 2;
    const next = ((k + 1) / blocks) * Math.PI * 2;
    if (rnd() < 0.8) {
      const [a, b] = edges[Math.floor(rnd() * edges.length)];
      const e = lerp3(a, b, rnd());
      const lx = e[0] * half;
      const ly = e[1] * half;
      const lz = e[2] * half;
      const cos = Math.cos(-ang);
      const sin = Math.sin(-ang);
      const x = Math.cos(ang) * radius + lx * cos - lz * sin;
      const z = Math.sin(ang) * radius + lx * sin + lz * cos;
      put(i, tilt([x, ly, z]), k / blocks);
    } else {
      const t = 0.2 + rnd() * 0.6;
      const a = ang + (next - ang) * t;
      put(i, tilt([Math.cos(a) * radius, gauss(rnd) * 0.008, Math.sin(a) * radius]), (k + t) / blocks);
    }
  }
};

/** 4: a dotted world with signals rising from it. */
const globe: Shape = (n, rnd, put) => {
  const r = 1.75;
  const spikes: V3[] = Array.from({ length: 14 }, () => {
    const y = rnd() * 1.6 - 0.8;
    const a = rnd() * Math.PI * 2;
    const s = Math.sqrt(1 - y * y);
    return [Math.cos(a) * s, y, Math.sin(a) * s];
  });
  const surface = Math.floor(n * 0.78);
  for (let i = 0; i < n; i++) {
    if (i < surface) {
      const y = 1 - (2 * (i + 0.5)) / surface;
      const s = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      put(i, [Math.cos(a) * s * r, y * r, Math.sin(a) * s * r], (y + 1) / 2);
    } else if (rnd() < 0.5) {
      const d = spikes[Math.floor(rnd() * spikes.length)];
      const h = r + rnd() * 0.75;
      put(i, [d[0] * h, d[1] * h, d[2] * h], rnd());
    } else {
      const a = rnd() * Math.PI * 2;
      const rr = 2.55 + gauss(rnd) * 0.01;
      put(i, [Math.cos(a) * rr, Math.sin(a) * rr * 0.32, Math.sin(a) * rr * 0.95], a / (Math.PI * 2));
    }
  }
};

/** 5: a road of parallel tracks with six markers along it. */
const road: Shape = (n, rnd, put) => {
  const lanes = 11;
  const marks = [0.04, 0.24, 0.42, 0.58, 0.78, 0.96];
  for (let i = 0; i < n; i++) {
    if (rnd() < 0.82) {
      const u = rnd();
      const lane = Math.floor(rnd() * lanes) / (lanes - 1) - 0.5;
      const x = -3.4 + 6.8 * u;
      const y = Math.sin(u * Math.PI * 2.2) * 0.42 - 0.2;
      put(i, [x, y + lane * 0.1, lane * 1.7], u);
    } else {
      const u = marks[Math.floor(rnd() * marks.length)];
      const x = -3.4 + 6.8 * u;
      const y = Math.sin(u * Math.PI * 2.2) * 0.42 - 0.2;
      put(i, [x + gauss(rnd) * 0.012, y + rnd() * 1.5, gauss(rnd) * 0.012], u);
    }
  }
};

const SHAPES: Shape[] = [seed, network, flow, chain, globe, road, seed];

const VERT = /* glsl */ `
  attribute vec4 aFrom;
  attribute vec4 aTo;
  attribute vec3 aRand;
  uniform float uT;
  uniform float uTime;
  uniform float uSize;
  uniform float uStill;
  uniform float uIntro;
  varying float vGlow;
  void main() {
    float t = clamp((uT - aRand.x * 0.35) / 0.65, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 p = mix(aFrom.xyz, aTo.xyz, t);
    float bulge = sin(t * 3.14159265);
    vec3 drift = vec3(
      sin(aRand.y * 41.0 + uTime * 0.61),
      cos(aRand.z * 37.0 + uTime * 0.53),
      sin(aRand.x * 53.0 + uTime * 0.47)
    );
    p += drift * (bulge * 0.85 + 0.014) * (1.0 - uStill);
    // Arrival: every particle starts far out, swirls in and settles into the first shape.
    float gather = clamp((uIntro - aRand.z * 0.45) / 0.55, 0.0, 1.0);
    float away = pow(1.0 - gather, 3.0);
    float turn = away * 2.4;
    p.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p.xz;
    p += (normalize(p + drift * 0.6 + 0.001) * (3.0 + aRand.x * 4.5) + vec3(0.0, 2.2, 0.0)) * away;
    float phase = mix(aFrom.w, aTo.w, t);
    float pulse = pow(0.5 + 0.5 * sin(6.2831853 * (phase * 1.5 - uTime * 0.22)), 8.0) * (1.0 - uStill);
    vGlow = pulse;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (0.55 + aRand.y * 0.9) * (1.0 + pulse * 0.9) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform float uT;
  uniform float uOpacity;
  varying float vGlow;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uColA, uColB, uT);
    col = mix(col, vec3(1.0), vGlow * 0.45);
    gl_FragColor = vec4(col, a * a * uOpacity * (0.42 + vGlow * 0.58));
  }
`;

export const createStory = (canvas: HTMLCanvasElement, opts: { reducedMotion: boolean }): StoryScene => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 10.5);

  const small = window.innerWidth < 760;
  const count = small ? 5200 : 11000;
  const rnd = mulberry(20261224);
  const targets = SHAPES.map((shape, s) => {
    const buf = new Float32Array(count * 4);
    const r = mulberry(1000 + s * 77);
    shape(count, r, (i, p, phase) => {
      buf[i * 4] = p[0];
      buf[i * 4 + 1] = p[1];
      buf[i * 4 + 2] = p[2];
      buf[i * 4 + 3] = phase;
    });
    return buf;
  });
  const rand = new Float32Array(count * 3);
  for (let i = 0; i < rand.length; i++) rand[i] = rnd();

  const geometry = new THREE.BufferGeometry();
  const from = new THREE.BufferAttribute(new Float32Array(targets[0]), 4);
  const to = new THREE.BufferAttribute(new Float32Array(targets[1]), 4);
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute("aFrom", from);
  geometry.setAttribute("aTo", to);
  geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 3));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);

  const colours = PALETTE.map((c) => new THREE.Color(c));
  const uniforms = {
    uT: { value: 0 },
    uTime: { value: 0 },
    uSize: { value: 1 },
    uStill: { value: opts.reducedMotion ? 1 : 0 },
    uIntro: { value: opts.reducedMotion ? 1 : 0 },
    uOpacity: { value: 0 },
    uColA: { value: colours[0].clone() },
    uColB: { value: colours[1].clone() },
  };
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geometry, material);
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  let pair = 0;
  const loadPair = (index: number) => {
    pair = index;
    (from.array as Float32Array).set(targets[index]);
    (to.array as Float32Array).set(targets[index + 1]);
    from.needsUpdate = true;
    to.needsUpdate = true;
    uniforms.uColA.value.copy(colours[index]);
    uniforms.uColB.value.copy(colours[index + 1]);
  };

  const target: StoryState = { shape: 0, focus: 1, side: 0, quiet: 0 };
  let shown = 0;
  let side = 0;
  let opacity = 0;
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    uniforms.uSize.value = (h * dpr) / 28;
  };
  resize();
  window.addEventListener("resize", resize);

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX / window.innerWidth - 0.5;
    ty = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  const clock = new THREE.Clock();
  let frame = 0;
  let running = false;

  const render = () => {
    const elapsed = clock.getDelta();
    const dt = Math.min(elapsed, 0.05);
    const time = clock.elapsedTime;
    const ease = opts.reducedMotion ? 1 : 1 - Math.exp(-dt * 5);

    const max = SHAPE_COUNT - 1 - 1e-4;
    const want = Math.min(Math.max(target.shape, 0), max);
    shown += (want - shown) * ease;
    const index = Math.min(Math.floor(shown), SHAPE_COUNT - 2);
    if (index !== pair) loadPair(index);
    uniforms.uT.value = shown - index;
    uniforms.uTime.value = time;
    // The arrival plays once, and only for visitors who land on the opening.
    uniforms.uIntro.value = target.shape > 0.4 ? 1 : Math.min(1, uniforms.uIntro.value + Math.min(elapsed, 0.25) / 3.2);

    const narrow = camera.aspect < 1;
    side += ((narrow ? 0 : target.side) - side) * ease;
    const lift = narrow ? 0.5 : 0.36 + 0.44 * target.side;
    const wantOpacity = ((narrow ? 0.16 : 0.2) + target.focus * lift) * (1 - 0.72 * target.quiet);
    opacity += (wantOpacity - opacity) * ease;
    uniforms.uOpacity.value = opacity;

    const halfWidth = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;
    group.position.x = side * halfWidth * 0.5;
    group.position.y = narrow ? 1.2 : 0;
    const scale = narrow ? 0.62 : Math.min(1, 0.72 + camera.aspect * 0.16);
    group.scale.setScalar(scale);

    px += (tx - px) * ease * 0.6;
    py += (ty - py) * ease * 0.6;
    const sway = opts.reducedMotion ? 0.35 : Math.sin(time * 0.13) * 0.42 + time * 0.02;
    group.rotation.y = sway + px * 0.5;
    group.rotation.x = 0.16 + py * 0.3;

    renderer.render(scene, camera);
  };

  const loop = () => {
    render();
    frame = requestAnimationFrame(loop);
  };
  const start = () => {
    if (running) return;
    running = true;
    clock.getDelta();
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);
  start();

  return {
    setState: (s) => {
      target.shape = s.shape;
      target.focus = s.focus;
      target.side = s.side;
      target.quiet = s.quiet;
    },
    dispose: () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
};
