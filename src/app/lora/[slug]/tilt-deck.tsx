"use client";

import type { PointerEvent } from "react";

export function TiltDeck({ children }: { children: React.ReactNode }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - box.top) / box.height - 0.5) * -10}deg`);
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 14}deg`);
  };
  const rest = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="lp-deck" onPointerMove={move} onPointerLeave={rest}>
      <div>{children}</div>
    </div>
  );
}
