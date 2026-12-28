import Link from "next/link";
import { LoopVideo } from "./loop-video";
import { Diorama } from "./media";
import { MakingOf, RehearsalShowcase, TasteLoop } from "./showcase";
import { Studio } from "./studio";
import { WorldsSplat } from "./worlds-splat";
import { Adapters } from "./adapters";
import { Fold } from "./fold";

const BASE = "/aptsalt-landing/workshop";

type Shot = { src: string; alt: string; label: string; width: number; height: number };

function Frame({ shot, tall }: { shot: Shot; tall?: boolean }) {
  return (
    <figure className={`plate-frame ${tall ? "is-tall" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${BASE}/${shot.src}`} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
      <figcaption>{shot.label}</figcaption>
    </figure>
  );
}

function Clip({
  name,
  alt,
  label,
  width,
  height,
  tall,
  wide,
}: {
  name: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  tall?: boolean;
  wide?: boolean;
}) {
  return (
    <figure className={`plate-frame ${tall ? "is-tall" : ""} ${wide ? "is-wide" : ""}`}>
      <LoopVideo src={`${BASE}/${name}.mp4`} poster={`${BASE}/${name}.jpg`} label={alt} width={width} height={height} />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function Film({ name, title, note }: { name: string; title: string; note: string }) {
  return (
    <figure className="plate-frame film-player">
      <video src={`${BASE}/${name}.mp4`} poster={`${BASE}/${name}.jpg`} controls playsInline preload="none" width={1280} height={720} aria-label={title} />
      <figcaption>
        {title} · {note}
      </figcaption>
    </figure>
  );
}

function Mark({ step, name }: { step: string; name: string }) {
  return (
    <p className="plate-mark" data-rise>
      <span>Workshop {step}</span>
      {name}
    </p>
  );
}

function Plate({
  step,
  name,
  title,
  children,
  media,
  flip,
  notes,
}: {
  step: string;
  name: string;
  title: string;
  children: React.ReactNode;
  media: React.ReactNode;
  flip?: boolean;
  notes?: { value: string; label: string }[];
}) {
  return (
    <article className={`plate ${flip ? "is-flip" : ""}`}>
      <div className="plate-copy">
        <Mark step={step} name={name} />
        <h3 className="plate-title" data-rise>
          {title}
        </h3>
        <div className="plate-body" data-rise>
          {children}
        </div>
        {notes && (
          <dl className="plate-notes" data-rise>
            {notes.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="plate-media" data-rise>
        {media}
      </div>
    </article>
  );
}

const TOOLS = [
  { slug: "karkhana", name: "Karkhana", line: "The content workshop: intake, search, queue, timeline, renderer." },
  { slug: "rehearsal-studio", name: "Rehearsal Studio", line: "Many takes of a shot as CPU previs, before any GPU time." },
  { slug: "shotloop", name: "ShotLoop", line: "Review Blender previs and re-render only the shots that changed." },
  { slug: "taste-brain", name: "Taste Brain", line: "A graph of everything I have liked or rejected." },
];

function ToolLinks({ tools }: { tools: { slug: string; name: string; line: string }[] }) {
  return (
    <ul className="tool-links" data-rise>
      {tools.map((t) => (
        <li key={t.slug}>
          <Link href={`/projects/${t.slug}`}>
            <b>{t.name}</b>
            <span>{t.line}</span>
            <i aria-hidden="true">Case study →</i>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const COUNTS = [
  { value: "14", label: "weeks, September to December" },
  { value: "3", label: "machines at home" },
  { value: "95", label: "agent playbooks installed" },
  { value: "345", label: "notes in the agents' memory" },
  { value: "2,208", label: "GPU jobs granted a turn" },
];

const MACHINES = [
  {
    name: "DGX Spark",
    role: "Capacity, not speed. It holds the models that fit nowhere else.",
    facts: [
      "128 GB of unified memory, 20 Arm cores",
      "Trains a 3.16M-gaussian splat in 56 minutes",
      "One still to a 3D character in about 36 seconds",
      "A 5-second character swap at 480p in about 115 seconds",
    ],
  },
  {
    name: "RTX 4090 laptop",
    role: "Speed. Anything that fits in 16 GB goes here first.",
    facts: [
      "A 4-second 1920x1088 shot in about 300 seconds, two stages",
      "Distilled 8 steps plus a refine pass beat 32 full steps on sharpness",
      "Upscales to 4K at about a minute per 5 seconds",
    ],
  },
  {
    name: "Mac mini",
    role: "Always on. Voices, speech-to-text and the model gateway.",
    facts: [
      "A 35B mixture-of-experts model at 41 tokens a second in under 20 GB",
      "A dense 27B model on the same box: 6 tokens a second. Memory bandwidth decides.",
      "Sat unused because its disk was 99% full. Housekeeping is engineering too.",
    ],
  },
];

const LADDER = [
  { label: "Baseline", minutes: 65.4, model: "MiniMax H3 fl2va · 66.3 GB · BF16 · 20 steps" },
  { label: "Sparse attention, 8-bit attention", minutes: 45.7, model: "Same 66.3 GB BF16 weights · 20 steps · INT8 dense attention, sol-attn sparse after the first 20% of steps" },
  { label: "Plus a turbo adapter", minutes: 19.1, model: "Same, plus the H3 turbo LoRA (2.0 GB, BF16) · 8 steps · warm run" },
  { label: "A different, distilled model", minutes: 5.3, model: "LTX 2.5 22B distilled · 21.5 GB · INT8 · 8 steps, x2 latent upscale, then 3 steps" },
];

const STACKS = [
  "H3 runs: Qwen3-VL 32B text encoder (15.7 GB, NVFP4 4-bit), video VAE (5.2 GB, FP16), audio VAE (0.6 GB, FP32)",
  "LTX run: Gemma 4 12B text encoder (15.4 GB, INT8), video VAE (1.5 GB, BF16), audio VAE (0.4 GB, BF16), latent upscaler (1.0 GB, BF16)",
  "Every row: one 15 second shot, 1344×768, 24 fps, with audio, on a DGX Spark (GB10, 128 GB unified memory)",
];

const LEDGER = [
  { when: "15 Sep", broke: "First reels narrated by a stock voice. Rejected as flat and robotic.", taught: "The voice matters more than the pixels. That started the cloning work." },
  { when: "8 Oct", broke: "Render models sat on 80 GB with an empty queue; a second job took the desktop and remote access down with it.", taught: "Every job now checks free memory first and volunteers to be killed first." },
  { when: "11 Oct", broke: "Automating a hosted video site returned 403 on every request.", taught: "Never build on a website you cannot automate. Keep a local lane." },
  { when: "13 Oct", broke: "An automatic similarity score, used to steer Blender geometry toward a reference image, turned out to be unreliable.", taught: "A single metric cannot steer geometry. Side-by-side strips and eyes decide." },
  { when: "12 Nov", broke: "Two agent sessions launched heavy jobs at once. One was killed at 03:38 and the queue sat blocked for four hours.", taught: "Parallel agents need one lease for the GPU. Then the lease needed a liveness check." },
  { when: "20 Nov", broke: "A comedy with free cinematic blocking: crowds, stairs, many sets. Two minutes in, rejected.", taught: "Sitcom grammar: a few standing sets, fixed marks, one speaker per shot." },
  { when: "23 Nov", broke: "Narration measured at 144 to 162 words a minute. Too slow, and stretching it sounded worse.", taught: "Gate every voice build on measured pace before a single lip-synced take is rendered." },
  { when: "21 Dec", broke: "A script named queue.py shadowed the standard library and relaunched itself: about 6,300 processes for ten hours.", taught: "Never name a file after a standard module. Lock single-instance loops." },
  { when: "23 Dec", broke: "A contest entry lost. I had an agent break down all 23 winners against it.", taught: "Same spend as the median winner. It lost on craft: slowest cut of 24 films, told backwards. Ten rules written down." },
  { when: "25 Dec", broke: "My own measurements assumed a model token was 16 pixels wide. The model code says 32.", taught: "Read the code before trusting your numbers. They were re-run, and got worse." },
];

export function Workshop() {
  return (
    <section id="workshop" className="workshop" aria-label="The workshop: films, sets, clones, models and tools built after hours">
      <header className="workshop-open">
        <p className="plate-mark" data-rise>
          <span>After hours</span>
          The workshop
        </p>
        <h2 className="workshop-title" data-rise>
          The repos are half of it. <em>The other half is a film studio that fits on a desk.</em>
        </h2>
        <p className="workshop-lede" data-rise>
          Since September I have been finding out what open models can do by making things with them: films, a clone of myself, 3D sets, worlds you can
          walk through. Most attempts failed. Each failure became a written rule, and the rules became tools. This is that record.
        </p>
        <dl className="workshop-counts" data-rise>
          {COUNTS.map((c) => (
            <div key={c.label}>
              <dt>{c.label}</dt>
              <dd>{c.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Fold step="01" name="Machines" title="Three machines, one queue.">
        {/* 01 machines */}
        <article className="machines">
          <div className="machines-head">
            <Mark step="01" name="Machines" />
            <h3 className="plate-title" data-rise>
              Three machines, one queue.
            </h3>
            <p className="plate-body" data-rise>
              Nearly everything here runs at home; the contest film also used paid cloud generation. Each machine has one job it is good at, and a single
              queue decides who gets the GPU, so several agents can work at once without taking the desk down.
            </p>
          </div>
          <div className="machines-figure" data-rise>
            <div className="stage"><Diorama slug="room-machines" label="Three machines joined to one GPU queue" /></div>
          </div>
          <div className="machines-grid">
            {MACHINES.map((m) => (
              <div key={m.name} className="machine" data-rise>
                <h4>{m.name}</h4>
                <p>{m.role}</p>
                <ul>
                  {m.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </Fold>

      <Fold step="02" name="Sets" title="It starts with one picture.">
        {/* 02 sets */}
        <Plate
          step="02"
          name="Sets"
          title="It starts with one picture."
          media={
            <div className="plate-pair">
              <Frame
                shot={{
                  src: "set-layout.webp",
                  alt: "Plain Blender render of a ramen shop interior: counter, stools, pots and lanterns with flat lighting",
                  label: "Blender layout, built by an agent loop",
                  width: 1400,
                  height: 788,
                }}
              />
              <Frame
                shot={{
                  src: "set-photoreal.webp",
                  alt: "The same ramen shop from the same camera, now photoreal with steam, worn wood and warm lantern light",
                  label: "Same camera, repainted by a local image model",
                  width: 1368,
                  height: 768,
                }}
              />
            </div>
          }
        >
          <p>
            An agent reads a single concept image and builds the room in Blender: it places geometry, renders, compares against the picture, and fixes what is
            off. The layout frame then goes through a local image model that keeps the geometry and repaints the surface.
          </p>
          <p>Because the room is real 3D, every later shot has the same counter, the same stools, the same door.</p>
        </Plate>

        <MakingOf />
      </Fold>

      <Fold step="03" name="Worlds" title="Trained on the desk, not in a cloud.">
        {/* 03 worlds */}
        <WorldsSplat />

        <div className="painting-move">
          <p className="plate-body" data-rise>
            Also used for camera moves through paintings: MoGe-2 for depth and Voyager for the orbit, both run locally.
          </p>
          <div className="plate-pair">
            <Frame
              shot={{
                src: "painting-depth.webp",
                alt: "Grey depth map of a painting of Socrates' death: the near figures are bright and the far doorway is black",
                label: "Depth read from the flat painting",
                width: 900,
                height: 605,
              }}
            />
            <Clip
              name="clip-painting-orbit"
              alt="The camera moving through a painting of Socrates' death, with the matching depth map moving underneath"
              label="Camera move: picture above, depth below"
              width={768}
              height={1024}
              tall
            />
          </div>
        </div>
      </Fold>

      <Fold step="04" name="Models on trial" title="Every model gets timed, then judged by eye.">
        {/* 04 models on trial */}
        <Plate
          step="04"
          name="Models on trial"
          title="Every model gets timed, then judged by eye."
          flip
          media={
            <div className="plate-stack">
              <Clip
                name="clip-anime"
                alt="Cel-anime clip: a child in goggles and a yellow hoodie lunges across a rooftop at dusk and catches a glowing cube"
                label="Cel-anime action test, rendered locally on the DGX"
                width={1280}
                height={720}
              />
              <Frame
                shot={{
                  src: "models-styles.webp",
                  alt: "Grid of the same rooftop beat rendered in nine styles, six frames each: cel anime, ink wash, retro anime, painterly and others",
                  label: "One beat, nine styles, same prompt",
                  width: 1900,
                  height: 713,
                }}
              />
            </div>
          }
        >
          <p>
            One 15-second identity shot, rendered four ways. Two rounds of optimisation took the heavy model from 65.4 minutes to 19.1. A different,
            distilled model did it in 5.3, but changed small details on the character. Each wins on different shots, so shots are routed by type.
          </p>
          <div className="ladder" role="img" aria-label={`Render time for one 15 second shot. ${LADDER.map((r) => `${r.minutes} minutes: ${r.model}`).join(". ")}`}>
            {LADDER.map((row) => (
              <div key={row.label} className="ladder-row">
                <span>{row.label}</span>
                <span className="ladder-track">
                  <i style={{ width: `${(row.minutes / 65.4) * 100}%` }} />
                </span>
                <b>{row.minutes} min</b>
                <small>{row.model}</small>
              </div>
            ))}
          </div>
          <ul className="ladder-stacks">
            {STACKS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Plate>

        <div className="strip" data-rise>
          <Clip name="clip-eyes" alt="Close-up of an animated Hanuman, amber eyes wide, then narrowing into a knowing look" label="4090 laptop · Hanuman, the eyes · image to video" width={1920} height={1080} wide />
          <Clip name="clip-ship" alt="A cargo ship at sea under a low sun" label="DGX · live-action look · image to video" width={720} height={1270} />
          <Clip name="clip-cat" alt="A tabby cat asleep in a stripe of sunlight" label="DGX · live-action look · image to video" width={720} height={1270} />
          <Clip name="clip-wafer" alt="A slow push-in on a silicon wafer throwing rainbow reflections" label="DGX · dolly-in camera adapter" width={576} height={1024} />
          <Clip name="clip-teardown" alt="An exploded view of a server rack coming apart on a glossy floor, animated in Blender from NVIDIA's SimReady rack model" label="Blender · teardown explainer · rack model by NVIDIA, CC BY 4.0" width={720} height={900} />
        </div>
      </Fold>

      <Fold name="Adapters" title="A few of the adapters I have trained.">
        <Adapters />
      </Fold>

      {/* 05 clone */}
      <Studio />

      {/* 06 films */}
      <Plate
        step="06"
        name="Films"
        title="Short films, cut where they were rendered."
        flip
        media={
          <div className="plate-stack">
            <Film name="film-allocation-s9" title="ALLOCATION: Sublevel 9" note="Higgsfield Sakuga contest entry · 88 seconds" />
            <Film name="film-vajra" title="Hanuman and the Vajra" note="3D mythology short · stills on the DGX, clips on the 4090" />
            <Frame
              shot={{
                src: "film-cinecats.webp",
                alt: "Contact sheet of twenty cinematic stills: kittens and a chihuahua in a rainy all-night corner shop, the same set and cast in every frame",
                label: "Animal comedy short: one set, one cast, twenty shots",
                width: 1500,
                height: 1071,
              }}
            />
          </div>
        }
      >
        <p>
          A science series, a mockumentary comedy, an animal comedy, mythology shorts and a dystopian film that grew from an 88-second contest entry into a
          28-minute screenplay.
        </p>
        <p>
          The first comedy looked right and was not funny. Image quality is not the film: writing, timing and sound decide it. The rule now: block the
          film as a rough animatic before rendering a frame.
        </p>
      </Plate>

      <Fold step="07" name="Looks and dioramas" title="A look is a recipe that has passed a test.">
        {/* 07 looks */}
        <article className="looks">
          <div className="machines-head">
            <Mark step="07" name="Looks and dioramas" />
            <h3 className="plate-title" data-rise>
              A look is a recipe that has passed a test.
            </h3>
            <p className="plate-body" data-rise>
              Eleven named looks, each carrying its test status: two passed on stills, one passed as a tool, one failed, seven not tested yet. Explainers
              get their own forms: isometric figures and miniature worlds written as code, so each frame is a pure function of time.
            </p>
          </div>
          <div className="looks-grid" data-rise>
            <Frame
              shot={{ src: "look-paperskin.webp", alt: "A weathered farmer in a conical hat letting grain fall into a wooden bowl, terraced fields behind", label: "Paper-skin history · passed", width: 720, height: 1271 }}
            />
            <Frame
              shot={{ src: "look-inkred.webp", alt: "Black ink silhouettes of spear soldiers lining a stone path toward a single red sun on cream paper", label: "Ink with one red · passed", width: 720, height: 1271 }}
            />
            <Frame
              shot={{ src: "look-diorama.webp", alt: "A miniature model town on a wooden plinth: rows of small houses beside a grey data-centre block", label: "Miniature set, generated", width: 720, height: 1271 }}
            />
            <Frame
              shot={{ src: "look-isometric.webp", alt: "An isometric technical figure of a scale weighing reasoning: weights, a spring platform, a dial and a readout", label: "Isometric figure, drawn in code", width: 1400, height: 1038 }}
            />
          </div>
        </article>
      </Fold>

      <Fold step="08" name="Rehearsal Studio" title="Decide the shot before paying to generate it.">
        <RehearsalShowcase />
      </Fold>

      <Fold step="09" name="Karkhana Brain" title="A loop that learns what I like.">
        <TasteLoop />
      </Fold>

      <Fold step="10" name="Tools" title="So I built the workshop itself.">
        {/* 08 tools */}
        <Plate
          step="10"
          name="Tools"
          title="So I built the workshop itself."
          media={
            <div className="plate-stack">
              <Frame
                shot={{
                  src: "karkhana-timeline.webp",
                  alt: "Screenshot of a browser video editor with a preview, a four-track timeline and tabs for clip, bin, inbox and storyboard",
                  label: "Karkhana · timeline editor, on a test project",
                  width: 1440,
                  height: 900,
                }}
              />
              <Clip
                name="clip-previs"
                alt="Split screen: on the left a grey 3D blocking of a woman walking in through a door to a man seated at a desk, on the right the generated film shot of the same framing"
                label="Rehearsal Studio · blocking beside the generated shot (experimental)"
                width={1600}
                height={440}
              />
              <Frame
                shot={{
                  src: "tool-brain.webp",
                  alt: "A dark map of dotted islands labelled music, looks and styles, stories and scripts, reels and creators, each with a count",
                  label: "Taste Brain · everything I have liked or rejected, as a map",
                  width: 1440,
                  height: 900,
                }}
              />
            </div>
          }
          notes={[
            { value: "72", label: "tools an agent can call in Karkhana" },
            { value: "10,489", label: "nodes in the taste graph" },
            { value: "82", label: "tests in Rehearsal Studio" },
          ]}
        >
          <p>
            Karkhana is the content workshop: intake, search, generation queue, timeline editor, renderer. Rehearsal Studio blocks a scene in 3D and renders
            many takes on the CPU, so the camera is chosen before any GPU time is spent.
          </p>
          <p>
            The first Taste Brain was a static page. The verdict was that it was a picture of data, not something to work in, so it was rebuilt as an app.
          </p>
          <div className="stage"><Diorama slug="room-tools" label="A film assembly line" /></div>
          <ToolLinks tools={TOOLS} />
        </Plate>
      </Fold>

      <Fold step="11" name="Harness" title="The agents remember, and they wait their turn.">
        {/* 09 harness */}
        <article className="harness">
          <div className="machines-head">
            <Mark step="11" name="Harness" />
            <h3 className="plate-title" data-rise>
              The agents remember, and they wait their turn.
            </h3>
            <p className="plate-body" data-rise>
              Lessons used to die with the session that learned them. Now they are written down as playbooks and notes, synced across all three machines, and
              read back before work starts.
            </p>
          </div>
          <div data-rise>
            <div className="stage"><Diorama slug="room-harness" label="Agents queuing at one machine beside drawers of notes" /></div>
          </div>
          <dl className="harness-grid" data-rise>
            <div>
              <dt>Playbooks</dt>
              <dd>95</dd>
              <p>Written procedures an agent loads for a job: turning one image into a 3D set, routing a shot to the right model, intake of a shared clip. The count includes third-party sets.</p>
            </div>
            <div>
              <dt>Specialist agents</dt>
              <dd>16</dd>
              <p>A director council, a clip checker that knows the script, a treatment planner, reviewers.</p>
            </div>
            <div>
              <dt>Memory notes</dt>
              <dd>345</dd>
              <p>Verdicts, recipes and failures. For exact names, keyword search ranked the right note first 13 times in 14; embeddings, 5 in 14. On 20 reworded questions, hybrid search won with 13.</p>
            </div>
            <div>
              <dt>One GPU lease</dt>
              <dd>2,208</dd>
              <p>Turns granted since 12 November. A stalled holder is noticed; a small job may run beside a big one.</p>
            </div>
          </dl>
        </article>
      </Fold>

      <Fold step="12" name="Research" title="And one question would not leave.">
        {/* 10 research */}
        <Plate step="12" name="Research" title="And one question would not leave." flip media={<TokenGrid />}>
          <p>
            Swapping one person into a video makes the model redraw every token of every frame, though most of the picture does not change. How much really
            changes, and can the rest be skipped without visible damage?
          </p>
          <p>
            On 171 clip pairs with and without an object, covering 95% of what changes takes a median 68% of tokens if you only widen the mask, against 19% for
            the exact footprint. A literature search found the simple version already taken, so the work moved to shadows, reflections and contact. There is a
            paper draft; it is unpublished.
          </p>
          <ToolLinks tools={[{ slug: "token-sparsity", name: "Token Sparsity", line: "What a mask costs, and what it misses." }]} />
        </Plate>
      </Fold>

      <Fold name="What broke" title="Ten failures, and the rule each one left behind.">
        {/* ledger */}
        <article className="ledger-fail">
          <div className="machines-head">
            <p className="plate-mark" data-rise>
              <span>The learning curve</span>
              What broke
            </p>
            <h3 className="plate-title" data-rise>
              Ten failures, and the rule each one left behind.
            </h3>
          </div>
          <ol className="fail-list">
            {LEDGER.map((row) => (
              <li key={row.when} data-rise>
                <time>{row.when}</time>
                <p className="fail-broke">{row.broke}</p>
                <p className="fail-taught">{row.taught}</p>
              </li>
            ))}
          </ol>
        </article>
      </Fold>

    </section>
  );
}

/** A frame cut into tokens: the figure is recomputed, the rest is reused. Drawn in CSS, no data behind it. */
function TokenGrid() {
  const cols = 26;
  const rows = 15;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dx = c - 13;
      const head = (dx * dx) / 5 + ((r - 4) * (r - 4)) / 6 < 1;
      const body = (dx * dx) / 14 + ((r - 9.5) * (r - 9.5)) / 16 < 1;
      const legs = r > 11 && Math.abs(dx) < 2.4;
      const shadow = r > 12 && dx > 2 && dx < 8 - (14 - r) * 2;
      cells.push(
        <i
          key={`${r}-${c}`}
          className={head || body || legs ? "is-hot" : shadow ? "is-shadow" : undefined}
          style={{ ["--d" as string]: `${((c * 7 + r * 13) % 11) * 0.18}s` }}
        />
      );
    }
  }
  return (
    <figure className="plate-frame token-figure">
      <div className="token-grid" style={{ ["--cols" as string]: cols }} aria-hidden="true">
        {cells}
      </div>
      <figcaption>Illustration: the person (warm), the shadow it casts (pale), and tokens that could be reused</figcaption>
    </figure>
  );
}
