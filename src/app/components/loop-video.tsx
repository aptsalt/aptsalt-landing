"use client";

import { useEffect, useRef } from "react";

/** A silent looping clip that only plays while it is on screen. */
export function LoopVideo({ src, poster, label, width, height }: { src: string; poster: string; label: string; width: number; height: number }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // The poster is fetched only when the clip is within a screen of the viewport,
    // so six stills far down the page do not load before the first scroll.
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        video.poster = poster;
      },
      { rootMargin: "100% 0px" }
    );
    near.observe(video);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return () => near.disconnect();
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
    return () => {
      near.disconnect();
      observer.disconnect();
    };
  }, [poster]);

  return <video ref={ref} src={src} width={width} height={height} muted loop playsInline preload="none" aria-label={label} />;
}
