export interface PricingValueVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * PricingValueVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: What the monthly fee covers, drawn as a receipt-style card: PKR 15,000 solo / PKR 25,000 office, first month PKR 5,000, Meta and AWS costs on Varcaz, no credit card.
 * Where it is used: Home: PricingSection bandVisual (red band).
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling PricingValueVisual.css with classes prefixed "rh-pricing-value-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const PricingValueVisual = ({ className = "" }: PricingValueVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="PricingValueVisual placeholder"
  >
    PricingValueVisual
  </div>
);

export default PricingValueVisual;
