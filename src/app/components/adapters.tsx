import Link from "next/link";
import { ADAPTERS } from "../lib/adapters";

const BASE = "/aptsalt-landing/loras";

export function Adapters() {
  const groups = [...new Set(ADAPTERS.map((a) => a.group))];
  return (
    <section id="adapters" className="adapters" aria-label="Every adapter I have trained">
      <p className="plate-mark">
        <span>LoRA</span>Adapters on the shelf
      </p>
      <h3 className="plate-title">{ADAPTERS.length} adapters trained on my own machines.</h3>
      <p className="adapters-lede">
        Characters, places, props and styles, one adapter each, so a film keeps its cast from shot to shot. Open one for its training run. Each card says whether it shows
        checkpoints (the same prompt at different training steps) or the images it was trained on.
      </p>
      {groups.map((group) => (
        <div key={group} className="adapters-group">
          <h4>{group}</h4>
          <ul>
            {ADAPTERS.filter((a) => a.group === group).map((a) => (
              <li key={a.slug}>
                <Link href={`/lora/${a.slug}/`}>
                <div>
                  {a.images.map((id, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={id} src={`${BASE}/${id}.webp`} alt={`${group}, ${a.name}: ${a.note.toLowerCase()}, image ${i + 1}`} width={300} height={300} loading="lazy" />
                  ))}
                </div>
                <b>{a.name}</b>
                <span>{a.meta}</span>
                <span>{a.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
