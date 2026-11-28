import type { ReactNode } from "react";
import placeholder from "@/assets/ci/images/image-5.png";
import type { CardCtaContent } from "@/content/site/v2/types";
import { CiCta } from "./CiCta";

export interface CardCTAProps {
  content: CardCtaContent;
  /** Right column. Defaults to the CI placeholder photo (decision pending: CI people are not dealers). */
  visual?: ReactNode;
  id?: string;
}

/** Ported from Calls Insight shared/CardCTA (classes unchanged). The button is the one CTA of this view. */
export const CardCTA = ({ content, visual, id = "cta-secure" }: CardCTAProps) => (
  <section id={id} className="sec-cta-secure-section">
    <div className="sec-cta-secure-container">
      <div className="sec-cta-secure-content">
        <p className="sec-cta-secure-subtitle">{content.eyebrow}</p>
        <h2 className="sec-cta-secure-title">{content.title}</h2>
        <p className="sec-cta-secure-description">{content.description}</p>
        <CiCta context={content.cta.context} label={content.cta.label} className="cta-button-large mt-6 inline-block !w-fit" />
      </div>
      <div className="sec-cta-secure-image-wrapper  mx-auto md:ml-auto">
        <div className="sec-locker-shield-container">
          {visual ?? <img src={placeholder} alt={content.imageAlt} className="sec-cta-secure-image" loading="lazy" />}
        </div>
      </div>
    </div>
  </section>
);

export default CardCTA;
