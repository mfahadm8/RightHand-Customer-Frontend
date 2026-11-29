import { useId, useState } from "react";
import { Link } from "react-router-dom";
import plusIcon from "@/assets/ci/images/I1_857_146_1576_146_1564.svg";
import minusIcon from "@/assets/ci/images/I1_858_146_1580_146_1567.svg";
import type { FaqSectionContent } from "@/content/site/v2/types";
import { FaqJsonLd } from "../JsonLd";

export interface FaqSectionProps {
  content: FaqSectionContent;
  /** Index open on load (CI opens the second item). null = all closed. */
  defaultOpen?: number | null;
}

/**
 * Ported from Calls Insight home/components/FAQ (classes unchanged). Behaviour fixes only: the question row is a
 * real button with aria-expanded, text is rendered (no innerHTML), and answers stay in the DOM (hidden) so the
 * prerendered HTML and the FAQ JSON-LD carry every answer.
 */
export const FaqSection = ({ content, defaultOpen = 1 }: FaqSectionProps) => {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <section id="faq" className="faq-section">
      <div className="faq-header">
        <p className="section-subtitle-green">{content.eyebrow}</p>
        <h2 className="section-title-dark">{content.title}</h2>
        <p className="section-description-dark">{content.description}</p>
      </div>
      <div className="faq-list">
        {content.items.map((item, index) => {
          const open = activeQuestion === index;
          const answerId = `${baseId}-answer-${index}`;
          return (
            <div key={item.q} className={`faq-item ${open ? "open" : ""}`}>
              <button
                type="button"
                className="faq-question w-full bg-transparent text-left"
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => setActiveQuestion(open ? null : index)}
              >
                <span>{item.q}</span>
                <span className={`faq-toggle ${open ? "active" : ""}`} aria-hidden="true">
                  <img src={open ? minusIcon : plusIcon} alt="" />
                </span>
              </button>
              <div id={answerId} className="faq-answer" hidden={!open}>
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
      {content.note && (
        <p className="section-description-dark mx-auto mt-8 max-w-[860px] text-center">
          {content.note.text}{" "}
          {content.note.links.map((link, i) => (
            <span key={link.to}>
              {i > 0 && " · "}
              <Link to={link.to} className="rh-inline-link underline underline-offset-4">
                {link.label}
              </Link>
            </span>
          ))}
        </p>
      )}
      <FaqJsonLd items={content.items} />
    </section>
  );
};

export default FaqSection;
