import { useId } from "react";
import { useVisualReveal } from "./useVisualReveal";
import { armedClass, useArmed } from "./useArmed";
import "./OneTapConfirmVisual.css";

export interface OneTapConfirmVisualProps {
  /** Extra classes from the slot (sizing only). The visual fills its slot width and keeps its own aspect. */
  className?: string;
}

/**
 * OneTapConfirmVisual: the one-tap stock check on the dealer's phone.
 *
 * What it shows (product-facts.md 2.3, 2.4, 2.2): RightHand's own number asks the dealer
 * "Buyer waiting: #12 <unit> still PKR 1.5 crore?" with [Haan] [Rate badla] [Bik gaya]; a finger taps [Haan],
 * the tap lands as the dealer's reply, RightHand saves it with a 10-minute Undo, and the waiting buyer then
 * hears the demand with its confirm time ("token se pehle tak"). Tagged "Illustrative".
 * Where it is used: Home AfterReplySection `practiceVisual` (red card); Features FeatureRowsSection row "confirm".
 *
 * Layout (QA round 2): the "Illustrative" tag sits in flow above the phone (never clipped by the slot); the
 * chip row wraps instead of clipping at 375px; the finger rests at Haan's lower-right and the ripple is a ring,
 * so the label stays readable. Times are early evening (6:08 / 6:10 pm): the dealer is awake when he taps.
 *
 * Motion: a one-shot sequence in the CI reveal style (HomeMotion curves), every beat started within ~1.3s. It starts when its own [data-reveal]
 * stage gets .is-visible from useScrollReveal (scoped to this instance), or when an ancestor [data-reveal]
 * is visible. Reduced motion shows the final frame. SSR safe: nothing reads window/document during render.
 */
export const OneTapConfirmVisual = ({ className = "" }: OneTapConfirmVisualProps) => {
  const id = useId();
  const armed = useArmed();
  useVisualReveal(`[data-rh-one-tap-confirm="${id}"]`);

  return (
    <figure
      className={`rh-one-tap-confirm${armedClass(armed)} ${className}`}
      data-rh-one-tap-confirm={id}
      aria-label="Illustrative: RightHand asks the dealer on WhatsApp whether unit #12 is still PKR 1.5 crore. He taps Haan, and the waiting buyer is told the demand with the time it was confirmed."
    >
      <div className="rh-one-tap-confirm-stage" data-reveal aria-hidden="true">
        <span className="rh-one-tap-confirm-tag">Illustrative</span>

        <div className="rh-one-tap-confirm-phone">
          <div className="rh-one-tap-confirm-head">
            <span className="rh-one-tap-confirm-avatar">RH</span>
            <span className="rh-one-tap-confirm-head-text">
              <strong>RightHand</strong>
              <small>to the dealer</small>
            </span>
          </div>

          <div className="rh-one-tap-confirm-chat">
            <div className="rh-one-tap-confirm-ask">
              <p className="rh-one-tap-confirm-bubble rh-one-tap-confirm-bubble--in">
                Buyer waiting: #12 DHA 6, 10 marla still PKR 1.5 crore?
                <time>6:08 pm</time>
              </p>
              <div className="rh-one-tap-confirm-buttons">
                <span className="rh-one-tap-confirm-btn rh-one-tap-confirm-btn--tap">
                  Haan
                  <i className="rh-one-tap-confirm-ripple" />
                  <span className="rh-one-tap-confirm-finger" />
                </span>
                <span className="rh-one-tap-confirm-btn">Rate badla</span>
                <span className="rh-one-tap-confirm-btn">Bik gaya</span>
              </div>
            </div>

            <p className="rh-one-tap-confirm-bubble rh-one-tap-confirm-bubble--out">
              Haan
              <time>6:10 pm <b>✓✓</b></time>
            </p>

            <div className="rh-one-tap-confirm-saved">
              <p className="rh-one-tap-confirm-bubble rh-one-tap-confirm-bubble--in">
                #12 confirmed at PKR 1.5 crore.
                <time>6:10 pm</time>
              </p>
              <span className="rh-one-tap-confirm-undo">
                Undo <em>10 min</em>
              </span>
            </div>
          </div>
        </div>

        <div className="rh-one-tap-confirm-buyer">
          <span className="rh-one-tap-confirm-buyer-label">Buyer's chat</span>
          <p>Demand PKR 1.5 crore hai, confirmed aaj 6:10 pm. Token se pehle tak.</p>
        </div>
      </div>
    </figure>
  );
};

export default OneTapConfirmVisual;
