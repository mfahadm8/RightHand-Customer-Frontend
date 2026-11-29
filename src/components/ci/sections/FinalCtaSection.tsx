import type { ReactNode } from "react";
import type { FinalCtaContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";
import { RhPhotoCard } from "../RhPhotoCard";
import { PortraitBarsVisual } from "./PortraitBarsVisual";

export interface FinalCtaSectionProps {
  content: FinalCtaContent;
  /** Left column. Defaults to the CI portrait frame with a RightHand card (no CI stock photo). */
  visual?: ReactNode;
}

/** Ported from Calls Insight home/components/Partner (classes unchanged). Closing CTA of the home page. */
export const FinalCtaSection = ({ content, visual }: FinalCtaSectionProps) => (
  <section id="partner" className="partner-section home-portrait-motion" data-reveal>
    <div className="partner-container flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
      <div className="w-full md:w-1/2 md:flex justify-center md:justify-start hidden">
        {visual ?? (
          <PortraitBarsVisual
            alt="Illustrative: RightHand on your number answers a new buyer at 11:40 pm, quotes only your confirmed demand and sends you the warm buyer"
            portraitFrame
            className="mx-auto"
            foreground={
              <RhPhotoCard
                centered
                title="Your number · 11:40 pm"
                rows={[
                  { strong: "New buyer", text: "answered on your number" },
                  { strong: "Demand", text: "only what you confirmed" },
                  { strong: "Warm buyer", text: "sent to you with a card" },
                ]}
              />
            }
          />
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
