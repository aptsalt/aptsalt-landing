import { WorldsSplat } from "./worlds-splat";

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

function Plate({
  step,
  name,
  title,
  children,
  media,
  flip,
}: {
  step: string;
  name: string;
  title: string;
  children: React.ReactNode;
  media: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <article className={`plate ${flip ? "is-flip" : ""}`}>
      <div className="plate-copy" data-rise>
        <p className="plate-mark">
          <span>Workshop {step}</span>
          {name}
        </p>
        <h3 className="plate-title">{title}</h3>
        <div className="plate-body">{children}</div>
      </div>
      <div className="plate-media" data-rise>
        {media}
      </div>
    </article>
  );
}

export function Workshop() {
  return (
    <section id="workshop" className="workshop" aria-label="The workshop: films, sets, clones and tools built after hours">
      <header className="workshop-open">
        <p className="plate-mark" data-rise>
          <span>After hours</span>
          The workshop
        </p>
        <h2 className="workshop-title" data-rise>
          The repos are half of it. <em>The other half is a film studio that fits on a desk.</em>
        </h2>
        <p className="workshop-lede" data-rise>
          Everything below was made on two machines at home, a DGX Spark and a laptop GPU, with open models and my own tools. It is where I test what the
          models can really do, and where most of the engineering ideas above came from.
        </p>
      </header>

      <Plate
        step="01"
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

      <WorldsSplat />

      <Plate
        step="03"
        name="Clone"
        title="A host who is me, and is not."
        flip
        media={
          <Frame
            tall
            shot={{
              src: "host-clone.webp",
              alt: "A generated portrait of the author in a blue shirt and cap, seated at a table behind two glowing model towers",
              label: "Generated host still, from one edited reference",
              width: 900,
              height: 1201,
            }}
          />
        }
      >
        <p>
          The presenter of my explainer series is a clone of me. The face comes from one edited still, carried from shot to shot. The voice is a cloned voice;
          I tested zero-shot and fine-tuned models side by side and kept the ones that survived a blind listen.
        </p>
        <p>The hard part was never likeness. It was consistency: the same watch, the same table, the same light, forty shots later.</p>
      </Plate>

      <Plate
        step="04"
        name="Films"
        title="Short films, cut where they were rendered."
        media={
          <div className="plate-stack">
            <Frame
              shot={{
                src: "film-stills.webp",
                alt: "Contact sheet of stylised 3D film stills: Himalayan peaks, a temple, a river and figures from a mythology short",
                label: "Stills for a mythology short, one benchmark pass",
                width: 1800,
                height: 817,
              }}
            />
            <Frame
              shot={{
                src: "cathedral.webp",
                alt: "A gothic cathedral nave with a rose window, rendered from a set rebuilt from one reference image",
                label: "Cathedral set, rebuilt from one reference image",
                width: 1368,
                height: 768,
              }}
            />
          </div>
        }
      >
        <p>
          Every still passes a written checklist before it becomes a clip. Clips are animated by local video models with pinned start, middle and end frames,
          then narrated, scored and cut on the same machine.
        </p>
        <p>Most tests fail. The ones that work get written down as a recipe, so the next film starts from what is known.</p>
      </Plate>

      <Plate
        step="05"
        name="Tools"
        title="So I built the workshop itself."
        flip
        media={
          <Frame
            shot={{
              src: "karkhana-timeline.webp",
              alt: "Screenshot of a browser video editor with a preview, a four-track timeline and tabs for clip, bin, inbox and storyboard",
              label: "Karkhana, timeline view",
              width: 1440,
              height: 900,
            }}
          />
        }
      >
        <p>
          Karkhana is my local content workshop: intake, search, generation queue, a timeline editor and a renderer. Finished clips from any model land in one
          inbox with their prompt attached.
        </p>
        <p>Every action in the editor is also a tool an agent can call, so a rough cut can be assembled without a mouse and then fixed by hand.</p>
      </Plate>

      <Plate step="06" name="Research" title="And one question would not leave." media={<TokenGrid />}>
        <p>
          Swapping one person into a video makes the model redraw every token of every frame, though most of the picture does not change. How much really
          changes, and can the rest be skipped without visible damage?
        </p>
        <p>
          That is now a measurement project with tests, an audit trail and a paper draft. It is not published yet, so there are no headline numbers here.
        </p>
      </Plate>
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
      cells.push(<i key={`${r}-${c}`} className={head || body || legs ? "is-hot" : undefined} style={{ ["--d" as string]: `${((c * 7 + r * 13) % 11) * 0.18}s` }} />);
    }
  }
  return (
    <figure className="plate-frame token-figure">
      <div className="token-grid" style={{ ["--cols" as string]: cols }} aria-hidden="true">
        {cells}
      </div>
      <figcaption>Illustration: tokens to recompute (warm) and tokens to reuse</figcaption>
    </figure>
  );
}
