export interface NightLeakVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * NightLeakVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: A buyer message arriving late at night on the dealer's number and RightHand replying on that number while the dealer sleeps.
 * Where it is used: Home: WhatItDoesSection outcomeVisual (left top card media slot).
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling NightLeakVisual.css with classes prefixed "rh-night-leak-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const NightLeakVisual = ({ className = "" }: NightLeakVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="NightLeakVisual placeholder"
  >
    NightLeakVisual
  </div>
);

export default NightLeakVisual;
