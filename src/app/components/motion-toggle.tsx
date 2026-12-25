"use client";

import { Pause, Play } from "lucide-react";
import { setMotionPaused, useMotionPaused } from "../lib/use-prefers-reduced-motion";
import "./a11y.css";

/** One control that stops every looping animation and clip on the page. */
export function MotionToggle() {
  const paused = useMotionPaused();
  return (
    <button type="button" className="motion-toggle" onClick={() => setMotionPaused(!paused)} aria-label={paused ? "Play motion" : "Pause motion"} title={paused ? "Play motion" : "Pause motion"}>
      {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
    </button>
  );
}
