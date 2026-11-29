import { useId } from "react";
import { useScrollReveal } from "../useScrollReveal";
import { armedClass, useArmed } from "./useArmed";
import "./AmountCheckVisual.css";

export interface AmountCheckVisualProps {
  /** Extra classes from the slot (sizing only). */
  className?: string;
}

/**
 * AmountCheckVisual: the amount rule (product-facts 2.2, "Can't invent an amount"), as a white receipt card on the
 * home proof band. Replaces the CI "coaching backed by receipts" art, which carried CI text and a percentage.
 *
 * What it shows: the confirmed demand for #12, a draft reply whose figure does not match it (struck through, "not
 * sent"), the exact holding line the buyer gets instead, and the alert to the dealer. Carries an "Illustrative" tag.
 *
 * Motion: one calm pass in the CI receipt language, started when its own [data-reveal] stage gets .is-visible.
 * Reduced motion shows the final frame (all animation sits in a no-preference block). SSR safe.
 */
export const AmountCheckVisual = ({ className = "" }: AmountCheckVisualProps) => {
  const id = useId();
  const armed = useArmed();
  useScrollReveal(`[data-rh-amount-check="${id}"]`);

  return (
    <figure
      className={`rh-amount-check${armedClass(armed)} ${className}`}
      data-rh-amount-check={id}
      aria-label="Illustrative. The confirmed demand for unit 12 is PKR 1.5 crore. A draft reply saying 1.4 crore does not match, so it is not sent. The buyer gets: Ji, main owner se confirm karke yahin batata hoon. The dealer is told."
    >
      <div className="rh-amount-check-stage" data-reveal aria-hidden="true">
        <div className="rh-amount-check-card">
          <div className="rh-amount-check-head">
            <span className="rh-amount-check-pill">Before a reply goes out</span>
            <span className="rh-amount-check-tag">Illustrative</span>
          </div>

          <div className="rh-amount-check-row rh-amount-check-i1">
            <span className="rh-amount-check-label">Your demand · #12 DHA 6, 10 marla</span>
            <span className="rh-amount-check-value">PKR 1.5 crore</span>
          </div>

          <div className="rh-amount-check-draft rh-amount-check-i2">
            <p>
              Demand <s>PKR 1.4 crore</s> hai.
            </p>
            <span className="rh-amount-check-stop">Doesn't match · not sent</span>
          </div>

          <div className="rh-amount-check-sent rh-amount-check-i3">
            <p>Ji, main owner se confirm karke yahin batata hoon.</p>
            <span className="rh-amount-check-ok">
              <svg viewBox="0 0 16 16" width="10" height="10">
                <path d="M3.5 8.4 6.6 11.3 12.5 4.9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Sent to the buyer
            </span>
          </div>

          <p className="rh-amount-check-foot rh-amount-check-i4">You get an alert to confirm #12.</p>
        </div>
      </div>
    </figure>
  );
};

export default AmountCheckVisual;
