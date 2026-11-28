import { useEffect, useRef, useState, type ReactNode } from "react";
import heroImg from "@/assets/ci/images/agents-crisis-hero.svg";
import type { DarkHeroContent } from "@/content/site/v2/types";
import { CiCta } from "../CiCta";

export interface DarkHeroSectionProps {
  content: DarkHeroContent;
  /** Right column. Defaults to CI's portal SVG, started by the #revenue-leak-hero fragment once in view. */
  visual?: ReactNode;
  /** Extra content under the description (e.g. 404 links). */
  children?: ReactNode;
  headingLevel?: "h1" | "h2";
}

/** Ported from Calls Insight security/components/Hero (dark hero, classes unchanged). */
export const DarkHeroSection = ({ content, visual, children, headingLevel = "h1" }: DarkHeroSectionProps) => {
  const visualRef = useRef<HTMLDivElement>(null);
  const [playVisual, setPlayVisual] = useState(false);
  const Heading = headingLevel;

  useEffect(() => {
    const node = visualRef.current;
    if (!node || visual || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayVisual(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visual]);

  return (
    <section id="hero" className="sec-hero-section">
      <div className="sec-hero-container">
        <div className="sec-hero-content">
          <p className="sec-hero-subtitle">{content.eyebrow}</p>
          <Heading className="sec-hero-title">{content.title}</Heading>
          <p className="sec-hero-description">{content.description}</p>
          {children}
          {content.cta && (
            <CiCta context={content.cta.context} label={content.cta.label} className="sec-button sec-hero-button" marker="hero" />
          )}
        </div>
        <div ref={visualRef}>
          {visual ?? (
            <img src={playVisual ? `${heroImg}#revenue-leak-hero` : heroImg} alt="" className="sec-shield-img-1" />
          )}
        </div>
      </div>
    </section>
  );
};

export default DarkHeroSection;
