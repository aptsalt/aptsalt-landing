import { DEMOS, DIORAMAS, STILLS } from "../lib/media";
import { LivingStill } from "./living-still";
import "./living.css";
import { LoopVideo } from "./loop-video";

const BASE = "/aptsalt-landing";

export const hasDemo = (slug: string) => DEMOS.has(slug);
export const hasDiorama = (slug: string) => DIORAMAS.has(slug) || STILLS.has(slug);

/** A recording of the running software, in a plain window frame. */
export function Demo({ slug, label, bar, full }: { slug: string; label: string; bar?: string; full?: boolean }) {
  return (
    <figure className={full ? "win full" : "win"}>
      <div className="win-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{bar ?? slug}</span>
      </div>
      <LoopVideo src={`${BASE}/demo/${slug}.mp4`} poster={`${BASE}/demo/${slug}.jpg`} label={label} width={1280} height={800} />
    </figure>
  );
}

/** A generated miniature of how the project works, gently moving. */
export function Diorama({ slug, label }: { slug: string; label: string }) {
  return (
    <figure className="dio">
      {DIORAMAS.has(slug) ? (
        <LoopVideo src={`${BASE}/dio/${slug}.mp4`} poster={`${BASE}/dio/${slug}.webp`} label={label} width={1280} height={704} />
      ) : (
        <LivingStill src={`${BASE}/dio/${slug}.webp`} depth={`${BASE}/dio/${slug}-depth.webp`} label={label} />
      )}
    </figure>
  );
}
