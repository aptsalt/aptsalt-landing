import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Github, Linkedin } from "../components/brand-icons";
import { Navbar } from "../components/navbar";
import { Demo, Diorama, hasDemo, hasDiorama } from "../components/media";
import { chapters, experience } from "../lib/work";
import "../components/a11y.css";
import "../product.css";

const EMAIL = "deepchand89k@gmail.com";

/** Everything not featured above, shown with a recording or miniature when one exists. */
const FEATURED = new Set(["ml-portfolio", "rehearsal-studio", "discuria", "thinkforge"]);
const rest = chapters.flatMap((c) => c.work).filter((w) => !w.noPage && !FEATURED.has(w.slug));
const shown = rest.filter((w) => hasDemo(w.slug) || hasDiorama(w.slug));
const listed = rest.filter((w) => !hasDemo(w.slug) && !hasDiorama(w.slug));

export const metadata = { title: "Work, in brief | Deepak Singh Kandari" };

export default function Work() {
  return (
    <>
      <a href="#work" className="skip-link">
        Skip to the work
      </a>
      <Navbar />
      <main className="pg">
        <section className="top">
          <div className="split">
            <div className="stack">
              <p className="kicker">AI / ML engineer · Toronto</p>
              <h1>I build AI systems, then measure whether they work.</h1>
              <p className="muted">
                Retrieval, evaluation, agents and local models, plus the interfaces they ship in. Thirteen years of
                frontend for regulators and banks came first.
              </p>
              <div className="btns">
                <a href="#work" className="btn solid">
                  See the work <ArrowRight size={13} />
                </a>
                <a href={`mailto:${EMAIL}`} className="btn">
                  <Mail size={13} /> Email me
                </a>
                <a href="https://github.com/aptsalt" className="btn" target="_blank" rel="noopener noreferrer">
                  <Github size={13} /> GitHub
                </a>
              </div>
            </div>
            <div>
              <div className="wide">
                <Demo full slug="rehearsal-studio-result" bar="my blockout → the generated shot" label="A grey 3D blockout beside the video generated from it" />
              </div>
              <p className="muted" style={{ fontSize: "0.78rem", marginTop: 10 }}>
                From my own tool: I block the shot in 3D first, then the model renders it.
              </p>
            </div>
          </div>
          <div className="nums" style={{ marginTop: 40 }}>
            <div>
              <b>0.703</b>
              <span>NDCG@10 after fine-tuning a retriever, from 0.645. BEIR SciFact, 300 test queries.</span>
            </div>
            <div>
              <b>2.42</b>
              <span>Bits per character from a GPT I trained from scratch. Bigram baseline: 3.60.</span>
            </div>
            <div>
              <b>62%</b>
              <span>My LLM router&apos;s complexity classifier on length-matched prompts. Best length rule: 41%.</span>
            </div>
          </div>
        </section>

        <section id="work">
          <p className="kicker">Model work</p>
          <div className="split" style={{ marginTop: 14 }}>
            <div className="stack">
              <h2>A retriever that beats the one it started from</h2>
              <p className="muted">
                I fine-tuned MiniLM on scientific claims and scored it on queries it never saw. The same repo holds the
                GPT I built from scratch and a PPO agent, each with a baseline and a command that reproduces it.
              </p>
              <div className="btns">
                <Link href="/projects/ml-portfolio" className="btn solid">
                  Case study <ArrowRight size={13} />
                </Link>
                <a href="https://github.com/aptsalt/ml-portfolio" className="btn" target="_blank" rel="noopener noreferrer">
                  <Github size={13} /> Code
                </a>
              </div>
            </div>
            <div className="stack" style={{ alignItems: "stretch", gap: 26 }}>
              {hasDiorama("ml-portfolio") && <Diorama slug="ml-portfolio" label="A miniature foundry casting glowing blocks" />}
              <div className="bars" role="img" aria-label="NDCG at 10 on SciFact: fine-tuned 0.703, original 0.645">
                <div><span>MiniLM, fine-tuned</span><span><i style={{ width: "70.3%" }} /></span><b>0.703</b></div>
                <div><span>MiniLM, as shipped</span><span><i className="base" style={{ width: "64.5%" }} /></span><b>0.645</b></div>
              </div>
              <div className="bars" role="img" aria-label="Bits per character, lower is better: GPT 2.42, bigram 3.60, unigram 4.85">
                <div><span>My GPT (bits/char)</span><span><i style={{ width: "48.4%" }} /></span><b>2.42</b></div>
                <div><span>Bigram baseline</span><span><i className="base" style={{ width: "72%" }} /></span><b>3.60</b></div>
                <div><span>Unigram baseline</span><span><i className="base" style={{ width: "97%" }} /></span><b>4.85</b></div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <p className="kicker">Tooling for video models</p>
          <div className="split flip" style={{ marginTop: 14 }}>
            <div className="stack">
              <h2>Rehearsal Studio: see the camera before you spend the GPU</h2>
              <p className="muted">
                Block a scene once with stand-ins, let an agent render many takes on the CPU, pick one, and the pick
                directs the video model.
              </p>
              <div className="btns">
                <Link href="/projects/rehearsal-studio" className="btn solid">
                  Case study <ArrowRight size={13} />
                </Link>
              </div>
            </div>
            <div className="wide">
              <Demo slug="rehearsal-studio" bar="rehearsal studio" label="Tour of Rehearsal Studio: blocking, takes and the take wall" />
            </div>
          </div>
        </section>

        <section>
          <p className="kicker">A live product</p>
          <div className="split" style={{ marginTop: 14 }}>
            <div className="stack">
              <h2>Discuria: scores how a person reasons</h2>
              <p className="muted">
                Designed, built and run by me. A person works an open problem in writing and gets a scored breakdown of
                how they thought.
              </p>
              <div className="btns">
                <a href="https://discuria.space" className="btn solid" target="_blank" rel="noopener noreferrer">
                  Try it <ArrowUpRight size={13} />
                </a>
                <Link href="/projects/discuria" className="btn">
                  Case study <ArrowRight size={13} />
                </Link>
              </div>
            </div>
            <Demo slug="discuria" bar="discuria.space" label="Discuria in use: a problem opened and three steps of reasoning added" />
          </div>
        </section>

        <section>
          <h2>More that runs</h2>
          <div className="cards">
            {shown.map((w) => (
              <Link key={w.slug} href={`/projects/${w.slug}`} className="card">
                {hasDemo(w.slug) ? <Demo slug={w.slug} label={`${w.name} in the browser`} /> : <Diorama slug={w.slug} label={w.name} />}
                <h3>{w.name}</h3>
                <p>
                  {w.stat} {w.statLabel}
                </p>
              </Link>
            ))}
          </div>
          <div className="plain">
            {listed.map((w) => (
              <div key={w.slug}>
                <h3>
                  <Link href={`/projects/${w.slug}`}>{w.name}</Link>
                </h3>
                <p>
                  {w.stat} {w.statLabel}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="split">
            <div className="stack">
              <h2>The lab, after hours</h2>
              <p className="muted">
                Films, 3D sets you can walk through, a voice and face clone, three machines on one GPU queue, and the
                dated list of what failed.
              </p>
              <Link href="/" className="btn">
                Walk through it <ArrowRight size={13} />
              </Link>
            </div>
            {hasDiorama("room-machines") ? (
              <Diorama slug="room-machines" label="Miniature of three machines sharing one queue" />
            ) : (
              <Demo slug="shotloop" bar="previs review" label="A blocked 3D scene played back for review" />
            )}
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <div className="plain">
            {experience.map((job) => (
              <div key={job.company}>
                <p className="kicker">{job.period}</p>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="stack">
          <h1>Want this on your team?</h1>
          <p className="muted">I build AI features end to end, from the eval to the interface.</p>
          <div className="btns">
            <a href={`mailto:${EMAIL}`} className="btn solid">
              <Mail size={13} /> {EMAIL}
            </a>
            <a href="https://linkedin.com/in/deepaksinghkandari" className="btn" target="_blank" rel="noopener noreferrer">
              <Linkedin size={13} /> LinkedIn
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
