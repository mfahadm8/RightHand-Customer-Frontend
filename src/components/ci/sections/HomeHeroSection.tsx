import type { ReactNode } from "react";
import type { HomeHeroContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";

export interface HomeHeroSectionProps {
  content: HomeHeroContent;
  /** Right column: the journey animation (RightHandHeroAnimation). */
  visual: ReactNode;
}

/**
 * Ported from Calls Insight home/components/Hero (classes unchanged; CSS in src/styles/ci/hero/).
 * The CI secondary "View Interactive Demo" button is removed: one primary CTA per view.
 */
export const HomeHeroSection = ({ content, visual }: HomeHeroSectionProps) => (
  <section id="hero" className="ci-home-hero">
    <div className="ci-home-hero__inner">
      <div className="ci-home-hero__copy">
        <p className="ci-home-hero__eyebrow">{content.eyebrow}</p>
        <h1>{content.title}</h1>
        <div className="ci-home-hero__description">
          {content.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <div className="ci-home-hero__actions">
          <CiCta context={content.cta.context} label={content.cta.label} className="ci-home-hero__primary" marker="hero" />
        </div>
        {content.note && <p className="ci-home-hero__note">{content.note}</p>}
      </div>
      <div className="ci-home-hero__visual">{visual}</div>
    </div>
  </section>
);

export default HomeHeroSection;
