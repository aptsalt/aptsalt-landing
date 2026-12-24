"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { ConstellationHandle } from "./constellation-scene";

export type ConstellationProject = {
  slug: string;
  name: string;
  tagline: string;
  /** Internal route (starts with "/") or an absolute URL. Omitted when there is nowhere public to go. */
  href?: string;
};

export type ConstellationCluster = {
  label: string;
  name: string;
  accent: string;
  projects: ConstellationProject[];
};

/* ============================================================
   Constellation — the whole body of work as one 3D system.
   three.js is loaded only when the stage scrolls near the
   viewport, and the render loop stops when it leaves.
   ============================================================ */
export function Constellation({ clusters }: { clusters: ConstellationCluster[] }) {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<ConstellationHandle | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [status, setStatus] = useState<"idle" | "ready" | "failed">("idle");

  const flat = useMemo(
    () => clusters.flatMap((c, ci) => c.projects.map((p) => ({ ...p, ci }))),
    [clusters]
  );

  const open = (href: string | undefined) => {
    if (!href) return;
    if (href.startsWith("/")) router.push(href);
    else window.open(href, "_blank", "noopener,noreferrer");
  };
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  });

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    let cancelled = false;
    let loading = false;
    let visible = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const load = async () => {
      loading = true;
      try {
        const { createConstellation } = await import("./constellation-scene");
        if (cancelled) return;
        handleRef.current = createConstellation(
          canvas,
          clusters.map((c) => ({ accent: c.accent, count: c.projects.length })),
          {
            reducedMotion,
            onHover: setHover,
            onAnchor: (x, y) => {
              const tip = tipRef.current;
              if (tip) tip.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
            },
            onSelect: (index) => openRef.current(flat[index]?.href),
          }
        );
        handleRef.current.setActive(visible && !document.hidden);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("failed");
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !loading) void load();
        handleRef.current?.setActive(visible && !document.hidden);
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(stage);

    const onVisibility = () => handleRef.current?.setActive(visible && !document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, [clusters, flat]);

  const active = hover !== null ? flat[hover] : null;
  const activeCluster = active ? clusters[active.ci] : null;

  return (
    <section className="constellation" aria-labelledby="constellation-title">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={stageRef}
          className={`constellation-stage ${status === "ready" ? "is-ready" : ""} ${status === "failed" ? "is-failed" : ""}`}
        >
          <div className="constellation-copy">
            <span className="constellation-kicker">The system</span>
            <h2 id="constellation-title" className="constellation-title">
              {flat.length} projects, one architecture.
            </h2>
            <p className="constellation-hint">Drag to rotate · hover a node · click to open</p>
          </div>

          <canvas
            ref={canvasRef}
            className="constellation-canvas"
            role="img"
            aria-label={`Interactive 3D map: ${flat.length} projects orbiting one core in ${clusters.length} clusters. The same projects are listed below.`}
          />

          <div
            ref={tipRef}
            className={`constellation-tip ${active ? "is-on" : ""}`}
            style={{ ["--tip-accent" as string]: activeCluster?.accent ?? "#e08a4f" }}
            aria-hidden={!active}
          >
            {active && activeCluster && (
              <div className="constellation-tip-card">
                <span className="constellation-tip-cluster">
                  {activeCluster.label} · {activeCluster.name}
                </span>
                <span className="constellation-tip-name">{active.name}</span>
                <span className="constellation-tip-tagline">{active.tagline}</span>
                {active.href && (
                  <button type="button" className="constellation-tip-open" onClick={() => open(active.href)}>
                    Open project <ArrowUpRight size={12} />
                  </button>
                )}
              </div>
            )}
          </div>

          <nav className="constellation-legend" aria-label="Project clusters">
            {clusters.map((c, i) => (
              <a
                key={c.label}
                href={`#${c.label.toLowerCase()}`}
                className="constellation-chip"
                style={{ ["--chip-accent" as string]: c.accent }}
                onPointerEnter={() => handleRef.current?.highlightCluster(i)}
                onPointerLeave={() => handleRef.current?.highlightCluster(null)}
                onFocus={() => handleRef.current?.highlightCluster(i)}
                onBlur={() => handleRef.current?.highlightCluster(null)}
              >
                <span className="constellation-chip-dot" aria-hidden="true" />
                <span className="constellation-chip-label">{c.label}</span>
                {c.name}
                <span className="constellation-chip-count">{c.projects.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
