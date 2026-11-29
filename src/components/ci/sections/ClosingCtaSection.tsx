import type { ReactNode } from "react";
import type { ClosingCtaContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";
import { RhPhotoCard } from "../RhPhotoCard";
import { PortraitBarsVisual } from "./PortraitBarsVisual";

export interface ClosingCtaSectionProps {
  content: ClosingCtaContent;
  /** Left column (desktop only in CI). Defaults to the CI portrait frame with a RightHand "your number" card (no CI stock photo). */
  visual?: ReactNode;
}

/** Ported from Calls Insight security/components/CTAFinal (classes unchanged; rounded-lg → rounded-[8px] for the RH Tailwind config). */
export const ClosingCtaSection = ({ content, visual }: ClosingCtaSectionProps) => (
  <section id="cta-final" className="sec-cta-final-section">
    <div className="sec-cta-final-container">
      <div className="w-fit md:w-1/2 md:flex justify-center md:justify-start hidden">
        {visual ?? (
          <PortraitBarsVisual
            alt={content.imageAlt}
            portraitFrame
            className="mr-auto max-w-[362px]"
            foreground={
              <RhPhotoCard
                centered
                title="Your number · WhatsApp Business"
                rows={[
                  { strong: "Same number", text: "your buyers already have it" },
                  { strong: "Business app", text: "stays on your phone" },
                  { strong: "Connected", text: "no QR code, no new number" },
                ]}
              />
            }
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
