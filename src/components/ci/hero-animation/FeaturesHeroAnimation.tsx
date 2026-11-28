export interface FeaturesHeroAnimationProps {
  /**
   * Freeze the loop at this second (CI ?ciHeroTime equivalent): sets the delay to -(seek % duration)s and pauses.
   * Used for static frames (StepsSection detail panels). Omit to play.
   */
  seek?: number;
  className?: string;
}

/**
 * FeaturesHeroAnimation (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: Features hero: the feature set animating in (answer, confirm, quote, hand over, hot list, match).
 * Where it is used: Features: PageHeroSection visual.
 *
 * Rules: pure CSS keyframes (no framer-motion), classes and keyframes prefixed "rhfh-"; root element carries
 * "ci-motion-own" and handles prefers-reduced-motion itself (show the final resolved scene); one aria-label tells
 * the whole story; container-query sizing so it scales with the slot; SSR safe.
 */
export const FeaturesHeroAnimation = ({ seek, className = "" }: FeaturesHeroAnimationProps) => (
  <figure
    className={`rhfh-shell ci-motion-own ${className}`}
    data-seek={seek}
    aria-label="FeaturesHeroAnimation placeholder"
  >
    <div className="flex aspect-[422/634] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969]">
      FeaturesHeroAnimation
    </div>
  </figure>
);

export default FeaturesHeroAnimation;
