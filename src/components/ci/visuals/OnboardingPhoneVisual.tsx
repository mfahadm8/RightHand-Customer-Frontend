export interface OnboardingPhoneVisualProps {
  /** Extra classes from the slot (sizing only). The visual must fill its slot width and keep its own aspect. */
  className?: string;
}

/**
 * OnboardingPhoneVisual (STUB, owned by its builder; see docs/website/build-contract.md).
 *
 * What it shows: Connecting on the dealer's own phone: a "Connect WhatsApp" message in his WhatsApp Business app, Facebook login, confirm; no QR code; past chats imported; same number and app.
 * Where it is used: Onboarding: PageHeroSection visual (right column).
 *
 * Rules: CI visual language only (copy CI markup/CSS patterns, no new component designs); CSS in an optional
 * sibling OnboardingPhoneVisual.css with classes prefixed "rh-onboarding-phone-";
 * motion starts when an ancestor [data-reveal] has .is-visible, or on its own IntersectionObserver;
 * reduced motion shows the final frame; Roman Urdu only inside chat bubbles; mock text is listing details,
 * never performance figures; SSR safe (no window/document during render).
 */
export const OnboardingPhoneVisual = ({ className = "" }: OnboardingPhoneVisualProps) => (
  <div
    className={`flex aspect-[4/3] w-full items-center justify-center rounded-3xl border border-dashed border-[#82C441] bg-[#f6f6f6] p-6 text-center text-sm text-[#6A6969] ${className}`}
    role="img"
    aria-label="OnboardingPhoneVisual placeholder"
  >
    OnboardingPhoneVisual
  </div>
);

export default OnboardingPhoneVisual;
