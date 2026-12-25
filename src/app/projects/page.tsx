import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "../components/navbar";
import { listCaseStudies } from "../lib/case-studies";
import type { CaseStudy } from "../lib/case-studies";
import { PRIVATE_REPOS } from "../lib/private-repos";
import { SITE_URL } from "../lib/project-meta";
import "./projects-index.css";

const studies = listCaseStudies(PRIVATE_REPOS);

const TITLE = "Case studies | Deepak Singh Kandari";
const DESCRIPTION = `${studies.length} case studies, each in the same shape: what it is, what I measured or counted, and what failed or is still open.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/projects/` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: `${SITE_URL}/projects/`,
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: "Deepak Singh Kandari — case studies" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [`${SITE_URL}/og.png`] },
};

const GROUPS: { kind: CaseStudy["kind"]; title: string; note: string }[] = [
  { kind: "open", title: "Open source", note: "Public repositories. Every page links to the code." },
  { kind: "local", title: "Workshop tools and research", note: "Run on my own machines. No public repository." },
  { kind: "private", title: "Private source", note: "The code is private. Happy to walk through it on a call." },
];

const KIND_LABEL: Record<CaseStudy["kind"], string> = {
  open: "Code public",
  local: "Local tool",
  private: "Private source",
};

const ORDER = GROUPS.flatMap((group) => studies.filter((study) => study.kind === group.kind)).map((study) => study.slug);

export default function ProjectsIndexPage() {
  return (
    <div className="pidx">
      <Navbar />
      <main className="pidx-main">
        <header className="pidx-head">
          <p className="pidx-eyebrow">Case studies</p>
          <h1 className="pidx-title">
            {studies.length} things I built, <em>written up the same way.</em>
          </h1>
          <p className="pidx-lede">
            Each page answers three questions in order: what it is, what I measured or counted, and what failed or is still open.
          </p>
          <nav className="pidx-jump" aria-label="Groups">
            {GROUPS.map((group) => (
              <a key={group.kind} href={`#${group.kind}`}>
                {group.title}
                <span>{studies.filter((study) => study.kind === group.kind).length}</span>
              </a>
            ))}
          </nav>
        </header>

        {GROUPS.map((group) => {
          const items = studies.filter((study) => study.kind === group.kind);
          if (items.length === 0) return null;
          return (
            <section key={group.kind} id={group.kind} className="pidx-group" aria-labelledby={`${group.kind}-title`}>
              <div className="pidx-group-head">
                <h2 id={`${group.kind}-title`}>{group.title}</h2>
                <p>{group.note}</p>
              </div>
              <ol className="pidx-list">
                {items.map((study) => {
                  return (
                    <li key={study.slug} style={{ ["--accent" as string]: study.accent }}>
                      <Link href={`/projects/${study.slug}`} className="pidx-row">
                        <span className="pidx-num" aria-hidden="true">
                          {String(ORDER.indexOf(study.slug) + 1).padStart(2, "0")}
                        </span>
                        <span className="pidx-body">
                          <b>{study.name}</b>
                          <span>{study.tagline}</span>
                        </span>
                        <span className="pidx-meta">
                          {KIND_LABEL[study.kind]}
                          {study.live ? ` · ${study.live}` : ""}
                        </span>
                        <i aria-hidden="true">→</i>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}

        <p className="pidx-back">
          <Link href="/">← Back to the story</Link>
        </p>
      </main>
    </div>
  );
}
