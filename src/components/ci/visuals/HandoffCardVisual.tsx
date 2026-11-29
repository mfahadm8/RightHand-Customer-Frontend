import { useEffect, useRef, useState } from "react";
import "./HandoffCardVisual.css";
import "./HandoffCardVisual.motion.css";
import { armedClass } from "./useArmed";

export interface HandoffCardVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width and keeps its own aspect (6/5). */
  className?: string;
}

/** The handoff card, split into the lines it builds up in. Joined with spaces it reads exactly as product-facts 2.10. */
const CARD_ROWS = [
  { key: "Buyer", text: "Ali (…4521):" },
  { key: "Wants", text: "DHA 6, 10 marla," },
  { key: "Budget", text: "~1.5 crore cash," },
  { key: "Visit", text: "Sat visit." },
] as const;

const ARIA_LABEL =
  "Illustrative handoff. A buyer asks for a final price, RightHand tells him Imran will reply here personally, " +
  "and the dealer's WhatsApp gets a short card: Ali (…4521): DHA 6, 10 marla, ~1.5 crore cash, Sat visit. " +
  "Buttons: Main sambhalta hoon, Bot continue.";

/**
 * HandoffCardVisual: the warm-buyer handoff (product-facts 2.10), in the Calls Insight post-call card language.
 *
 * What it shows: the buyer chat hits a handoff trigger ("final"), the buyer gets the exact handoff line "Imran will
 * reply here personally. Imran khud yahan jawab denge.", then a white card lands on the dealer's WhatsApp and builds
 * up line by line: "Ali (…4521): DHA 6, 10 marla, ~1.5 crore cash, Sat visit." (same buyer as the home hero) with [Main sambhalta hoon] (tapped) / [Bot continue].
 * Where it is used: Home AfterReplySection coachVisual (dark wide card; full width below 768px). Features FeatureRowsSection row "handoff" (light row; the visual brings its own dark panel).
 *
 * Motion: one pass, CSS keyframes, starts when an ancestor [data-reveal] gets .is-visible or on its own
 * IntersectionObserver. Start states only under .rh-armed, so SSR, no-JS and reduced motion show the final frame.
 */
export const HandoffCardVisual = ({ className = "" }: HandoffCardVisualProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setOn(true);
      return;
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`rh-handoff-card${armedClass(armed)} ${on ? "rh-handoff-card--on" : ""} ${className}`}
      role="img"
      aria-label={ARIA_LABEL}
    >
      <div className="rh-handoff-card__stage" aria-hidden="true">
        <span className="rh-handoff-card__tag">Illustrative</span>

        <div className="rh-handoff-card__chat">
          <p className="rh-handoff-card__bubble rh-handoff-card__bubble--buyer">
            Final kitna karenge?
            <i className="rh-handoff-card__trigger">final</i>
          </p>
          <p className="rh-handoff-card__bubble rh-handoff-card__bubble--bot">
            Imran will reply here personally. Imran khud yahan jawab denge.
          </p>
        </div>

        <span className="rh-handoff-card__link">
          <i />
        </span>

        <div className="rh-handoff-card__card">
          <div className="rh-handoff-card__head">
            <span className="rh-handoff-card__avatar">RH</span>
            <strong>RightHand</strong>
            <small>now</small>
          </div>
          <ul className="rh-handoff-card__rows">
            {CARD_ROWS.map((row) => (
              <li key={row.key} className="rh-handoff-card__row">
                <small>{row.key}</small>
                <span>{row.text}</span>
              </li>
            ))}
          </ul>
          <div className="rh-handoff-card__actions">
            <span className="rh-handoff-card__btn rh-handoff-card__btn--take">
              Main sambhalta hoon
              <i className="rh-handoff-card__tap" />
            </span>
            <span className="rh-handoff-card__btn">Bot continue</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HandoffCardVisual;
