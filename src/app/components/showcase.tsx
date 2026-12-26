"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LoopVideo } from "./loop-video";
import { useScene } from "./studio";
import type { LoopScene } from "./loop-scene";
import "./studio.css";

const BASE = "/aptsalt-landing/workshop";

function Player({ name, label, width, height, caption }: { name: string; label: string; width: number; height: number; caption: string }) {
  return (
    <figure className="studio-figure">
      <video src={`${BASE}/${name}.mp4`} poster={`${BASE}/${name}.jpg`} controls playsInline preload="none" width={width} height={height} aria-label={label} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function MakingOf() {
  return (
    <article className="studio making">
      <div className="studio-head">
        <div>
          <p className="plate-mark" data-rise>
            <span>02</span>
            Sets, built in code
          </p>
          <h3 className="plate-title" data-rise>
            Kinkaku-ji, from the first post to gold leaf.
          </h3>
          <div className="plate-body" data-rise>
            <p>
              The Golden Pavilion is a Blender build script. The film is rendered from that script: posts, walls, roofs and the phoenix go up in grey,
              then stone, plaster and gold leaf go on one at a time, the light comes in and the pond reflects it.
            </p>
            <p>A dam built the same way was unreadable and was dropped. A building needs a strong outline and a material that pays off.</p>
          </div>
        </div>
        <Player name="temple-making" label="The Golden Pavilion assembling in Blender, then taking materials and light" width={720} height={1280} caption="Blender making-of · rendered from the build script" />
      </div>
    </article>
  );
}

const FEATURES = [
  ["Block once", "A floor plan, stand-in figures, marks and moves in one small JSON scene file."],
  ["Many takes", "6 to 12 takes differing in camera setup, camera move and cutting."],
  ["Every camera rendered", "Blender renders each one on the CPU, with a contact sheet and a .blend file."],
  ["A take wall", "Watch side by side on a phone or laptop. Keep, drop, compare, pick."],
  ["The pick directs", "It is written back into the scene and becomes prompts and control videos."],
  ["Agents can direct", "An MCP server with 31 tools. The final pick stays with a person."],
];

export function RehearsalShowcase() {
  return (
    <article className="studio">
      <p className="plate-mark" data-rise>
        <span>08</span>
        Rehearsal Studio
      </p>
      <h3 className="plate-title" data-rise>
        Decide the shot before paying to generate it.
      </h3>
      <div className="studio-grid">
        <div className="plate-body" data-rise>
          <p>
            <strong>The thesis.</strong> AI video is made by re-rolling: you only learn where the camera was after you have spent the GPU time. A film
            set solves this with a rehearsal. A director layer in front of any video model should too: block cheaply, look at the options, commit, then
            roll.
          </p>
          <p className="studio-note">
            Still a thesis. The previs half works, the generation half is experimental, and the saving in re-rolls has not been measured with outside
            creators.
          </p>
          <p>
            <Link href="/projects/rehearsal-studio">Read the case study</Link>
          </p>
        </div>
        <dl className="feature-list" data-rise>
          {FEATURES.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="studio-grid">
        <Player name="rehearsal-demo" label="Rehearsal Studio demo: blocking, takes, the take wall and a picked camera" width={1280} height={720} caption="The demo · 83 seconds" />
        <figure className="studio-figure">
          <LoopVideo src={`${BASE}/rehearsal-previs.mp4`} poster={`${BASE}/rehearsal-previs.jpg`} label="A grey Blender previs beside the clip generated from it, same camera" width={1920} height={528} />
          <figcaption>Previs beside the generated clip from the same camera</figcaption>
        </figure>
      </div>
    </article>
  );
}

const LOOP = [
  { name: "Drop", text: "I share a reel, a link, a tool or a paper. It is sorted into a lane: recreate it, try it, keep it as taste, or park it." },
  { name: "Try", text: "Tool and technique finds land on a radar. The ones worth it get a written test brief and a local like-for-like run." },
  { name: "Judge", text: "I choose, reject, correct or praise. The agent records it at once, with my exact words and a plus or minus." },
  { name: "Remember", text: "A nightly job reads the day's sessions into events, refreshes the search vectors and rebuilds a training set with a fifth held out." },
  { name: "Connect", text: "Verdicts, sessions, findings and tool notes become nodes in the Brain, linked to the shows, tools and taste items they concern." },
  { name: "Advise", text: "Before proposing a look, voice or tool, an agent searches all of it. Loved things rank up, rejected ones down, and it says why." },
];

export function TasteLoop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const { boxRef, sceneRef, ready } = useScene<LoopScene>(async () => {
    const { createLoop } = await import("./loop-scene");
    return createLoop(canvasRef.current!, LOOP.length);
  });

  useEffect(() => {
    sceneRef.current?.focus(index);
  }, [index, ready, sceneRef]);

  useEffect(() => {
    if (held || !ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % LOOP.length), 4200);
    return () => window.clearInterval(timer);
  }, [held, ready]);

  return (
    <article className="studio">
      <p className="plate-mark" data-rise>
        <span>08</span>
        Karkhana Brain
      </p>
      <h3 className="plate-title" data-rise>
        A loop that learns what I like.
      </h3>
      <div className="plate-body" data-rise>
        <p>
          Karkhana is the workshop app that runs on the machines at home. Its Brain is a graph of everything shared, made, tested, liked or rejected,
          and an agent loop keeps feeding it, so the next session starts from my taste instead of a blank page.
        </p>
      </div>
      <dl className="plate-notes" data-rise>
        <div>
          <dt>nodes in the Brain, build of 25 Dec</dt>
          <dd>10,489</dd>
        </div>
        <div>
          <dt>learning events recorded</dt>
          <dd>1,203</dd>
        </div>
        <div>
          <dt>tools and pipelines with status and measured notes</dt>
          <dd>222</dd>
        </div>
      </dl>
      <div className="pipe loop">
        <div ref={boxRef} className="pipe-stage">
          <canvas ref={canvasRef} role="img" aria-label="Six stations in a ring around a slowly turning graph of linked points, with a signal travelling round them" />
        </div>
        <ol className="pipe-steps">
          {LOOP.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => {
                  setHeld(true);
                  setIndex(i);
                }}
              >
                <span>{i + 1}</span>
                {s.name}
              </button>
            </li>
          ))}
        </ol>
        <p className="loop-text" aria-live={held ? "polite" : "off"}>
          {LOOP[index].text}
        </p>
      </div>
      <p className="studio-note loop-foot">
        Honest limit: it retrieves and ranks. No model has been fine-tuned on these events yet; that waits until the held-out set says there are enough.
      </p>
    </article>
  );
}
