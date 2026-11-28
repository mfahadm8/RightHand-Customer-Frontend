export interface HandoffCardVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * HandoffCardVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: The short card RightHand sends the dealer when a buyer is warm: "Ali (…4521): DHA 6, 1 kanal, ~1.6 cr cash, Sat visit." with [Main sambhalta hoon] / [Bot continue]; the buyer line "{Owner} khud yahan jawab denge."
 * Where it is used: Home: AfterReplySection coachVisual (dark wide card). Features: FeatureRowsSection row "handoff".
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling HandoffCardVisual.css with classes prefixed "rh-handoff-card-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const HandoffCardVisual = ({ className = "" }: HandoffCardVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="HandoffCardVisual placeholder"
  >
    HandoffCardVisual
  </div>
);

export default HandoffCardVisual;
