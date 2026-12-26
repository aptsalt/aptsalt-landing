import * as THREE from "three";

export type LoopScene = {
  focus: (index: number) => void;
  setActive: (on: boolean) => void;
  dispose: () => void;
};

const WARM = 0xffd9b0;
const RADIUS = 3.6;

/** A ring of stations around a graph. The graph is an illustration, not the real data. */
export function createLoop(canvas: HTMLCanvasElement, count: number): LoopScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 2, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xfff1e0, 0x141218, 1.4));
  const key = new THREE.DirectionalLight(0xffe2c2, 1.8);
  key.position.set(3, 6, 4);
  scene.add(key);

  // Fixed pseudo-random numbers keep the graph the same on every visit.
  let seed = 11;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const points = Array.from({ length: 220 }, () => {
    const u = random() * Math.PI * 2;
    const v = Math.acos(2 * random() - 1);
    const r = 0.5 + Math.cbrt(random()) * 1.3;
    return new THREE.Vector3(r * Math.sin(v) * Math.cos(u), r * Math.cos(v) * 0.7, r * Math.sin(v) * Math.sin(u));
  });
  const links = points.flatMap((p, i) => points.slice(i + 1).filter((q) => p.distanceTo(q) < 0.55).flatMap((q) => [p, q]));
  const graph = new THREE.Group();
  graph.position.y = 0.9;
  graph.add(
    new THREE.Points(new THREE.BufferGeometry().setFromPoints(points), new THREE.PointsMaterial({ color: WARM, size: 0.07 })),
    new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(links), new THREE.LineBasicMaterial({ color: WARM, transparent: true, opacity: 0.22 })),
  );
  scene.add(graph);

  const spot = (turn: number) => new THREE.Vector3(Math.sin(turn * Math.PI * 2) * RADIUS, 0, Math.cos(turn * Math.PI * 2) * RADIUS);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(RADIUS, 0.025, 8, 160),
    new THREE.MeshStandardMaterial({ color: 0x55504a, roughness: 0.6 }),
  );
  ring.rotation.x = Math.PI / 2;
  scene.add(ring);
  const nodes = Array.from({ length: count }, (_, i) => {
    const node = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.5, 0.3, 40),
      new THREE.MeshStandardMaterial({ color: 0x4a4540, roughness: 0.5, metalness: 0.3, emissive: 0x000000 }),
    );
    node.position.copy(spot(i / count));
    scene.add(node);
    return node;
  });
  const signal = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 20), new THREE.MeshBasicMaterial({ color: WARM }));
  scene.add(signal);

  let focused = 0;
  let turn = 0;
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
    const distance = Math.max(11.5, 17 / camera.aspect);
    camera.position.set(0, distance * 0.48, distance * 0.88);
    camera.lookAt(0, 0.2, 0);
    graph.rotation.y = t * 0.12;
    // The signal always travels forwards round the ring to the chosen station.
    const ahead = (focused / count - turn + 1) % 1;
    turn = (turn + (ahead < 0.999 ? ahead * 0.06 : 0)) % 1;
    signal.position.copy(spot(turn)).setY(0.35);
    nodes.forEach((node, i) => {
      const on = i === focused;
      node.material.emissive.setHex(on ? 0x8a5f34 : 0x000000);
      node.position.y += ((on ? 0.3 : 0) - node.position.y) * 0.12;
    });
    renderer.render(scene, camera);
  };

  return {
    focus: (index) => {
      focused = index;
    },
    setActive: (on) => {
      if (on === active) return;
      active = on;
      renderer.setAnimationLoop(on ? frame : null);
    },
    dispose: () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      scene.traverse((node) => {
        if (node instanceof THREE.Mesh || node instanceof THREE.Points || node instanceof THREE.LineSegments) node.geometry.dispose();
      });
      renderer.dispose();
    },
  };
}
