import * as THREE from "three";
import { SparkRenderer, SplatMesh } from "@sparkjsdev/spark";

export type StudioSplat = {
  setPointer: (x: number, y: number) => void;
  setActive: (on: boolean) => void;
  dispose: () => void;
};

/**
 * A splat predicted from one still only holds up close to the original viewpoint,
 * so the camera sways inside a small window in front of it.
 */
export async function createStudioSplat(canvas: HTMLCanvasElement, url: string, depth: number): Promise<StudioSplat> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x07080a, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 100);
  scene.add(new SparkRenderer({ renderer }));
  const mesh = new SplatMesh({ url });
  // The model writes OpenCV coordinates (y down, z forward).
  mesh.rotation.x = Math.PI;
  scene.add(mesh);
  await mesh.initialized;

  let pointerX = 0;
  let pointerY = 0;
  let x = 0;
  let y = 0;
  let active = false;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const frame = (time: number) => {
    const t = time / 1000;
    x += (pointerX * 0.22 + Math.sin(t * 0.5) * 0.09 - x) * 0.05;
    y += (-pointerY * 0.1 - y) * 0.05;
    camera.position.set(x * depth * 0.6, y * depth * 0.6, 0);
    camera.lookAt(0, 0, -depth);
    renderer.render(scene, camera);
  };

  return {
    setPointer: (px, py) => {
      pointerX = px;
      pointerY = py;
    },
    setActive: (on) => {
      if (on === active) return;
      active = on;
      renderer.setAnimationLoop(on ? frame : null);
    },
    dispose: () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      mesh.dispose();
      renderer.dispose();
    },
  };
}
