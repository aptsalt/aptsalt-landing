import * as THREE from "three";
import { SparkRenderer, SplatMesh } from "@sparkjsdev/spark";

export type WorldScene = {
  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  setActive: (on: boolean) => void;
  dispose: () => void;
};

type Key = { pos: [number, number, number]; yaw: number; pitch: number };

// The splat was trained from views around one master camera (Z up, metres).
// The path stays inside that cloud of views, where the reconstruction is sharp.
const KEYS: Key[] = [
  { pos: [-3.5, -1.0, 1.62], yaw: 6, pitch: -7 },
  { pos: [-2.9, -0.9, 1.5], yaw: 12, pitch: -6 },
  { pos: [-2.6, -0.7, 1.42], yaw: 34, pitch: -9 },
];
const YAW_RANGE: [number, number] = [-20, 54];
const PITCH_RANGE: [number, number] = [-18, 3];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function sample(p: number): Key {
  const scaled = clamp(p, 0, 1) * (KEYS.length - 1);
  const i = Math.min(KEYS.length - 2, Math.floor(scaled));
  const t = smooth(scaled - i);
  const a = KEYS[i];
  const b = KEYS[i + 1];
  return {
    pos: [mix(a.pos[0], b.pos[0], t), mix(a.pos[1], b.pos[1], t), mix(a.pos[2], b.pos[2], t)],
    yaw: mix(a.yaw, b.yaw, t),
    pitch: mix(a.pitch, b.pitch, t),
  };
}

export async function createWorld(canvas: HTMLCanvasElement, url: string): Promise<WorldScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x07080a, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 16 / 9, 0.05, 100);
  camera.up.set(0, 0, 1);

  const spark = new SparkRenderer({ renderer });
  scene.add(spark);
  const mesh = new SplatMesh({ url });
  scene.add(mesh);
  await mesh.initialized;

  let progress = 0;
  let pointerX = 0;
  let pointerY = 0;
  let active = false;
  let disposed = false;
  const current = sample(0);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the horizontal view steady on tall screens so the room does not crop to a slit.
    camera.fov = w / h < 1.2 ? 72 : 55;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const target = new THREE.Vector3();
  const frame = () => {
    if (!active || disposed) return;
    const goal = sample(progress);
    const ease = 0.085;
    for (let i = 0; i < 3; i++) current.pos[i] = mix(current.pos[i], goal.pos[i], ease);
    current.yaw = mix(current.yaw, clamp(goal.yaw - pointerX * 5, ...YAW_RANGE), ease);
    current.pitch = mix(current.pitch, clamp(goal.pitch - pointerY * 3, ...PITCH_RANGE), ease);

    const yaw = THREE.MathUtils.degToRad(current.yaw);
    const pitch = THREE.MathUtils.degToRad(current.pitch);
    camera.position.set(current.pos[0], current.pos[1], current.pos[2]);
    target.set(
      current.pos[0] + Math.cos(pitch) * Math.cos(yaw),
      current.pos[1] + Math.cos(pitch) * Math.sin(yaw),
      current.pos[2] + Math.sin(pitch)
    );
    camera.lookAt(target);
    renderer.render(scene, camera);
  };

  return {
    setProgress: (p) => {
      progress = p;
    },
    setPointer: (x, y) => {
      pointerX = x;
      pointerY = y;
    },
    setActive: (on) => {
      if (on === active || disposed) return;
      active = on;
      renderer.setAnimationLoop(on ? frame : null);
    },
    dispose: () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      observer.disconnect();
      mesh.dispose();
      renderer.dispose();
    },
  };
}
