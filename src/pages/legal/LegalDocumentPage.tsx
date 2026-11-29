import { Link } from "react-router-dom";
import type { LegalDocument } from "@/content/legal/types";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { RichText } from "@/components/ci/RichText";
import { legalBackLink } from "@/content/site/v2/common";
import "./LegalDocumentPage.css";

interface LegalDocumentPageProps {
  document: LegalDocument;
  /** Key into the SEO table, e.g. "privacy". */
  seoKey: string;
}

/**
 * Legal page in the Calls Insight inner-page look: the light shared/Hero band (green eyebrow, large title,
 * semibold lead) followed by About-style prose (white, #CFE4BA left rule, #232323 headings, #6A6969 body),
 * with a sticky section index on wide screens. Layout only: every word comes from src/content/legal.
 * No CTA in the body; the footer carries the only one.
 */
const LegalDocumentPage = ({ document, seoKey }: LegalDocumentPageProps) => (
  <CiSiteLayout seoKey={seoKey} headerTone="light">
    <section id="hero" aria-labelledby="page-title" className="rh-legal-hero container">
      <div className="rh-legal-hero-inner">
        <Link to="/" className="rh-legal-back">
          {legalBackLink}
        </Link>
        <p className="rh-legal-eyebrow">{document.eyebrow}</p>
        <h1 id="page-title" className="rh-legal-title">
          {document.title}
        </h1>
        <p className="rh-legal-lead">{document.description}</p>
        <p className="rh-legal-updated">{document.lastUpdated}</p>
      </div>
    </section>

    <div className="rh-legal-body container">
      <div className="rh-legal-grid">
        <nav aria-labelledby="rh-legal-index-title" className="rh-legal-index">
          <p id="rh-legal-index-title" className="rh-legal-index-title">
            {document.title}
          </p>
          <ol className="rh-legal-index-list">
            {document.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="rh-legal-index-link">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="rh-legal-prose">
          {document.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="rh-legal-section"
            >
              <h2 id={`${section.id}-title`} className="rh-legal-h2">
                {section.title}
              </h2>
              <div className="rh-legal-text">
                {section.paragraphs?.map((text) => (
                  <p key={text}>
                    <RichText text={text} />
                  </p>
                ))}
                {section.bullets && (
                  <ul className="rh-legal-list">
                    {section.bullets.map((text) => (
                      <li key={text}>
                        <RichText text={text} />
                      </li>
                    ))}
                  </ul>
                )}
                {section.after?.map((text) => <p key={text}>{text}</p>)}
                {section.link && (
                  <Link to={section.link.to} className="rh-legal-link">
                    {section.link.label}
                  </Link>
                )}
              </div>
            </section>
          ))}
        </article>
      </div>
    </div>
  </CiSiteLayout>
);

export default LegalDocumentPage;
