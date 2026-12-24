import * as THREE from "three";

/* ============================================================
   Constellation scene — every project as a node orbiting one
   core, grouped on four tilted rings (one per cluster).
   Plain three.js, no post-processing: glow is additive sprites.
   ============================================================ */

export type SceneCluster = { accent: string; count: number };

export type ConstellationOptions = {
  reducedMotion: boolean;
  /** Flat node index (clusters in order, projects in order) or null. */
  onHover: (index: number | null) => void;
  /** Screen position of the hovered node, in CSS px relative to the canvas. */
  onAnchor: (x: number, y: number) => void;
  onSelect: (index: number) => void;
};

export type ConstellationHandle = {
  setActive: (active: boolean) => void;
  highlightCluster: (cluster: number | null) => void;
  dispose: () => void;
};

type NodeRec = {
  cluster: number;
  mesh: THREE.Mesh<THREE.IcosahedronGeometry, THREE.MeshBasicMaterial>;
  glow: THREE.Sprite;
  hit: THREE.Mesh;
  target: THREE.Vector3;
  scatter: THREE.Vector3;
  scale: number;
  dim: number;
};

const RING_TILT: Array<[number, number]> = [
  [0.0, 0.12],
  [0.5, -0.3],
  [-0.35, 0.42],
  [0.22, -0.15],
];
const RING_SPEED = [0.1, -0.07, 0.05, -0.035];
const SIGNATURE = "#e08a4f";
const SIGNATURE_DEEP = "#c9682b";

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function makeGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
    grad.addColorStop(0.6, "rgba(255,255,255,0.08)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createConstellation(
  canvas: HTMLCanvasElement,
  clusters: SceneCluster[],
  opts: ConstellationOptions
): ConstellationHandle {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);

  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(x: T): T => {
    disposables.push(x);
    return x;
  };

  const glowTex = track(makeGlowTexture());

  /* ---------- core ---------- */
  const core = new THREE.Group();
  root.add(core);

  const coreMat = track(
    new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uA: { value: new THREE.Color("#3a1d0c") },
        uB: { value: new THREE.Color(SIGNATURE) },
      },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vView;
        varying vec3 vPos;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          vPos = position;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uA;
        uniform vec3 uB;
        varying vec3 vNormal;
        varying vec3 vView;
        varying vec3 vPos;
        void main() {
          float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.2);
          float band = 0.5 + 0.5 * sin(vPos.y * 14.0 + uTime * 1.6 + sin(vPos.x * 6.0 + uTime) * 1.4);
          vec3 col = mix(uA, uB, band * 0.75);
          gl_FragColor = vec4(col * (0.4 + 0.9 * fres) + uB * fres * 0.7, 1.0);
        }
      `,
    })
  );
  const coreSphere = new THREE.Mesh(track(new THREE.SphereGeometry(0.62, 48, 48)), coreMat);
  core.add(coreSphere);

  const cageGeo = track(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.0, 1)));
  const cageMat = track(
    new THREE.LineBasicMaterial({ color: SIGNATURE, transparent: true, opacity: 0.55 })
  );
  const cage = new THREE.LineSegments(cageGeo, cageMat);
  core.add(cage);

  const shellGeo = track(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.4, 0)));
  const shellMat = track(
    new THREE.LineBasicMaterial({ color: SIGNATURE_DEEP, transparent: true, opacity: 0.28 })
  );
  const shell = new THREE.LineSegments(shellGeo, shellMat);
  core.add(shell);

  const coreGlowMat = track(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: SIGNATURE_DEEP,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const coreGlow = new THREE.Sprite(coreGlowMat);
  coreGlow.scale.setScalar(5.2);
  core.add(coreGlow);

  /* ---------- rings + nodes ---------- */
  const nodeGeo = track(new THREE.IcosahedronGeometry(0.15, 1));
  const hitGeo = track(new THREE.SphereGeometry(0.46, 10, 10));
  const hitMat = track(
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );

  const nodes: NodeRec[] = [];
  const spins: THREE.Group[] = [];
  const ringMats: THREE.LineBasicMaterial[] = [];
  const ringLines: THREE.LineLoop[] = [];

  clusters.forEach((cluster, ci) => {
    const radius = 2.4 + ci * 1.15;
    const tilt = RING_TILT[ci % RING_TILT.length];
    const ring = new THREE.Group();
    ring.rotation.set(tilt[0], 0, tilt[1]);
    root.add(ring);

    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    const ringGeo = track(new THREE.BufferGeometry().setFromPoints(pts));
    const ringMat = track(
      new THREE.LineBasicMaterial({ color: cluster.accent, transparent: true, opacity: 0 })
    );
    const line = new THREE.LineLoop(ringGeo, ringMat);
    ring.add(line);
    ringMats.push(ringMat);
    ringLines.push(line);

    const spin = new THREE.Group();
    ring.add(spin);
    spins.push(spin);

    for (let j = 0; j < cluster.count; j++) {
      const a = (j / cluster.count) * Math.PI * 2 + ci * 0.7;
      const target = new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius);
      const scatter = new THREE.Vector3()
        .randomDirection()
        .multiplyScalar(9 + Math.random() * 5);

      const mat = track(
        new THREE.MeshBasicMaterial({ color: cluster.accent, transparent: true })
      );
      const mesh = new THREE.Mesh(nodeGeo, mat);
      spin.add(mesh);

      const glowMat = track(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: cluster.accent,
          transparent: true,
          opacity: 0.6,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      const glow = new THREE.Sprite(glowMat);
      glow.scale.setScalar(1.1);
      mesh.add(glow);

      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.userData.index = nodes.length;
      mesh.add(hit);

      nodes.push({ cluster: ci, mesh, glow, hit, target, scatter, scale: 1, dim: 1 });
    }
  });

  /* ---------- spokes + travelling pulses ---------- */
  const n = nodes.length;
  const spokePos = new Float32Array(n * 6);
  const spokeCol = new Float32Array(n * 6);
  const pulsePos = new Float32Array(n * 3);
  const pulseCol = new Float32Array(n * 3);
  const pulseOffset = new Float32Array(n);
  const tmpColor = new THREE.Color();
  nodes.forEach((node, k) => {
    tmpColor.set(clusters[node.cluster].accent);
    spokeCol.set([tmpColor.r * 0.15, tmpColor.g * 0.15, tmpColor.b * 0.15], k * 6);
    spokeCol.set([tmpColor.r, tmpColor.g, tmpColor.b], k * 6 + 3);
    pulseCol.set([tmpColor.r, tmpColor.g, tmpColor.b], k * 3);
    pulseOffset[k] = Math.random();
  });

  const spokeGeo = track(new THREE.BufferGeometry());
  spokeGeo.setAttribute("position", new THREE.BufferAttribute(spokePos, 3));
  spokeGeo.setAttribute("color", new THREE.BufferAttribute(spokeCol, 3));
  const spokeMat = track(
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const spokes = new THREE.LineSegments(spokeGeo, spokeMat);
  spokes.frustumCulled = false;
  root.add(spokes);

  const pulseGeo = track(new THREE.BufferGeometry());
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
  pulseGeo.setAttribute("color", new THREE.BufferAttribute(pulseCol, 3));
  const pulseMat = track(
    new THREE.PointsMaterial({
      map: glowTex,
      size: 0.34,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const pulses = new THREE.Points(pulseGeo, pulseMat);
  pulses.frustumCulled = false;
  root.add(pulses);

  /* ---------- dust ---------- */
  const DUST = 1400;
  const dustPos = new Float32Array(DUST * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < DUST; i++) {
    v.randomDirection().multiplyScalar(7 + Math.random() * 12);
    dustPos.set([v.x, v.y * 0.7, v.z], i * 3);
  }
  const dustGeo = track(new THREE.BufferGeometry());
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = track(
    new THREE.PointsMaterial({
      map: glowTex,
      color: "#cdbfa8",
      size: 0.09,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  /* ---------- state ---------- */
  let width = 1;
  let height = 1;
  let active = false;
  let raf = 0;
  let last = 0;
  let time = 0;
  let orbitTime = 0;
  let orbitFactor = 1;
  let assembleStart = -1;
  let yaw = 0.3;
  let pitch = 0.42;
  let yawVel = 0;
  let hovered: number | null = null;
  let highlight: number | null = null;
  let dragging = false;
  let moved = 0;
  let lastX = 0;
  let lastY = 0;
  let pickPending = false;
  const pointer = new THREE.Vector2(2, 2);
  const raycaster = new THREE.Raycaster();
  const hitMeshes = nodes.map((nd) => nd.hit);
  const world = new THREE.Vector3();
  const local = new THREE.Vector3();
  const dir = new THREE.Vector3();

  const resize = () => {
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0, Math.max(14.5, 6.9 / (tan * camera.aspect)));
    camera.updateProjectionMatrix();
    requestRender();
  };

  const setHover = (index: number | null) => {
    if (index === hovered) return;
    hovered = index;
    canvas.style.cursor = index === null ? "grab" : "pointer";
    opts.onHover(index);
  };

  const pick = (): number | null => {
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    return hits.length ? (hits[0].object.userData.index as number) : null;
  };

  const frame = (now: number) => {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    const still = opts.reducedMotion;

    if (assembleStart < 0) assembleStart = now;
    const sinceStart = still ? 99 : (now - assembleStart) / 1000;

    if (!still) {
      time += dt;
      orbitFactor += ((hovered === null && !dragging ? 1 : 0) - orbitFactor) * Math.min(1, dt * 6);
      orbitTime += dt * orbitFactor;
      if (!dragging) {
        yaw += yawVel + dt * 0.05 * orbitFactor;
        yawVel *= 0.93;
      }
    }

    root.rotation.set(pitch, yaw, 0);
    dust.rotation.y = time * 0.012;
    coreMat.uniforms.uTime.value = time;
    cage.rotation.set(time * 0.21, time * 0.33, 0);
    shell.rotation.set(-time * 0.11, -time * 0.17, time * 0.05);
    const breathe = 1 + Math.sin(time * 1.3) * 0.035;
    coreSphere.scale.setScalar(breathe);
    coreGlow.scale.setScalar(5.2 * breathe);

    spins.forEach((spin, i) => {
      spin.rotation.y = orbitTime * RING_SPEED[i % RING_SPEED.length];
    });

    const globalE = easeOutCubic(clamp01(sinceStart / 2.2));
    const focus = hovered !== null ? nodes[hovered].cluster : highlight;
    const k6 = still ? 1 : Math.min(1, dt * 9);

    ringMats.forEach((m, i) => {
      const goal = focus === null ? 0.34 : focus === i ? 0.85 : 0.1;
      m.opacity += (goal * globalE - m.opacity) * k6;
      ringLines[i].scale.setScalar(0.6 + 0.4 * globalE);
    });
    spokeMat.opacity = 0.3 * globalE;
    pulseMat.opacity = 0.95 * globalE;

    root.updateMatrixWorld(true);
    nodes.forEach((node, k) => {
      const e = easeOutCubic(clamp01((sinceStart - k * 0.045) / 1.7));
      node.mesh.position.copy(node.scatter).lerp(node.target, e);

      const goalScale = hovered === k ? 2.1 : 1;
      node.scale += (goalScale - node.scale) * k6;
      const goalDim = focus === null || focus === node.cluster ? 1 : 0.22;
      node.dim += (goalDim - node.dim) * k6;

      const twinkle = still ? 1 : 0.88 + 0.12 * Math.sin(time * 2.1 + k * 1.7);
      node.mesh.scale.setScalar(node.scale * (0.2 + 0.8 * e));
      node.mesh.material.opacity = node.dim * e;
      node.glow.material.opacity = 0.62 * node.dim * e * twinkle * (hovered === k ? 1.5 : 1);

      node.mesh.updateWorldMatrix(true, false);
      node.mesh.getWorldPosition(world);
      local.copy(world);
      root.worldToLocal(local);
      dir.copy(local).normalize();
      spokePos.set([dir.x * 1.05, dir.y * 1.05, dir.z * 1.05, local.x, local.y, local.z], k * 6);
      const u = (time * 0.22 + pulseOffset[k]) % 1;
      const pu = 0.12 + u * 0.88;
      pulsePos.set([local.x * pu, local.y * pu, local.z * pu], k * 3);

      if (hovered === k) {
        world.project(camera);
        opts.onAnchor((world.x * 0.5 + 0.5) * width, (-world.y * 0.5 + 0.5) * height);
      }
    });
    spokeGeo.attributes.position.needsUpdate = true;
    pulseGeo.attributes.position.needsUpdate = true;

    if (pickPending && !dragging) {
      pickPending = false;
      scene.updateMatrixWorld(true);
      setHover(pick());
    }

    renderer.render(scene, camera);
    if (active && !still) raf = requestAnimationFrame(frame);
  };

  function requestRender() {
    if (!raf && active) raf = requestAnimationFrame(frame);
  }

  /* ---------- pointer ---------- */
  const setPointer = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  };

  const onDown = (e: PointerEvent) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    yawVel = 0;
    canvas.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse") canvas.style.cursor = "grabbing";
  };

  const onMove = (e: PointerEvent) => {
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 5) {
        yaw += dx * 0.005;
        yawVel = dx * 0.005;
        if (e.pointerType === "mouse") {
          pitch = Math.min(1.0, Math.max(-0.15, pitch + dy * 0.003));
        }
      }
    } else if (e.pointerType === "mouse") {
      setPointer(e);
      pickPending = true;
    }
    requestRender();
  };

  const onUp = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    canvas.style.cursor = hovered === null ? "grab" : "pointer";
    if (moved <= 5) {
      setPointer(e);
      scene.updateMatrixWorld(true);
      const hit = pick();
      if (e.pointerType === "mouse") {
        if (hit !== null) opts.onSelect(hit);
      } else {
        // touch: first tap reveals the label (which carries the link)
        setHover(hit);
      }
    }
    requestRender();
  };

  const onCancel = () => {
    dragging = false;
  };

  const onLeave = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && !dragging) {
      pickPending = false;
      setHover(null);
      requestRender();
    }
  };

  canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onCancel);
  canvas.addEventListener("pointerleave", onLeave);

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  return {
    setActive(next: boolean) {
      if (next === active) return;
      active = next;
      if (active) {
        last = 0;
        requestRender();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    highlightCluster(cluster: number | null) {
      highlight = cluster;
      requestRender();
    },
    dispose() {
      active = false;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
      canvas.removeEventListener("pointerleave", onLeave);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
