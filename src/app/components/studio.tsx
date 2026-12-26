"use client";

import { useEffect, useRef, useState } from "react";
import { LoopVideo } from "./loop-video";
import { STATIONS } from "./studio-data";
import type { StudioScene } from "./studio-scene";
import type { StudioSplat } from "./studio-splat";
import "./studio.css";

const BASE = "/aptsalt-landing/workshop";
const SPLAT_URL = "/aptsalt-landing/splat/studio.splat";
/** Distance in metres from the source camera to the seated figure. */
const SPLAT_DEPTH = 0.8;

/** Loads a WebGL scene when its box comes near the screen and pauses it when it leaves. */
function useScene<T extends { setActive: (on: boolean) => void; dispose: () => void }>(create: () => Promise<T>) {
  const boxRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<T | null>(null);
  const [ready, setReady] = useState(false);
  const createRef = useRef(create);

  useEffect(() => {
    const element = boxRef.current;
    if (!element || !("WebGL2RenderingContext" in window)) return;
    let cancelled = false;
    let loading = false;
    let visible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        sceneRef.current?.setActive(visible);
        if (!visible || loading) return;
        loading = true;
        createRef
          .current()
          .then((scene) => {
            if (cancelled) return scene.dispose();
            sceneRef.current = scene;
            scene.setActive(visible);
            setReady(true);
          })
          // The still image underneath stays if the scene cannot load.
          .catch(() => undefined);
      },
      { rootMargin: "20% 0px" }
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  return { boxRef, sceneRef, ready };
}

function Pipeline() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const takeRef = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const { boxRef, sceneRef, ready } = useScene<StudioScene>(async () => {
    const { createStudio } = await import("./studio-scene");
    const video = takeRef.current!;
    void video.play().catch(() => undefined);
    return createStudio(canvasRef.current!, `${BASE}/clone-studio.webp`, video);
  });

  useEffect(() => {
    sceneRef.current?.focus(index);
  }, [index, ready, sceneRef]);

  useEffect(() => {
    if (held || !ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % STATIONS.length), 5200);
    return () => window.clearInterval(timer);
  }, [held, ready]);

  const choose = (next: number) => {
    setHeld(true);
    setIndex(next);
  };
  const toScene = (event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return [((event.clientX - rect.left) / rect.width) * 2 - 1, -(((event.clientY - rect.top) / rect.height) * 2 - 1)] as const;
  };
  const station = STATIONS[index];

  return (
    <div className="pipe">
      <div
        ref={boxRef}
        className="pipe-stage"
        onPointerMove={(e) => sceneRef.current?.setPointer(toScene(e)[0])}
        onClick={(e) => {
          const hit = sceneRef.current?.pick(...toScene(e));
          if (hit != null) choose(hit);
        }}
      >
        <canvas ref={canvasRef} role="img" aria-label="A 3D model of the production line: data, identity adapter, still, voice, video, upscale and quality check" />
        <video ref={takeRef} src={`${BASE}/clone-beach.mp4`} muted loop playsInline preload="none" hidden />
      </div>
      <ol className="pipe-steps">
        {STATIONS.map((s, i) => (
          <li key={s.id}>
            <button type="button" aria-pressed={i === index} onClick={() => choose(i)}>
              <span>{i + 1}</span>
              {s.name}
            </button>
          </li>
        ))}
      </ol>
      <dl className="pipe-panel" aria-live={held ? "polite" : "off"}>
        <div>
          <dt>What it does</dt>
          <dd>{station.does}</dd>
        </div>
        <div>
          <dt>What broke</dt>
          <dd>{station.broke}</dd>
        </div>
        <div>
          <dt>How it was refined</dt>
          <dd>{station.refined}</dd>
        </div>
      </dl>
    </div>
  );
}

function SplatView() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { boxRef, sceneRef, ready } = useScene<StudioSplat>(async () => {
    const { createStudioSplat } = await import("./studio-splat");
    return createStudioSplat(canvasRef.current!, SPLAT_URL, SPLAT_DEPTH);
  });
  return (
    <figure className="studio-figure">
      <div
        ref={boxRef}
        className={`splat-box ${ready ? "is-live" : ""}`}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          sceneRef.current?.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE}/clone-studio.webp`} alt="The generated studio still: a host at a wooden desk before a dark green wall with lit shelves" loading="lazy" />
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>
      <figcaption>
        {ready ? "Live Gaussian splat: move across it" : "Studio still"} · predicted from that one image with Apple SHARP, a research-licence model
      </figcaption>
    </figure>
  );
}

function Figure({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: React.ReactNode }) {
  return (
    <figure className="studio-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${BASE}/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export function Studio() {
  return (
    <article className="studio">
      <div className="studio-head">
        <div>
          <p className="plate-mark" data-rise>
            <span>05</span>
            Clone and voice
          </p>
          <h3 className="plate-title" data-rise>
            A host who is me, and is not.
          </h3>
          <div className="plate-body" data-rise>
            <p>
              Cloning my own face and voice, entirely on machines at home: a DGX Spark and an RTX 4090 laptop. No cloud service. This is the run of
              tests, what each one broke and what it became.
            </p>
          </div>
          <dl className="plate-notes" data-rise>
            <div>
              <dt>speaker match, zero-shot (real against real: about 0.75)</dt>
              <dd>0.65</dd>
            </div>
            <div>
              <dt>lip-sync score after the audio padding fix, from about 2</dt>
              <dd>8.6 to 9.5</dd>
            </div>
            <div>
              <dt>for 6 seconds of talking video at 640 × 1152</dt>
              <dd>5.4 GPU min</dd>
            </div>
          </dl>
        </div>
        <figure className="studio-figure studio-take">
          <LoopVideo
            src={`${BASE}/clone-beach.mp4`}
            poster={`${BASE}/clone-beach.jpg`}
            label="Generated clip: the cloned host in a cap and white shirt talking to the camera on a beach at sunset"
            width={640}
            height={1152}
            sound
          />
          <figcaption>Video LoRA take, generated to a narration track. Nothing was filmed.</figcaption>
        </figure>
      </div>

      <h4 className="studio-sub">The production line</h4>
      <Pipeline />

      <div className="studio-grid">
        <div>
          <h4 className="studio-sub">Iterating the identity adapter</h4>
          <Figure
            src="clone-lora-versions.webp"
            width={936}
            height={1260}
            alt="Three rows of four frames. Version 3 holds the same man across prompts. Both version 4 checkpoints show different faces, and some frames are dogs"
          >
            Same four prompts, three adapters. Top: version 3, kept. Below: version 4, rejected.
          </Figure>
          <h4 className="studio-sub">The studio as a splat</h4>
          <SplatView />
        </div>
        <div>
          <h4 className="studio-sub">Face-only restoration</h4>
          <ol className="face-steps">
            <li>Track a box around face, cap and neck.</li>
            <li>Run the SeedVR2 restorer on that box only, in 5 second pieces with overlaps.</li>
            <li>Blend it back over a plain resize with a soft oval mask. A square edge showed on flat walls.</li>
          </ol>
          <p className="studio-note">
            About 5 minutes for a 6 second clip against 16 for the full frame. It was still dropped for the host: it deepened the lines around the
            mouth. A 40 second call once took all the memory and rebooted the machine, hence the 5 second rule.
          </p>
          <Figure
            src="clone-faceonly.webp"
            width={1600}
            height={400}
            alt="Four crops of the same frame: plain resize, a light upscaler, face-only restoration and video super-resolution"
          >
            Plain resize, light upscaler, face-only restorer, video super-resolution
          </Figure>
          <Figure
            src="clone-upscalers.webp"
            width={1600}
            height={320}
            alt="Five crops of the same frame put through five upscalers"
          >
            Five upscalers judged by eye: 4090 super-resolution first, a light per-frame model best on the DGX, the plastic-skin one rejected
          </Figure>
        </div>
      </div>
    </article>
  );
}
