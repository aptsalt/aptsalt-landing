"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPaused } from "../lib/use-prefers-reduced-motion";

/** A looping clip that only plays while it is on screen. It starts silent; `sound` adds a switch for its audio. */
export function LoopVideo({
  src,
  poster,
  label,
  width,
  height,
  sound,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  sound?: boolean;
}) {
  const [audible, setAudible] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const paused = useMotionPaused();

  // The poster is fetched only when the clip is within a screen of the viewport,
  // so six stills far down the page do not load before the first scroll.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        video.poster = poster;
      },
      { rootMargin: "100% 0px" }
    );
    near.observe(video);
    return () => near.disconnect();
  }, [poster]);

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

  // Browsers only allow audio after a press, so the clip restarts from the first word when it is switched on.
  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = audible;
    if (!audible) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    }
    setAudible(!audible);
  };

  return (
    <>
      <video ref={ref} src={src} width={width} height={height} muted loop playsInline preload="none" aria-label={label} />
      {sound && (
        <button type="button" className="clip-sound" aria-pressed={audible} onClick={toggleSound}>
          {audible ? "Sound off" : "Play with sound"}
        </button>
      )}
      <noscript>
        <style>{"video{display:none!important}"}</style>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt={label} width={width} height={height} loading="lazy" />
      </noscript>
    </>
  );
}
