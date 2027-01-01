import { ArrowUpRight } from "lucide-react";
import { LoopVideo } from "./loop-video";
import "./showreel.css";

const BASE = "/aptsalt-landing/workshop";

const LIVE = [
  {
    name: "NavikLab",
    line: "Scores how a developer works with AI, and reviews the code that comes out.",
    href: "https://naviklab.com",
    link: "naviklab.com",
    image: "live-naviklab.webp",
  },
  {
    name: "Discuria",
    line: "Puts a hard problem in front of you and scores how you reason through it.",
    href: "https://discuria.space",
    link: "discuria.space",
    image: "live-discuria.webp",
  },
  {
    name: "Rehearsal Studio",
    line: "Block a scene in 3D and pick the camera before paying to generate it. Open source.",
    href: "https://github.com/aptsalt/rehearsal-studio",
    link: "Code on GitHub",
    image: "tool-rehearsal-wall.webp",
  },
];

export function Showreel() {
  return (
    <div className="reel">
      <figure className="reel-film" data-rise>
        <LoopVideo
          src={`${BASE}/showreel.mp4`}
          poster={`${BASE}/showreel.jpg`}
          label="Showreel: animated short films, a cloned host on a beach, Blender blockouts turned into finished frames"
          width={1280}
          height={720}
        />
        <figcaption>29 seconds of what I have made: films, a clone of myself, 3D sets. Details further down.</figcaption>
      </figure>

      <h2 className="reel-title" data-rise>
        Live now
      </h2>
      <ul className="reel-cards">
        {LIVE.map((item) => (
          <li key={item.name} data-rise>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/${item.image}`} alt={`${item.name} screen`} width={960} height={600} loading="lazy" decoding="async" />
              <span className="reel-name">{item.name}</span>
              <span className="reel-line">{item.line}</span>
              <span className="reel-link">
                {item.link} <ArrowUpRight size={13} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
