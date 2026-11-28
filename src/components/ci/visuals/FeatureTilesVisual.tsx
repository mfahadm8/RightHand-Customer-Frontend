export interface FeatureTilesVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * FeatureTilesVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: Tiles of the main features (reply on your number, one-tap confirm, confirmed demand quotes, handoff card, hot list, matching), each tagged ready or coming soon as product-facts.md says.
 * Where it is used: Features: FeatureRowsSection row "answer".
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling FeatureTilesVisual.css with classes prefixed "rh-feature-tiles-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const FeatureTilesVisual = ({ className = "" }: FeatureTilesVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="FeatureTilesVisual placeholder"
  >
    FeatureTilesVisual
  </div>
);

export default FeatureTilesVisual;
