"use client";

import { useState, type ReactNode } from "react";

/** A workshop section closed to one line. Its contents mount on first open, so nothing heavy runs before that; `eager` keeps plain links in the page. */
export function Fold({ step, name, title, eager, children }: { step?: string; name: string; title: string; eager?: boolean; children: ReactNode }) {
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
      {(eager || opened) && children}
    </details>
  );
}
