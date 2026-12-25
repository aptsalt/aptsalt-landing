import type { CSSProperties, ReactNode } from "react";
import "./hero.css";

type ChapterRef = { id: string; numeral: string; name: string };

const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties;

/** One headline line that rises out of its own mask. */
function Line({ children, turn, order }: { children: ReactNode; turn?: boolean; order: number }) {
  return (
    <span className={`hx-line${turn ? " is-turn" : ""}`}>
      <span className="hx-line-in" style={cssVars({ "--o": order })}>
        {children}
      </span>
    </span>
  );
}

export function Hero({ total, chapters }: { total: number; chapters: number }) {
  return (
    <div className="hx" data-focus="right">
      <div className="hx-body">
        <p className="hx-kicker">
          <span className="hx-kicker-rule" aria-hidden="true" />
          <span>Senior Frontend &amp; AI Engineer</span>
          <span className="hx-kicker-place">Toronto</span>
        </p>
        <h1 className="hx-title">
          <Line order={0}>I spent a decade building</Line>
          <Line order={1}>the screens banks run on.</Line>
          <Line order={2} turn>
            Then I went <em>down to the weights</em>
          </Line>
          <Line order={3} turn>
            and built my way back up.
          </Line>
        </h1>
        <div className="hx-foot">
          <ul className="hx-facts">
            <li>
              <b>{total}</b> projects
            </li>
            <li>
              <b>{chapters}</b> chapters
            </li>
            <li>
              <b>1</b> path
            </li>
          </ul>
          <a href="#prologue" className="hx-cue">
            <span>Begin</span>
            <span className="hx-cue-track" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

const sentencesOf = (text: string) => (text.match(/[^.!?]+[.!?]+/g) ?? [text]).map((s) => s.trim());
const isStep = (sentence: string) => /^(So|Then)\b/.test(sentence);

/**
 * The prologue, set as a short lede, the steps of the path, and a closing line.
 * Words light up one by one as the block crosses the viewport (the stage sets --p).
 * When there is one step per chapter, each step links to its chapter.
 */
export function Prologue({ text, chapters }: { text: string; chapters: ChapterRef[] }) {
  const sentences = sentencesOf(text);
  const first = sentences.findIndex(isStep);
  const last = sentences.findLastIndex(isStep);
  const lede = first < 0 ? sentences : sentences.slice(0, first);
  const steps = first < 0 ? [] : sentences.slice(first, last + 1);
  const close = first < 0 ? [] : sentences.slice(last + 1);
  const linked = steps.length === chapters.length;

  let cursor = 0;
  const words = (sentence: string) =>
    sentence.split(" ").map((word) => {
      const i = cursor++;
      return (
        <span key={i} className="px-w" style={cssVars({ "--i": i })}>
          {word}{" "}
        </span>
      );
    });

  const ledeWords = lede.map(words);
  const stepWords = steps.map((step) => ({ at: cursor, words: words(step) }));
  const closeWords = close.map(words);

  return (
    <div id="prologue" className="px" data-scrub style={cssVars({ "--n": cursor })}>
      <p className="px-mark">
        <span className="px-mark-rule" aria-hidden="true" />
        Prologue
      </p>
      <p className="px-lede">{ledeWords}</p>
      {steps.length > 0 && (
        <ol className="px-steps">
          {stepWords.map((step, i) => {
            const chapter = linked ? chapters[i] : undefined;
            const body = (
              <>
                <span className="px-num px-w" style={cssVars({ "--i": step.at })} aria-hidden="true">
                  {chapter ? chapter.numeral : String(i + 1).padStart(2, "0")}
                </span>
                <span className="px-step-text">{step.words}</span>
              </>
            );
            return (
              <li key={i} style={cssVars({ "--s": i })}>
                {chapter ? (
                  <a href={`#${chapter.id}`} className="px-step" aria-label={`${steps[i]} Chapter ${chapter.numeral}, ${chapter.name}`}>
                    {body}
                  </a>
                ) : (
                  <span className="px-step">{body}</span>
                )}
              </li>
            );
          })}
        </ol>
      )}
      {close.length > 0 && <p className="px-close">{closeWords}</p>}
    </div>
  );
}
