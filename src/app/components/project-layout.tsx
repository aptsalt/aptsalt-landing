"use client";

import Link from "next/link";
import Image from "next/image";
import { chapters } from "../lib/work";
import { Demo, Diorama, hasDemo, hasDiorama } from "./media";
import "../product.css";
import { ArrowLeft, ExternalLink, ArrowRight, HardDrive, Lock } from "lucide-react";
import { PRIVATE_REPOS } from "../lib/private-repos";
import { Github } from "./brand-icons";
import { Navbar } from "./navbar";
import "./a11y.css";
import type { ReactNode } from "react";

export type ProjectFeature = {
  icon: ReactNode;
  title: string;
  description: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectData = {
  slug: string;
  name: string;
  tagline: string;
  accentClass: string;
  accentColor: string;
  heroImage?: string;
  screenshots?: string[];
  architectureDiagram?: string;
  narrative: {
    hook: string;
    problem: string;
    approach: string;
    insight: string;
    /** What did not work, or is still open. */
    failed: string;
  };
  features: ProjectFeature[];
  metrics: ProjectMetric[];
  techStack: string[];
  architecture?: string;
  githubUrl?: string;
  /** Runs on the owner's machines with no public repository: no code link is shown. */
  localTool?: boolean;
  liveUrl?: string;
  /** A walkthrough of the live product, shown full width under the title. */
  recording?: { bar: string; label: string; note: string };
  /** Says what the live link really is when it is not a full demo. */
  liveLabel?: string;
};

/** Only figures belong under "measured or counted"; words like "SSE" are already in the stack list. */
const isFigure = (metric: ProjectMetric) => /^([\d$<~]|None)/.test(metric.value);

const ORDER = chapters.flatMap((c) => c.work).filter((w) => !w.noPage);
const EXTRA_DEMOS: Record<string, { slug: string; bar: string; label: string }> = {
  "rehearsal-studio": { slug: "rehearsal-studio-result", bar: "blockout → generated shot", label: "A grey 3D blockout beside the video generated from it" },
};

export function ProjectLayout({ project }: { project: ProjectData }) {
  const figures = project.metrics.filter(isFigure);
  const demo = hasDemo(project.slug);
  const dio = hasDiorama(project.slug);
  const extra = EXTRA_DEMOS[project.slug];
  const next = ORDER[(ORDER.findIndex((w) => w.slug === project.slug) + 1) % ORDER.length];
  const isPrivate = PRIVATE_REPOS.has(project.slug);
  const n = project.narrative;
  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="content" tabIndex={-1} className="pg outline-none">
        <section className="top">
          <Link href="/projects" className="btn" style={{ marginBottom: 22 }}>
            <ArrowLeft size={13} /> All work
          </Link>
          <div className={project.recording ? "stack" : "split"}>
            <div className="stack">
              <p className="kicker" style={{ color: project.accentColor }}>{project.name}</p>
              <h1>{n.hook}</h1>
              <p className="muted">{project.tagline}</p>
              <div className="btns">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn solid">
                    <ExternalLink size={13} /> {project.liveLabel ?? "Open it live"}
                  </a>
                )}
                {project.localTool ? (
                  <span className="btn"><HardDrive size={13} /> Runs on my machines</span>
                ) : isPrivate ? (
                  <span className="btn"><Lock size={13} /> Private repository</span>
                ) : (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn">
                    <Github size={13} /> Code
                  </a>
                )}
              </div>
            </div>
            {project.recording ? null : demo ? (
              <Demo slug={project.slug} label={`${project.name} running`} />
            ) : dio ? (
              <Diorama slug={project.slug} label={`Miniature of ${project.name}`} />
            ) : project.heroImage ? (
              <figure className="win">
                <Image src={project.heroImage} alt={`${project.name} screenshot`} width={1280} height={800} />
              </figure>
            ) : null}
          </div>
          {project.recording && (
            <div className="wide" style={{ marginTop: 28 }}>
              <Demo full slug={project.slug} bar={project.recording.bar} label={project.recording.label} />
              <p className="muted" style={{ fontSize: "0.78rem", marginTop: 10 }}>{project.recording.note}</p>
            </div>
          )}
          {figures.length > 0 && (
            <div className="nums" style={{ marginTop: 36 }}>
              {figures.map((m) => (
                <div key={m.label}>
                  <b>{m.value}</b>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <div className={dio && (demo || project.heroImage) ? "split" : "plain"} style={{ marginTop: 0 }}>
            <div className="stack">
              <h2>The problem</h2>
              <p className="muted">{n.problem}</p>
            </div>
            {dio && (demo || project.heroImage) ? (
              <Diorama slug={project.slug} label={`Miniature of ${project.name}`} />
            ) : (
              <div className="stack">
                <h2>What I built</h2>
                <p className="muted">{n.approach}</p>
              </div>
            )}
          </div>
          {dio && (demo || project.heroImage) && (
            <div className="stack" style={{ marginTop: 28 }}>
              <h2>What I built</h2>
              <p className="muted">{n.approach}</p>
            </div>
          )}
        </section>

        {extra && (
          <section className="wide">
            <Demo full {...extra} />
          </section>
        )}

        <section>
          <h2>How it works</h2>
          <div className="plain">
            {project.features.map((f) => (
              <div key={f.title} className="stack" style={{ gap: 8 }}>
                <span style={{ color: project.accentColor }} aria-hidden="true">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {project.architectureDiagram && (
          <section>
            <h2 style={{ marginBottom: 18 }}>Architecture</h2>
            <div className="win still" style={{ background: "#fff" }}>
              <Image src={project.architectureDiagram} alt={`${project.name} architecture diagram`} width={1920} height={800} />
            </div>
          </section>
        )}

        <section>
          <div className="plain" style={{ marginTop: 0 }}>
            <div className="stack">
              <h2>What I learned</h2>
              <p className="muted">{n.insight}</p>
            </div>
            <div className="stack">
              <h2>Limits</h2>
              <p className="muted">{n.failed}</p>
            </div>
          </div>
          <p className="kicker" style={{ marginTop: 30, color: "var(--muted)" }}>{project.techStack.join(" · ")}</p>
        </section>

        {next && (
          <section className="stack">
            <p className="kicker">Next</p>
            <Link href={`/projects/${next.slug}`} className="btn solid">
              {next.name} <ArrowRight size={13} />
            </Link>
          </section>
        )}
      </main>
    </>
  );
}
