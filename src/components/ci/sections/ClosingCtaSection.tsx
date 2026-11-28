import type { ReactNode } from "react";
import womanImg from "@/assets/ci/security/image-10.png";
import type { ClosingCtaContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";

export interface ClosingCtaSectionProps {
  content: ClosingCtaContent;
  /** Left column (desktop only in CI). Defaults to the CI placeholder photo. */
  visual?: ReactNode;
}

/** Ported from Calls Insight security/components/CTAFinal (classes unchanged; rounded-lg → rounded-[8px] for the RH Tailwind config). */
export const ClosingCtaSection = ({ content, visual }: ClosingCtaSectionProps) => (
  <section id="cta-final" className="sec-cta-final-section">
    <div className="sec-cta-final-container">
      <div className="w-fit md:w-1/2 md:flex justify-center md:justify-start hidden">
        {visual ?? (
          <img
            src={womanImg}
            alt={content.imageAlt}
            className="h-[auto] object-contain rounded-[8px] mr-auto max-w-[362px]"
            loading="lazy"
          />
        )}
      </div>
      <div className="sec-cta-final-content">
        <h2 className="sec-cta-final-title">{content.title}</h2>
        <p className="sec-cta-final-description">{content.description}</p>
        <CiCta context={content.cta.context} label={content.cta.label} className="sec-button sec-cta-final-button" marker="final" />
      </div>
    </div>
  </section>
);

export default ClosingCtaSection;
