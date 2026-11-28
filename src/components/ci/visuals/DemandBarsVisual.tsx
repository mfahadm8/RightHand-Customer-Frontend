export interface DemandBarsVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * DemandBarsVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: The hot list the dealer gets when he types `hot`: up to 8 units buyers asked about most in the last 3 days, each with its demand, how many questions and when last confirmed, as labelled bars. Mock UI, "Illustrative" tag, no percentages. Not a morning push (that is coming soon).
 * Where it is used: Home: AfterReplySection benchmarkVisual (dark card). Features: FeatureRowsSection row "hotlist".
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling DemandBarsVisual.css with classes prefixed "rh-demand-bars-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const DemandBarsVisual = ({ className = "" }: DemandBarsVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="DemandBarsVisual placeholder"
  >
    DemandBarsVisual
  </div>
);

export default DemandBarsVisual;
