export interface SafetyRulesVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * SafetyRulesVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: The rules RightHand never breaks: quotes only confirmed demand, never invents a price, says when stock is unconfirmed, hands bargaining/token/calls to the dealer, never answers old clients or saved contacts, replies only to people who messaged first, says it is automated when asked.
 * Where it is used: How it works: SplitNoteSection visual (right column).
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling SafetyRulesVisual.css with classes prefixed "rh-safety-rules-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const SafetyRulesVisual = ({ className = "" }: SafetyRulesVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="SafetyRulesVisual placeholder"
  >
    SafetyRulesVisual
  </div>
);

export default SafetyRulesVisual;
