"use client";

import { useEffect, useRef } from "react";
import { useMotionPaused } from "../lib/use-prefers-reduced-motion";

/** A silent looping clip that only plays while it is on screen. */
export function LoopVideo({ src, poster, label, width, height }: { src: string; poster: string; label: string; width: number; height: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const paused = useMotionPaused();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    if (paused) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) void video.play().catch(() => undefined);
          else video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [paused]);

  return <video ref={ref} src={src} poster={poster} width={width} height={height} muted loop playsInline preload="none" aria-label={label} />;
}
