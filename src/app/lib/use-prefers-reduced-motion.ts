import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const MOTION_EVENT = "story:motion";

const isPaused = () => document.documentElement.dataset.motion === "paused";

const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  window.addEventListener(MOTION_EVENT, onChange);
  return () => {
    mq.removeEventListener("change", onChange);
    window.removeEventListener(MOTION_EVENT, onChange);
  };
};

/** The visitor's own pause, set with the button in the top bar. */
export function setMotionPaused(paused: boolean) {
  if (paused) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
  window.dispatchEvent(new Event(MOTION_EVENT));
}

export function useMotionPaused(): boolean {
  return useSyncExternalStore(subscribe, isPaused, () => false);
}

/** True when the system asks for less motion, or the visitor paused it here. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isPaused() || window.matchMedia(QUERY).matches,
    () => false
  );
}
