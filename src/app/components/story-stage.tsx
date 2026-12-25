"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion";
import type { StoryScene } from "./story-scene";

export type Chapter = { id: string; numeral: string; name: string };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The fixed layer behind the story: the particle canvas, the chapter rail,
 * and the single scroll loop that drives both, plus text reveals.
 */
export function StoryStage({ chapters }: { chapters: Chapter[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<StoryScene | null>(null);
  const [active, setActive] = useState(-1);
  const [ready, setReady] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    const load = async () => {
      try {
        const { createStory } = await import("./story-scene");
        if (cancelled) return;
        sceneRef.current = createStory(canvas, { reducedMotion });
        setReady(true);
        window.dispatchEvent(new Event("scroll"));
      } catch {
        // No WebGL: the page reads fine without the sculpture.
      }
    };
    void load();
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("story-on");

    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    const focuses = Array.from(document.querySelectorAll<HTMLElement>("[data-focus]"));
    const quiets = Array.from(document.querySelectorAll<HTMLElement>(".cd, .ledger, .workshop, .road-list, .kit"));
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    let frame = 0;
    let lastActive = -2;
    let lastShape = 0;

    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const centre = vh / 2;
      const blend = vh * 0.45;

      // Between scenes (the Worlds interlude) the sculpture holds its last shape.
      let shape = lastShape;
      let current = -1;
      for (const el of scenes) {
        const rect = el.getBoundingClientRect();
        const index = Number(el.dataset.scene);
        if (rect.top <= centre && rect.bottom > centre) {
          shape = index;
          const toEnd = rect.bottom - centre;
          const fromStart = centre - rect.top;
          if (toEnd < blend && index < scenes.length - 1) shape = index + 0.5 * (1 - toEnd / blend);
          else if (fromStart < blend && index > 0) shape = index - 0.5 + 0.5 * (fromStart / blend);
          current = Number(el.dataset.chapter ?? -1);
          break;
        }
      }

      let focus = 0;
      let side = 0;
      for (const el of focuses) {
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const f = clamp01(1 - Math.abs(mid - centre) / (vh * 0.75));
        if (f > focus) {
          focus = f;
          side = el.dataset.focus === "right" ? 1 : 0;
        }
      }
      // Through the opening scene the sculpture keeps to the right, clear of the prologue text.
      if (shape < 0.5) side = 1;
      lastShape = shape;

      let covered = 0;
      for (const el of quiets) {
        const rect = el.getBoundingClientRect();
        covered += Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      }
      // Starts as the drawing or list enters, complete once it holds half the screen.
      const quiet = clamp01((covered / vh - 0.05) / 0.45);
      sceneRef.current?.setState({ shape, focus, side, quiet });

      for (const el of scrubs) {
        const rect = el.getBoundingClientRect();
        const p = clamp01((vh * 0.82 - rect.top) / (rect.height + vh * 0.3));
        el.style.setProperty("--p", p.toFixed(4));
      }

      if (current !== lastActive) {
        lastActive = current;
        setActive(current);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const rise = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          rise.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll("[data-rise]").forEach((el) => rise.observe(el));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      rise.disconnect();
      root.classList.remove("story-on");
    };
  }, []);

  return (
    <>
      <div className="story-backdrop" aria-hidden="true" />
      <canvas ref={canvasRef} className={`story-canvas ${ready ? "is-ready" : ""}`} aria-hidden="true" />
      <div className="story-vignette" aria-hidden="true" />
      <nav className={`story-rail ${active >= 0 ? "is-on" : ""}`} aria-label="Chapters">
        {chapters.map((c, i) => (
          <a key={c.id} href={`#${c.id}`} className={i === active ? "is-active" : ""} aria-current={i === active ? "true" : undefined}>
            <span className="story-rail-num">{c.numeral}</span>
            <span className="story-rail-name">{c.name}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
