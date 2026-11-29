import { useEffect, useRef, useState } from "react";
import "./HandoffCardVisual.css";
import "./HandoffCardVisual.motion.css";

export interface HandoffCardVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width and keeps its own aspect (6/5). */
  className?: string;
}

/** The handoff card, split into the lines it builds up in. Joined with spaces it reads exactly as product-facts 2.10. */
const CARD_ROWS = [
  { key: "Buyer", text: "Ali (…4521):" },
  { key: "Wants", text: "DHA 6, 1 kanal," },
  { key: "Budget", text: "~1.6 cr cash," },
  { key: "Visit", text: "Sat visit." },
] as const;

const ARIA_LABEL =
  "Illustrative handoff. A buyer asks for a final price, RightHand tells him the owner will reply personally, " +
  "and the dealer's WhatsApp gets a short card: Ali (…4521): DHA 6, 1 kanal, ~1.6 cr cash, Sat visit. " +
  "Buttons: Main sambhalta hoon, Bot continue.";

/**
 * HandoffCardVisual: the warm-buyer handoff (product-facts 2.10), in the Calls Insight post-call card language.
 *
 * What it shows: the buyer chat hits a handoff trigger ("final"), the buyer gets "Imran sahab khud yahan jawab denge.",
 * then a white card lands on the dealer's WhatsApp and builds up line by line: "Ali (…4521): DHA 6, 1 kanal,
 * ~1.6 cr cash, Sat visit." with [Main sambhalta hoon] (tapped) / [Bot continue].
 * Where it is used: Home AfterReplySection coachVisual (dark wide card; hidden below 768px there, like the CI ladder
 * it replaces). Features FeatureRowsSection row "handoff" (light row; the visual brings its own dark panel).
 *
 * Motion: one pass, CSS keyframes, starts when an ancestor [data-reveal] gets .is-visible or on its own
 * IntersectionObserver. Reduced motion: shown at once in the final frame. SSR safe (observer runs in an effect).
 */
export const HandoffCardVisual = ({ className = "" }: HandoffCardVisualProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setOn(true);
      return;
    }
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
      className={`rh-handoff-card ${on ? "rh-handoff-card--on" : ""} ${className}`}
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
          <p className="rh-handoff-card__bubble rh-handoff-card__bubble--bot">Imran sahab khud yahan jawab denge.</p>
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
