import "./RightHandHeroAnimation.css";

export interface RightHandHeroAnimationProps {
  /**
   * Freeze the loop at this second (CI ?ciHeroTime equivalent): sets the delay to -(seek % duration)s and pauses.
   * Used for static frames (StepsSection detail panels). Omit to play.
   */
  seek?: number;
  className?: string;
}

/**
 * RightHandHeroAnimation (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: Home hero: the complete journey in one 64s CSS loop (port of CI CallsInsightHeroAnimation, cih3- renamed rhj-): buyer message at night, one-tap ask to the dealer, quote of confirmed demand, warm buyers, handoff card, hot list (dealer types hot), new stock matched to past buyers (dealer sends the ready message himself).
 * Where it is used: HomeHeroSection visual; also StepsSection stepVisuals on Home (paused frames via seek).
 *
 * Rules: pure CSS keyframes (no framer-motion), classes and keyframes prefixed "rhj-"; root element carries
 * "ci-motion-own" and handles prefers-reduced-motion itself (show the final resolved scene); one aria-label tells
 * the whole story; container-query sizing so it scales with the slot; SSR safe.
 */
export const RightHandHeroAnimation = ({ seek, className = "" }: RightHandHeroAnimationProps) => (
  <figure
    className={`rhj-shell ci-motion-own ${className}`}
    data-seek={seek}
    aria-label="RightHandHeroAnimation placeholder"
  >
    <div className="flex aspect-[422/634] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969]">
      RightHandHeroAnimation
    </div>
  </figure>
);

export default RightHandHeroAnimation;
