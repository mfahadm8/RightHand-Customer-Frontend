export interface OneTapConfirmVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * OneTapConfirmVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: One-tap stock check sent to the dealer: a WhatsApp ask such as "Still 1.5 cr?" ("Buyer waiting: #12 <unit> still PKR 1.5 crore?") with [Haan] [Rate badla] [Bik gaya], one tapped, the 10-minute Undo, and the buyer then hearing the demand with its confirm time.
 * Where it is used: Home: AfterReplySection practiceVisual (red card). Features: FeatureRowsSection row "confirm".
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling OneTapConfirmVisual.css with classes prefixed "rh-one-tap-confirm-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const OneTapConfirmVisual = ({ className = "" }: OneTapConfirmVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="OneTapConfirmVisual placeholder"
  >
    OneTapConfirmVisual
  </div>
);

export default OneTapConfirmVisual;
