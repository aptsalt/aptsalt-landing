"use client";

import { useState, type ReactNode } from "react";

/** A workshop section closed to one line. Its contents mount on first open, so nothing heavy runs before that. */
export function Fold({ step, name, title, children }: { step?: string; name: string; title: string; children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  return (
    <details className="fold" onToggle={(e) => e.currentTarget.open && setOpened(true)}>
      <summary>
        <span className="fold-mark">
          {step && <span>{step}</span>}
          {name}
        </span>
        <span className="fold-title">{title}</span>
        <i aria-hidden="true" />
      </summary>
      {opened && children}
    </details>
  );
}
