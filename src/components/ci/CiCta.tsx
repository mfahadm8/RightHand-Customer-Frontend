import { CTA_SR_SUFFIX, ctaHref, ctaLabel, type CtaContext } from "@/config/site";

export interface CiCtaProps {
  context: CtaContext;
  label: string;
  /** The CI button class for this slot, e.g. "ci-home-hero__primary", "cta-button-large", "cta-button", "sec-button sec-hero-button". */
  className: string;
  /** Marks the CTA so the header hides its own button while this one is in view. */
  marker?: string;
}

/**
 * The one primary CTA ("Start on WhatsApp"). Renders an external link to ctaHref(context), which falls back to
 * email (labelled "Email us") when VITE_SALES_WHATSAPP is not set. Styling comes entirely from the CI class passed in.
 */
export const CiCta = ({ context, label, className, marker = "section" }: CiCtaProps) => (
  <a href={ctaHref(context)} target="_blank" rel="noopener" className={className} data-cta={marker}>
    {ctaLabel(label)}
    <span className="ci-sr-only">{CTA_SR_SUFFIX}</span>
  </a>
);

export default CiCta;
