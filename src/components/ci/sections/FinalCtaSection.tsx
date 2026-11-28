import type { ReactNode } from "react";
import partnerWomanForeground from "@/assets/ci/images/partner-woman-foreground.png";
import type { FinalCtaContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";
import { PortraitBarsVisual } from "./PortraitBarsVisual";

export interface FinalCtaSectionProps {
  content: FinalCtaContent;
  /** Left column. Defaults to PortraitBarsVisual (portrait frame) with the CI placeholder cutout. */
  visual?: ReactNode;
}

/** Ported from Calls Insight home/components/Partner (classes unchanged). Closing CTA of the home page. */
export const FinalCtaSection = ({ content, visual }: FinalCtaSectionProps) => (
  <section id="partner" className="partner-section home-portrait-motion" data-reveal>
    <div className="partner-container flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
      <div className="w-full md:w-1/2 md:flex justify-center md:justify-start hidden">
        {visual ?? (
          <PortraitBarsVisual foregroundSrc={partnerWomanForeground} alt={content.imageAlt} portraitFrame className="mx-auto" />
        )}
      </div>
      <div className="home-portrait-motion-copy partner-content-side w-full md:w-1/2 text-center md:text-left">
        <p className="section-subtitle">{content.eyebrow}</p>
        <h2 className="section-title">{content.title}</h2>
        <p className="section-description">{content.description}</p>
        <CiCta context={content.cta.context} label={content.cta.label} className="cta-button-large mt-6 inline-block" marker="final" />
      </div>
    </div>
  </section>
);

export default FinalCtaSection;
