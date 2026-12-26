import { ADAPTERS } from "../lib/adapters";

const BASE = "/aptsalt-landing/loras";
const CATS = "CineCats";
const LABEL: Record<string, string> = { [CATS]: "Cats and friends (CineCats)" };
const ORDER = ["My own clone", CATS, "Discuria", "MASLOW", "Chaar", "Downline", "Fox Live", "Foxy Roadster", "Meera", "Kaliyug", "Styles"];
const OTHERS = [
  { name: "Garhwali language models", detail: "15 LoRA runs on Qwen3-8B and Sarvam-M: six on the first, nine on the second, plus two smoke tests" },
  { name: "Discuria video style", detail: "LTX video adapter for the house look in motion" },
  { name: "Doodle motion", detail: "LTX-Video 2B, 800 steps, trained on a 16 GB laptop" },
  { name: "Doodle line style and a doodle character", detail: "Stable Diffusion 1.5, on the same laptop" },
];

export function Adapters() {
  return (
    <section id="adapters" className="adapters" aria-label="Every adapter I have trained">
      <p className="plate-mark">
        <span>LoRA</span>Adapters on the shelf
      </p>
      <h3 className="plate-title">{ADAPTERS.length} picture and video adapters, and more for language.</h3>
      <p className="adapters-lede">
        One adapter per character, place, prop or style, so a film keeps its cast from shot to shot. A dot marks cards that show checkpoints at
        different training steps; the rest show training images.
      </p>
      {ORDER.map((group) => (
        <div key={group} className="adapters-group">
          <h4>{LABEL[group] ?? group}</h4>
          <ul>
            {ADAPTERS.filter((a) => a.group === group).map((a) => {
              const checkpoints = !a.note.startsWith("Training");
              return (
                <li key={a.slug} title={`${a.meta}. ${a.note}.`}>
                  <div>
                    {a.images.map((id, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={id} src={`${BASE}/${id}.webp`} alt={`${a.name}, ${checkpoints ? "checkpoint" : "training image"} ${i + 1}`} width={180} height={180} loading="lazy" />
                    ))}
                  </div>
                  <span>
                    {a.name}
                    {checkpoints && <i role="img" aria-label="checkpoints" />}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="adapters-group">
        <h4>Also trained</h4>
        <dl className="adapters-others">
          {OTHERS.map((o) => (
            <div key={o.name}>
              <dt>{o.name}</dt>
              <dd>{o.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
