import { Link } from "react-router-dom";
import type { LegalDocument } from "@/content/legal/types";
import { legalBackLink } from "@/content/site/common.en";
import RichText from "@/components/site/RichText";
import SiteLayout from "@/components/site/SiteLayout";

interface LegalDocumentPageProps {
  document: LegalDocument;
  /** Key into the SEO table, e.g. "privacy". */
  seoKey: string;
}

const linkClass = "inline-flex min-h-[44px] items-center font-medium text-secondary-700 underline underline-offset-4";

/** Legal page (template B): site nav and footer, a dark title band and the Calls Insight card pattern. No CTA band. */
const LegalDocumentPage = ({ document, seoKey }: LegalDocumentPageProps) => (
  <SiteLayout seoKey={seoKey}>
    <section aria-labelledby="page-title" className="bg-neutral-900 text-white">
      <div className="site-container pb-12 pt-6 md:pb-16">
        <Link to="/" className="inline-flex min-h-[44px] items-center text-[14px] text-secondary-100 hover:underline">
          {legalBackLink}
        </Link>
        <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.08em] text-secondary-100">{document.eyebrow}</p>
        <h1 id="page-title" className="site-h1 mt-3">
          {document.title}
        </h1>
        <p className="site-lead mt-4 max-w-[760px] text-white/75">{document.description}</p>
        <p className="mt-4 text-[13px] text-white/70">{document.lastUpdated}</p>
      </div>
    </section>
    <div className="bg-neutral-50 py-8 md:py-12">
      <div className="site-container">
        <div className="mx-auto max-w-[880px] space-y-5">
          {document.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-title`}
              className="scroll-mt-20 rounded-xl bg-white p-5 shadow-sm md:p-6"
            >
              <h2 id={`${section.id}-title`} className="h4 mb-2">
                {section.title}
              </h2>
              <div className="space-y-3 text-[15px] leading-[1.6] text-neutral-700">
                {section.paragraphs?.map((text) => (
                  <p key={text}>
                    <RichText text={text} />
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2 ps-5">
                    {section.bullets.map((text) => (
                      <li key={text}>
                        <RichText text={text} />
                      </li>
                    ))}
                  </ul>
                )}
                {section.after?.map((text) => <p key={text}>{text}</p>)}
                {section.link && (
                  <Link to={section.link.to} className={linkClass}>
                    {section.link.label}
                  </Link>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  </SiteLayout>
);

export default LegalDocumentPage;
