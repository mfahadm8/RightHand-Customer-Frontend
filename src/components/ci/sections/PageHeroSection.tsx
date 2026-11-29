import type { CSSProperties, ReactNode } from "react";
import type { PageHeroContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";

export interface PageHeroSectionProps {
  content: PageHeroContent;
  /** Right column visual (an inner-page hero animation or a visual component). */
  visual: ReactNode;
  /** Right panel tint, CI default #F6F6F6. */
  imgBgColor?: string;
}

/** Ported from Calls Insight shared/Hero (light two-column). Secondary/video link removed: one CTA per view. */
export const PageHeroSection = ({ content, visual, imgBgColor }: PageHeroSectionProps) => (
  <section id="hero" className="hero-section bg-white container">
    <div className="hero-container grid grid-cols-1 md:grid-cols-2 bg-white">
      <div className="hero-content bg-white py-20">
        <p className="text-[#4F7D22]">{content.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-[700] leading-tight text-gray-900">{content.title}</h1>
        <div className="hero-description space-y-3">
          <p className="text-lg text-gray-700 md:font-semibold">{content.description}</p>
          {content.details && <p className="text-gray-600">{content.details}</p>}
        </div>
        <div className="hero-buttons flex items-center gap-6 pt-4">
          <CiCta context={content.cta.context} label={content.cta.label} className="cta-button-large" marker="hero" />
        </div>
      </div>
      <div
        className="hero-image-area py-20 mx-auto ml-0 md:ml-12 flex justify-center items-center"
        style={{ backgroundColor: imgBgColor || "#F6F6F6", "--rh-hero-panel": imgBgColor || "#F6F6F6" } as CSSProperties}
      >
        {visual}
      </div>
    </div>
  </section>
);

export default PageHeroSection;
