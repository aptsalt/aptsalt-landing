import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bebas_Neue, Cormorant_Garamond, Fraunces, Orbitron, Oswald, Playfair_Display, Space_Grotesk, Yatra_One } from "next/font/google";
import { ADAPTERS } from "../../lib/adapters";
import { Gallery } from "./gallery";
import { TiltDeck } from "./tilt-deck";
import "./lora.css";

const bebas = Bebas_Neue({ variable: "--f-bebas", subsets: ["latin"], weight: "400", preload: false });
const cormorant = Cormorant_Garamond({ variable: "--f-cormorant", subsets: ["latin"], weight: "600", preload: false });
const fraunces = Fraunces({ variable: "--f-fraunces", subsets: ["latin"], preload: false });
const orbitron = Orbitron({ variable: "--f-orbitron", subsets: ["latin"], preload: false });
const oswald = Oswald({ variable: "--f-oswald", subsets: ["latin"], preload: false });
const playfair = Playfair_Display({ variable: "--f-playfair", subsets: ["latin"], preload: false });
const grotesk = Space_Grotesk({ variable: "--f-grotesk", subsets: ["latin"], preload: false });
const yatra = Yatra_One({ variable: "--f-yatra", subsets: ["latin"], weight: "400", preload: false });
const FONTS = [bebas, cormorant, fraunces, orbitron, oswald, playfair, grotesk, yatra].map((f) => f.variable).join(" ");

const PURPOSE: Record<string, string> = {
  Character: "holds one character's face, body and clothes from shot to shot",
  Cast: "holds several characters apart, so each keeps their own face",
  Places: "keeps the rooms and streets the same every time the story returns to them",
  Style: "carries the line, colour and light of the whole production",
  Vehicle: "keeps one machine's shape and paint from any angle",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ADAPTERS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = ADAPTERS.find((x) => x.slug === slug);
  return a ? { title: `${a.name}, ${a.group} adapter | Deepak Singh Kandari`, alternates: { canonical: `/lora/${a.slug}/` } } : {};
}

export default async function AdapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = ADAPTERS.findIndex((x) => x.slug === slug);
  const a = ADAPTERS[index];
  if (!a) notFound();
  const prev = ADAPTERS[(index - 1 + ADAPTERS.length) % ADAPTERS.length];
  const next = ADAPTERS[(index + 1) % ADAPTERS.length];
  const siblings = ADAPTERS.filter((x) => x.group === a.group && x.slug !== a.slug);
  const shown = a.outputs.length ? a.outputs : a.gallery.slice(0, 3);

  return (
    <main className={`lp ${FONTS}`} data-theme={a.theme}>
      <div className="lp-sky" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>

      <nav className="lp-nav">
        <Link href="/#adapters">All adapters</Link>
        <Link href={`/lora/${prev.slug}/`}>Previous: {prev.name}</Link>
        <Link href={`/lora/${next.slug}/`}>Next: {next.name}</Link>
      </nav>

      <header className="lp-hero">
        <div>
          <p>{a.group} · {a.kind} adapter</p>
          <h1>{a.name}</h1>
          <p>One LoRA that {PURPOSE[a.kind]}.</p>
        </div>
        <TiltDeck>
          {shown.slice(0, 3).map((s, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.id} src={`/aptsalt-landing/loras/${s.id}.webp`} width={s.w} height={s.h} alt={`${a.name}, ${a.outputs.length ? "checkpoint" : "training image"} ${i + 1}`} />
          ))}
        </TiltDeck>
      </header>

      <dl className="lp-specs">
        {a.specs.map((s) => (
          <div key={s.k}>
            <dt>{s.k}</dt>
            <dd>{s.v}</dd>
          </div>
        ))}
      </dl>

      {a.saved.length > 0 && (
        <section className="lp-block">
          <h2>The training run</h2>
          <p>Saved checkpoints along {a.total} steps.</p>
          <ol className="lp-run">
            {a.saved.map((s) => (
              <li key={s} style={{ left: `${Math.min(100, (s / a.total) * 100)}%` }}>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {a.outputs.length > 0 && (
        <section className="lp-block">
          <h2>What it learned</h2>
          <p>{a.note}.</p>
          <Gallery shots={a.outputs} label={`${a.name} checkpoint`} />
        </section>
      )}

      {a.gallery.length > 0 && (
        <section className="lp-block">
          <h2>What it was taught from</h2>
          <p>Training images, not output.</p>
          <Gallery shots={a.gallery} label={`${a.name} training image`} />
        </section>
      )}

      {a.caption && (
        <figure className="lp-caption">
          <blockquote>{a.caption}</blockquote>
          <figcaption>One of its training captions</figcaption>
        </figure>
      )}

      {siblings.length > 0 && (
        <section className="lp-block">
          <h2>More from {a.group}</h2>
          <ul className="lp-more">
            {siblings.map((x) => (
              <li key={x.slug}>
                <Link href={`/lora/${x.slug}/`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/aptsalt-landing/loras/${x.images[0]}.webp`} width={300} height={300} alt="" loading="lazy" />
                  <span>{x.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
