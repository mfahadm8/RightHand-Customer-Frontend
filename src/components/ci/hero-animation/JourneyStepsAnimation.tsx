export interface JourneyStepsAnimationProps {
  /**
   * Freeze the loop at this second (CI ?ciHeroTime equivalent): sets the delay to -(seek % duration)s and pauses.
   * Used for static frames (StepsSection detail panels). Omit to play.
   */
  seek?: number;
  className?: string;
}

/**
 * JourneyStepsAnimation (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: How it works hero: the loop as steps (buyer asks, RightHand checks with the dealer, quotes confirmed demand, hands over), on a dark background.
 * Where it is used: How it works: DarkHeroSection visual.
 *
 * Rules: pure CSS keyframes (no framer-motion), classes and keyframes prefixed "rhjs-"; root element carries
 * "ci-motion-own" and handles prefers-reduced-motion itself (show the final resolved scene); one aria-label tells
 * the whole story; container-query sizing so it scales with the slot; SSR safe.
 */
export const JourneyStepsAnimation = ({ seek, className = "" }: JourneyStepsAnimationProps) => (
  <figure
    className={`rhjs-shell ci-motion-own ${className}`}
    data-seek={seek}
    aria-label="JourneyStepsAnimation placeholder"
  >
    <div className="flex aspect-[422/634] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969]">
      JourneyStepsAnimation
    </div>
  </figure>
);

export default JourneyStepsAnimation;
