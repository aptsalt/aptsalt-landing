"use client";

import { useRef, useState } from "react";
import type { Shot } from "../../lib/adapters";

export function Gallery({ shots, label }: { shots: Shot[]; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(0);
  const step = (d: number) => setOpen((i) => (i + d + shots.length) % shots.length);
  const src = (s: Shot) => `/aptsalt-landing/loras/${s.id}.webp`;

  return (
    <>
      <ul className="lp-gallery">
        {shots.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => {
                setOpen(i);
                dialog.current?.showModal();
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src(s)} width={s.w} height={s.h} alt={`${label}, image ${i + 1}`} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lp-light"
        aria-label={`${label}, full view`}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {shots[open] && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src(shots[open])} width={shots[open].w} height={shots[open].h} alt={`${label}, image ${open + 1}`} />
        )}
        <div>
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <span>{open + 1} / {shots.length}</span>
          <button type="button" onClick={() => step(1)}>Next</button>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
