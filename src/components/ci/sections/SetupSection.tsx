import type { ReactNode } from "react";
import outcomeWomanForeground from "@/assets/ci/images/outcome-woman-foreground.png";
import type { SetupContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";
import { PortraitBarsVisual } from "./PortraitBarsVisual";

export interface SetupSectionProps {
  content: SetupContent;
  /** Left column (desktop only in CI). Defaults to PortraitBarsVisual with the CI placeholder cutout. */
  visual?: ReactNode;
  id?: string;
}

/** Ported from Calls Insight home/components/CtaTrial (classes unchanged). */
export const SetupSection = ({ content, visual, id = "cta-trial" }: SetupSectionProps) => (
  <section id={id} className="cta-trial-section home-portrait-motion" data-reveal>
    <div className="cta-trial-container flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="w-full md:w-1/2 md:flex justify-center hidden">
        {visual ?? (
          <PortraitBarsVisual
            foregroundSrc={outcomeWomanForeground}
            alt={content.imageAlt}
            className="w-[240px] h-[240px] md:w-[480px] md:h-[480px] mx-auto"
          />
        )}
      </div>
      <div className="home-portrait-motion-copy cta-content-side w-full md:w-1/2 text-center md:text-left">
        <p className="section-subtitle">{content.eyebrow}</p>
        <h2 className="section-title">{content.title}</h2>
        <ul className="space-y-2">
          {content.bullets.map((bullet) => (
            <li key={bullet}>
              <span className="dot"></span>
              {bullet}
            </li>
          ))}
        </ul>
        {content.cta && (
          <CiCta context={content.cta.context} label={content.cta.label} className="cta-button-large mt-6 inline-block" />
        )}
      </div>
    </div>
  </section>
);

export default SetupSection;
