"use client";

import { useEffect, useRef, useState } from "react";
import type { WorldScene } from "./worlds-scene";

const BASE = "/aptsalt-landing";
const SPLAT_URL = `${BASE}/splat/ramen-450k.splat`;
const POSTER_URL = `${BASE}/splat/ramen-poster.jpg`;

type Mode = "still" | "loading" | "live";

const BEATS = [
  {
    title: "Then the set became a room you can walk through.",
    body: "The same ramen shop, no longer a picture. I rendered posed views of the Blender set and trained a Gaussian splat from them, so the camera can go anywhere near where it was taught.",
  },
  {
    title: "Trained on the desk, not in a cloud.",
    body: "160 posed views rendered from the set, 30,000 training steps on a desk-side DGX Spark, 56 minutes. The result is 3.16 million gaussians that render at 37 frames a second.",
  },
  {
    title: "The room behind this text is that splat.",
    body: "Cut to 450,000 gaussians so a browser can load it. Against held-out Blender renders the full model scores 26.7 dB PSNR and 0.885 SSIM.",
  },
];

const FIGURES = [
  { value: "160", label: "posed views" },
  { value: "3.16M", label: "gaussians trained" },
  { value: "26.7 dB", label: "PSNR, held-out" },
  { value: "56 min", label: "on one DGX Spark" },
];

const STATUS: Record<Mode, string> = {
  still: "Still frame from the splat",
  loading: "Loading the splat, 14 MB",
  live: "Live splat · scroll to move, point to look",
};

/** How long the reader must stay near the section before the 14 MB download starts. */
const DWELL_MS = 1000;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function WorldsSplat() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<WorldScene | null>(null);
  const [mode, setMode] = useState<Mode>("still");
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const capable =
      window.matchMedia("(min-width: 761px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !saveData &&
      "WebGL2RenderingContext" in window;
    if (!capable) return;
    section.dataset.walk = "on";

    let cancelled = false;
    let frame = 0;
    let dwell = 0;

    const measure = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp01(-rect.top / Math.max(1, rect.height - vh));
      setBeat(Math.min(BEATS.length - 1, Math.floor(p * BEATS.length)));
      sceneRef.current?.setProgress(p);
      sceneRef.current?.setActive(rect.bottom > 0 && rect.top < vh);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const onPointer = (event: PointerEvent) => {
      sceneRef.current?.setPointer((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    };

    const load = async () => {
      loader.disconnect();
      setMode("loading");
      try {
        const { createWorld } = await import("./worlds-scene");
        if (cancelled) return;
        const scene = await createWorld(canvas, SPLAT_URL);
        if (cancelled) {
          scene.dispose();
          return;
        }
        sceneRef.current = scene;
        setMode("live");
        measure();
      } catch {
        // The still frame stays if the splat cannot load or draw.
        setMode("still");
      }
    };

    // Jumping past to Road or Contact should not cost the download, so passing by is not enough.
    const loader = new IntersectionObserver(
      (entries) => {
        clearTimeout(dwell);
        if (entries[entries.length - 1].isIntersecting) dwell = window.setTimeout(load, DWELL_MS);
      },
      { rootMargin: "120% 0px" }
    );
    loader.observe(section);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });
    measure();

    return () => {
      cancelled = true;
      delete section.dataset.walk;
      cancelAnimationFrame(frame);
      clearTimeout(dwell);
      loader.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  return (
    <section ref={sectionRef} id="worlds" className="worlds" data-mode={mode} aria-label="Worlds: a Gaussian splat trained from a Blender set">
      <div className="worlds-stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="worlds-poster" src={POSTER_URL} alt="Interior of a small ramen shop: a long wooden counter, stools, paper lanterns and steel pots, rendered from a Gaussian splat" loading="lazy" />
        <canvas ref={canvasRef} className="worlds-canvas" aria-hidden="true" />
        <div className="worlds-shade" aria-hidden="true" />

        <div className="worlds-copy">
          <p className="worlds-mark">
            <span className="worlds-rule" aria-hidden="true" />
            Workshop 03 · Worlds
          </p>
          <div className="worlds-beats">
            {BEATS.map((b, i) => (
              <div key={b.title} className={`worlds-beat ${i === beat ? "is-on" : ""}`}>
                <h3 className="worlds-title">{b.title}</h3>
                <p className="worlds-body">{b.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="worlds-foot">
          <dl className="worlds-figures">
            {FIGURES.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="worlds-status" role="status">
            <span className="worlds-dot" aria-hidden="true" />
            {STATUS[mode]}
          </p>
        </div>
      </div>
    </section>
  );
}
