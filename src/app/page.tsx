import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock, Mail } from "lucide-react";
import { Github, Linkedin } from "./components/brand-icons";
import { Hero, Prologue } from "./components/hero";
import { MotionToggle } from "./components/motion-toggle";
import { StoryStage } from "./components/story-stage";
import { Workshop } from "./components/workshop";
import { Fold } from "./components/fold";
import { Showreel } from "./components/showreel";
import { PRIVATE_REPOS } from "./lib/private-repos";
import { Diorama } from "./components/media";
import { chapters, experience, skills, type Work, type WorkChapter } from "./lib/work";
import "./story.css";
import "./mobile.css";

const EMAIL = "deepchand89k@gmail.com";
const gh = (slug: string) => `https://github.com/aptsalt/${slug}`;
const total = chapters.reduce((n, c) => n + c.work.length, 0);
const pad = (n: number) => String(n).padStart(2, "0");

const rail = [
  ...chapters.map((c) => ({ id: c.id, numeral: c.numeral, name: c.name })),
  { id: "road", numeral: "V", name: "Road" },
];

const PROLOGUE =
  "For thirteen years I built interfaces for regulators, banks and retailers. When language models arrived, I did not want to call an API I could not explain. So I built a GPT from scratch. Then the serving layer around it. Then agents that stop and ask a person before they act. Then products that are live today. This page is that path, in order.";

function WorkLinks({ work }: { work: Work }) {
  const isPrivate = PRIVATE_REPOS.has(work.slug);
  return (
    <div className="work-links">
      {!work.noPage && (
        <Link href={`/projects/${work.slug}`} className="work-link is-primary">
          Case study <ArrowRight size={13} />
        </Link>
      )}
      {work.live && (
        <a href={work.live} target="_blank" rel="noopener noreferrer" className="work-link">
          Live <ArrowUpRight size={13} />
        </a>
      )}
      {isPrivate ? (
        <span className="work-link is-quiet">
          <Lock size={11} /> Private source
        </span>
      ) : (
        <a href={gh(work.slug)} target="_blank" rel="noopener noreferrer" className="work-link">
          <Github size={12} /> Code
        </a>
      )}
    </div>
  );
}

function Lead({ work, index }: { work: Work; index: number }) {
  return (
    <article className="lead" data-rise>
      <div className="lead-index">{pad(index)}</div>
      <div className="lead-main">
        <h3 className="lead-name">{work.name}</h3>
        <p className="lead-line">{work.line}</p>
        <ul className="work-tags">
          {work.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <WorkLinks work={work} />
      </div>
      <div className="lead-stat">
        <span className="lead-stat-value">{work.stat}</span>
        <span className="lead-stat-label">{work.statLabel}</span>
      </div>
    </article>
  );
}

function Entry({ work, index }: { work: Work; index: number }) {
  return (
    <article className="entry" data-rise>
      <div className="entry-head">
        <span className="entry-index">{pad(index)}</span>
        <h3 className="entry-name">{work.name}</h3>
        <span className="entry-stat">
          <b>{work.stat}</b> {work.statLabel}
        </span>
      </div>
      <p className="entry-line">{work.line}</p>
      <WorkLinks work={work} />
    </article>
  );
}

function ChapterSection({ chapter, scene, offset }: { chapter: WorkChapter; scene: number; offset: number }) {
  const leads = chapter.work.filter((w) => w.lead);
  const rest = chapter.work.filter((w) => !w.lead);
  return (
    <section
      id={chapter.id}
      className="chapter"
      data-scene={scene}
      data-chapter={scene - 1}
      style={{ ["--accent" as string]: chapter.accent }}
    >
      <header className="chapter-open" data-focus="right">
        <div className="chapter-open-inner">
          <p className="chapter-mark" data-rise>
            <span className="chapter-numeral">{chapter.numeral}</span>
            <span className="chapter-rule" />
            <span>{chapter.name}</span>
          </p>
          <h2 className="chapter-title">
            {chapter.title.map((line, i) => (
              <span key={line} className="line" data-rise style={{ ["--d" as string]: `${i * 90}ms` }}>
                {line}
              </span>
            ))}
          </h2>
          <p className="chapter-body" data-rise style={{ ["--d" as string]: "200ms" }}>
            {chapter.body}
          </p>
          <p className="chapter-count" data-rise style={{ ["--d" as string]: "280ms" }}>
            {pad(chapter.work.length)} projects
          </p>
        </div>
      </header>

      <div className="stage"><Diorama slug={`ch-${chapter.id}`} label={`Miniature for ${chapter.name}`} /></div>

      <Fold eager step={chapter.numeral} name={`${pad(chapter.work.length)} projects`} title={chapter.work.map((w) => w.name).slice(0, 3).join(", ") + (chapter.work.length > 3 ? " and more" : "")}>
        <div className="ledger">
          {leads.map((work, i) => (
            <Lead key={work.slug} work={work} index={offset + i + 1} />
          ))}
          {rest.length > 0 && (
            <div className="entries">
              {rest.map((work, i) => (
                <Entry key={work.slug} work={work} index={offset + leads.length + i + 1} />
              ))}
            </div>
          )}
        </div>
      </Fold>
    </section>
  );
}

export default function Home() {
  const offsets = chapters.map((_, i) => chapters.slice(0, i).reduce((n, c) => n + c.work.length, 0));

  return (
    <div className="story">
      <a href="#weights" className="skip-link">
        Skip to the work
      </a>
      <StoryStage chapters={rail} />

      <header className="story-top">
        <Link href="/" className="story-top-name">
          Deepak Singh Kandari
        </Link>
        <nav className="story-top-links" aria-label="Sections">
          <a href="#weights">Work</a>
          <Link href="/work">In brief</Link>
          <Link href="/projects">Case studies</Link>
          <a href="#road">Experience</a>
          <a href="#contact">Contact</a>
          <MotionToggle />
        </nav>
      </header>

      <main>
        <section className="scene-open" data-scene={0}>
          <Hero total={total} chapters={chapters.length} />
          <Showreel />
          <Prologue text={PROLOGUE} chapters={chapters} />
        </section>

        {chapters.map((chapter, i) => (
          <ChapterSection key={chapter.id} chapter={chapter} scene={i + 1} offset={offsets[i]} />
        ))}

        <Workshop />

        <section id="road" className="chapter road" data-scene={5} data-chapter={4} style={{ ["--accent" as string]: "#e9e4da" }}>
          <header className="chapter-open" data-focus="right">
            <div className="chapter-open-inner">
              <p className="chapter-mark" data-rise>
                <span className="chapter-numeral">V</span>
                <span className="chapter-rule" />
                <span>Road</span>
              </p>
              <h2 className="chapter-title">
                <span className="line" data-rise>The long road</span>
                <span className="line" data-rise style={{ ["--d" as string]: "90ms" }}>that led here.</span>
              </h2>
              <p className="chapter-body" data-rise style={{ ["--d" as string]: "200ms" }}>
                BMO now. Before it FINRA, Home Depot, CIBC and TD. The frontend craft came first; the AI work grew
                out of it.
              </p>
            </div>
          </header>

          <ol className="road-list">
            {experience.map((job) => (
              <li key={job.company} className="road-item" data-rise>
                <span className="road-period">{job.period}</span>
                <div>
                  <h3 className="road-company">{job.company}</h3>
                  <p className="road-role">
                    {job.role}
                    {job.place ? ` · ${job.place}` : ""}
                  </p>
                  <p className="road-note">{job.note}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="kit" data-rise>
            {skills.map((group) => (
              <div key={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="kit-cert" data-rise>
            Machine Learning Specialization · Stanford University / DeepLearning.AI
          </p>
        </section>

        <section id="contact" className="scene-close" data-scene={6}>
          <div className="close" data-focus="centre">
            <p className="chapter-mark" data-rise>
              <span className="chapter-rule" />
              <span>Next chapter</span>
              <span className="chapter-rule" />
            </p>
            <h2 className="close-title">
              <span className="line" data-rise>Let&apos;s build</span>
              <span className="line" data-rise style={{ ["--d" as string]: "90ms" }}>
                <em>something.</em>
              </span>
            </h2>
            <p className="close-body" data-rise style={{ ["--d" as string]: "180ms" }}>
              I build AI features end to end, from the eval to the interface, and lead the frontend they ship in. If
              that is the engineer you are looking for, write to me.
            </p>
            <div className="close-actions" data-rise style={{ ["--d" as string]: "260ms" }}>
              <a href={`mailto:${EMAIL}`} className="close-mail">
                <Mail size={16} /> {EMAIL}
              </a>
              <Link href="/projects" className="close-link">
                All case studies
              </Link>
              <a href="https://github.com/aptsalt" target="_blank" rel="noopener noreferrer" className="close-link">
                <Github size={15} /> GitHub
              </a>
              <a href="https://linkedin.com/in/deepaksinghkandari" target="_blank" rel="noopener noreferrer" className="close-link">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>
          <footer className="story-foot">
            <span>Deepak Singh Kandari</span>
            <span>{total} projects · Next.js and three.js</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
