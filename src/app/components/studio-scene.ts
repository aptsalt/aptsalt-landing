import * as THREE from "three";

export type StudioScene = {
  focus: (index: number) => void;
  setPointer: (x: number) => void;
  setActive: (on: boolean) => void;
  pick: (x: number, y: number) => number | null;
  dispose: () => void;
};

const WARM = 0xffd9b0;

// Stations sit on a U-shaped line so the whole process reads left to right.
const SPOTS: [number, number][] = [
  [-6, -1.6],
  [-4, 1.2],
  [-1.9, -1.2],
  [0, 1.6],
  [2.1, -1.2],
  [4.1, 1.2],
  [6, -1.6],
];

const body = new THREE.MeshStandardMaterial({ color: 0x3a3733, roughness: 0.55, metalness: 0.35 });
const dark = new THREE.MeshStandardMaterial({ color: 0x17161a, roughness: 0.7, metalness: 0.2 });
const pale = new THREE.MeshStandardMaterial({ color: 0xd9d2c5, roughness: 0.6 });
const glow = new THREE.MeshStandardMaterial({ color: WARM, emissive: WARM, emissiveIntensity: 0.8, roughness: 0.4 });

function box(w: number, h: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  return mesh;
}

function cylinder(top: number, bottom: number, height: number, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, 32), material);
  mesh.position.set(x, y, z);
  return mesh;
}

type Built = { group: THREE.Group; tick: (t: number) => void };

function screen(map: THREE.Texture, w: number, h: number) {
  const g = new THREE.Group();
  g.add(box(w + 0.1, h + 0.1, 0.08, dark));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false }));
  face.position.z = 0.045;
  g.add(face);
  return g;
}

function build(index: number, still: THREE.Texture, take: THREE.Texture): Built {
  const group = new THREE.Group();
  let tick: Built["tick"] = () => undefined;

  if (index === 0) {
    const cards = Array.from({ length: 9 }, (_, i) => {
      const card = box(0.9, 0.05, 0.65, i % 3 === 0 ? glow : pale, 0, 0.3 + i * 0.11, 0);
      group.add(card);
      return card;
    });
    tick = (t) => cards.forEach((c, i) => (c.rotation.y = Math.sin(t * 0.8 + i * 0.5) * 0.22));
  } else if (index === 1) {
    group.add(box(0.95, 1.25, 0.8, body, 0, 0.85, 0));
    const slots = Array.from({ length: 6 }, (_, i) => {
      const slot = box(0.75, 0.06, 0.02, glow.clone(), 0, 0.42 + i * 0.17, 0.41);
      group.add(slot);
      return slot;
    });
    tick = (t) =>
      slots.forEach((s, i) => ((s.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.25 + Math.max(0, Math.sin(t * 2.4 - i * 0.8))));
  } else if (index === 2) {
    const frame = screen(still, 1.1, 1.1);
    frame.position.set(0, 1.05, -0.2);
    group.add(frame);
    group.add(cylinder(0.04, 0.06, 0.5, body, 0, 0.3, -0.2));
    const camera = new THREE.Group();
    camera.add(box(0.36, 0.26, 0.3, dark));
    const lens = cylinder(0.09, 0.11, 0.16, body, 0, 0, -0.22);
    lens.rotation.x = Math.PI / 2;
    camera.add(lens);
    camera.position.set(0.45, 0.62, 0.65);
    group.add(camera, cylinder(0.02, 0.1, 0.5, body, 0.45, 0.25, 0.65));
  } else if (index === 3) {
    group.add(cylinder(0.28, 0.34, 0.1, body, 0, 0.1, 0), cylinder(0.04, 0.04, 0.8, body, 0, 0.55, 0));
    const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.3, 8, 24), pale);
    head.position.y = 1.25;
    group.add(head, cylinder(0.215, 0.215, 0.06, glow, 0, 1.1, 0));
    const bars = Array.from({ length: 12 }, (_, i) => {
      const side = i < 6 ? -1 : 1;
      const bar = box(0.06, 0.4, 0.06, glow, side * (0.38 + (i % 6) * 0.11), 1.2, 0);
      group.add(bar);
      return bar;
    });
    tick = (t) => bars.forEach((b, i) => (b.scale.y = 0.25 + Math.abs(Math.sin(t * 3 + i * 1.7) * Math.cos(t * 1.3 + i))));
  } else if (index === 4) {
    const monitor = screen(take, 0.95, 1.7);
    monitor.position.set(0, 1.25, 0);
    group.add(monitor, cylinder(0.05, 0.05, 0.3, body, 0, 0.3, 0), cylinder(0.35, 0.4, 0.08, body, 0, 0.1, 0));
  } else if (index === 5) {
    const small = box(0.3, 0.3, 0.3, pale, -0.45, 0.35, 0);
    const large = box(0.62, 0.62, 0.62, body, 0.45, 0.51, 0);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.045, 16, 48), glow);
    ring.position.set(0, 1.15, 0);
    group.add(small, large, ring);
    tick = (t) => {
      ring.position.x = Math.sin(t * 0.9) * 0.45;
      small.rotation.y = large.rotation.y = t * 0.4;
    };
  } else {
    const dial = cylinder(0.55, 0.55, 0.12, pale, 0, 0.95, 0);
    dial.rotation.x = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 16, 48), body);
    rim.position.y = 0.95;
    const needle = new THREE.Group();
    needle.add(box(0.035, 0.42, 0.02, dark, 0, 0.2, 0));
    needle.position.set(0, 0.95, 0.09);
    group.add(dial, rim, needle, cylinder(0.05, 0.08, 0.4, body, 0, 0.2, 0), box(0.12, 0.12, 0.05, glow, 0, 0.95, 0.09));
    tick = (t) => (needle.rotation.z = -0.6 + Math.sin(t * 1.1) * 0.35);
  }
  return { group, tick };
}

export function createStudio(canvas: HTMLCanvasElement, stillUrl: string, takeVideo: HTMLVideoElement): StudioScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 2, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xfff1e0, 0x141218, 1.1));
  const key = new THREE.DirectionalLight(0xffe2c2, 2.2);
  key.position.set(-4, 8, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 1024);
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 6, bottom: -6 });
  scene.add(key);

  const still = new THREE.TextureLoader().load(stillUrl);
  still.colorSpace = THREE.SRGBColorSpace;
  const take = new THREE.VideoTexture(takeVideo);
  take.colorSpace = THREE.SRGBColorSpace;

  const floor = box(15, 0.2, 6, dark, 0, -0.12, 0);
  floor.receiveShadow = true;
  scene.add(floor);

  const stations = SPOTS.map(([x, z], index) => {
    const built = build(index, still, take);
    built.group.position.set(x, 0, z);
    built.group.traverse((node) => {
      if (node instanceof THREE.Mesh) node.castShadow = true;
      node.userData.station = index;
    });
    const pad = cylinder(0.9, 0.95, 0.06, body.clone(), x, 0.01, z);
    pad.receiveShadow = true;
    pad.userData.station = index;
    scene.add(pad, built.group);
    return { ...built, pad };
  });

  const path = new THREE.CatmullRomCurve3(SPOTS.map(([x, z]) => new THREE.Vector3(x, 0.08, z)));
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.03, 8), body));
  const packets = Array.from({ length: 4 }, () => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), glow);
    scene.add(p);
    return p;
  });

  let focused = 0;
  let pointer = 0;
  let active = false;
  let aimX = 0;
  let swing = 0;
  const raycaster = new THREE.Raycaster();
  const clock = new THREE.Timer();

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

  const frame = () => {
    clock.update();
    const t = clock.getElapsed();
    // Narrow screens cannot fit the whole line, so the camera travels to the chosen station.
    const narrow = camera.aspect < 1.4;
    const goal = narrow ? SPOTS[focused][0] : SPOTS[focused][0] * 0.12;
    aimX += (goal - aimX) * 0.06;
    swing += (pointer - swing) * 0.05;
    const distance = narrow ? 9 / Math.min(1, camera.aspect) : Math.max(12.5, 33 / camera.aspect);
    camera.position.set(aimX + swing * 2.2, distance * 0.42, distance * 0.91);
    camera.lookAt(aimX, 0.5, 0);
    stations.forEach((station, i) => {
      station.tick(t);
      const on = i === focused;
      station.group.position.y += ((on ? 0.25 : 0) - station.group.position.y) * 0.1;
      (station.pad.material as THREE.MeshStandardMaterial).emissive.setHex(on ? 0x6b4a2a : 0x000000);
    });
    packets.forEach((p, i) => p.position.copy(path.getPointAt((t * 0.07 + i / packets.length) % 1)));
    renderer.render(scene, camera);
  };

  return {
    focus: (index) => (focused = index),
    setPointer: (x) => (pointer = x),
    setActive: (on) => {
      if (on === active) return;
      active = on;
      renderer.setAnimationLoop(on ? frame : null);
    },
    pick: (x, y) => {
      raycaster.setFromCamera(new THREE.Vector2(x, y), camera);
      const hit = raycaster.intersectObjects(scene.children, true).find((h) => typeof h.object.userData.station === "number");
      return hit ? (hit.object.userData.station as number) : null;
    },
    dispose: () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      still.dispose();
      take.dispose();
      scene.traverse((node) => {
        if (node instanceof THREE.Mesh) node.geometry.dispose();
      });
      renderer.dispose();
    },
  };
}
