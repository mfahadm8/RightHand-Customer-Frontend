import { useId } from "react";
import { useScrollReveal } from "../useScrollReveal";
import { armedClass, useArmed } from "./useArmed";
import "./BuyerMatchVisual.css";

export interface BuyerMatchVisualProps {
  /** Extra classes from the slot (sizing only). */
  className?: string;
}

/** Past buyers in the "buyers 15" reply (product-facts 2.9 format: Name (…last4): 'their line', date). Invented. */
const MATCHES = [
  { who: "Sana (…7310)", line: "'Bahria mein 5 marla chahiye'", date: "26 Nov" },
  { who: "Usman (…2208)", line: "'5 marla, 90 lakh tak budget'", date: "24 Nov" },
] as const;

/**
 * BuyerMatchVisual: buyer matching (product-facts 2.9) for the home bento green "measure" card. Replaces the CI
 * playbook-steps background, which carried CI text.
 *
 * What it shows: RightHand's number tells the dealer "2 buyers ne milta julta poocha tha — 'buyers 15' likhein",
 * he types `buyers 15`, and gets two past buyers, each with a ready message he sends himself. "Illustrative" tag.
 *
 * Motion: one pass, started when its own [data-reveal] stage gets .is-visible. Reduced motion shows the final frame.
 */
export const BuyerMatchVisual = ({ className = "" }: BuyerMatchVisualProps) => {
  const id = useId();
  const armed = useArmed();
  useScrollReveal(`[data-rh-buyer-match="${id}"]`);

  return (
    <figure
      className={`rh-buyer-match${armedClass(armed)} ${className}`}
      data-rh-buyer-match={id}
      aria-label="Illustrative. RightHand tells the dealer two past buyers asked for something similar to unit 15. He types buyers 15 and gets Sana and Usman, each with a ready message he sends himself."
    >
      <div className="rh-buyer-match-stage" data-reveal aria-hidden="true">
        <span className="rh-buyer-match-tag">Illustrative</span>
        <div className="rh-buyer-match-chat">
          <p className="rh-buyer-match-in rh-buyer-match-i1">
            2 buyers ne milta julta poocha tha — <b>'buyers 15'</b> likhein
          </p>
          <p className="rh-buyer-match-out rh-buyer-match-i2">buyers 15</p>
        </div>
        <ul className="rh-buyer-match-list">
          {MATCHES.map((m, index) => (
            <li key={m.who} className={`rh-buyer-match-row rh-buyer-match-i${index + 3}`}>
              <span className="rh-buyer-match-avatar">{m.who.charAt(0)}</span>
              <span className="rh-buyer-match-text">
                <b>{m.who}</b>
                <span>
                  {m.line}, {m.date}
                </span>
              </span>
              <span className="rh-buyer-match-send">Ready message</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
};

export default BuyerMatchVisual;
