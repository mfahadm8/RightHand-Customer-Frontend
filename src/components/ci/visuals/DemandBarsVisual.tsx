import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./DemandBarsVisual.css";
import { armedClass } from "./useArmed";

export interface DemandBarsVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width; its height follows the mock. */
  className?: string;
}

interface HotRow {
  unit: string;
  demand: string;
  questions: number;
  confirmed: string;
  /** The unit whose lower demand triggers the buyer-match line at the end. */
  match?: boolean;
}

/** Mock hot list (listing details only, never performance figures). Up to 8 units in the product; 4 shown here. */
const ROWS: HotRow[] = [
  { unit: "#12 DHA 6, 10 marla", demand: "1.5 crore", questions: 4, confirmed: "confirmed today" },
  { unit: "#15 Bahria Town, 5 marla", demand: "85 lakh", questions: 3, confirmed: "confirmed yesterday", match: true },
  { unit: "#08 Gulberg, 1 kanal", demand: "12 crore", questions: 2, confirmed: "confirmed 3 days ago" },
  { unit: "#21 Johar Town, 7 marla", demand: "2.6 crore", questions: 1, confirmed: "confirmed 2 days ago" },
];

const MAX_QUESTIONS = Math.max(...ROWS.map((row) => row.questions));

/**
 * DemandBarsVisual: the hot list the dealer gets when he types `hot` on RightHand's number (product-facts 2.5):
 * the units buyers asked about most in the last 3 days, each with its demand, how many questions and when it was
 * last confirmed ("4 buyers asked", not "4 asks"), drawn as CI pill bars (600 ms grow, 90 ms stagger; the whole
 * sequence has started by ~1.3s, MOTION-SPEC budget).
 * It ends on the match line from 2.9: after the dealer lowers #15's demand (read back, [Theek hai] tapped),
 * RightHand says "N buyers ne milta julta poocha tha — 'buyers <code>' likhein" and the #15 bar is highlighted.
 * Not a morning push (that is coming soon).
 *
 * Where it is used: Home: AfterReplySection benchmarkVisual (dark card). Features: FeatureRowsSection row "hotlist".
 *
 * Motion starts when an ancestor [data-reveal] gets .is-visible, or on the visual's own IntersectionObserver.
 * The server render, no-JS and reduced motion show the final frame: start states apply only under .rh-armed,
 * set once the effect runs with motion allowed. SSR safe: browser APIs only in the effect.
 */
export const DemandBarsVisual = ({ className = "" }: DemandBarsVisualProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setOn(true);
      return;
    }
    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setOn(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px 15% 0px", threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`rh-demand-bars${armedClass(armed)} ${on ? "is-on" : ""} ${className}`}
      role="img"
      aria-label="Illustrative WhatsApp mock: the dealer types hot and gets the units buyers asked about most in the last 3 days, each with its demand, number of questions and when it was confirmed. After he lowers one demand, RightHand says 2 buyers asked for something similar."
    >
      <div className="rh-demand-bars-panel" aria-hidden="true">
        <span className="rh-demand-bars-tag">Illustrative</span>

        <div className="rh-demand-bars-msg rh-demand-bars-msg--out rh-demand-bars-step rh-demand-bars-step--0">
          hot
        </div>

        <div className="rh-demand-bars-card rh-demand-bars-step rh-demand-bars-step--1">
          <div className="rh-demand-bars-head">
            <span className="rh-demand-bars-title">Hot list</span>
            <span className="rh-demand-bars-sub">last 3 days</span>
          </div>

          <ul className="rh-demand-bars-list">
            {ROWS.map((row, index) => (
              <li
                key={row.unit}
                className={`rh-demand-bars-row ${row.match ? "rh-demand-bars-row--match" : ""}`}
                style={{ "--bar-order": index, "--bar-w": `${(row.questions / MAX_QUESTIONS) * 100}%` } as CSSProperties}
              >
                <div className="rh-demand-bars-line">
                  <span className="rh-demand-bars-unit">{row.unit}</span>
                  <span className="rh-demand-bars-demand">demand {row.demand}</span>
                </div>
                <div className="rh-demand-bars-track">
                  <span className="rh-demand-bars-bar" />
                </div>
                <div className="rh-demand-bars-meta">
                  {row.questions} {row.questions === 1 ? "buyer asked" : "buyers asked"} · {row.confirmed}
                </div>
              </li>
            ))}
          </ul>

          <div className="rh-demand-bars-buttons">
            <span>Sab theek</span>
            <span>Badlo</span>
          </div>
        </div>

        <div className="rh-demand-bars-msg rh-demand-bars-msg--out rh-demand-bars-step rh-demand-bars-step--2">
          15 ka 80 lakh
        </div>

        <div className="rh-demand-bars-msg rh-demand-bars-msg--in rh-demand-bars-match rh-demand-bars-step rh-demand-bars-step--3">
          <span className="rh-demand-bars-tapped">Theek hai ✓</span>
          <span>
            2 buyers ne milta julta poocha tha — <b className="rh-demand-bars-code">'buyers 15'</b> likhein
          </span>
        </div>
      </div>
    </div>
  );
};

export default DemandBarsVisual;
