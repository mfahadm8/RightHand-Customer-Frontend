import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { nav } from "@/content/site/v2/common";
import { SEO, jsonLdScript, organizationJsonLd, productJsonLd } from "@/content/site/v2/seo";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { useScrollReveal } from "./useScrollReveal";

export interface CiSiteLayoutProps {
  /** Key into SEO (e.g. "", "features"); sets title and description on client navigation. */
  seoKey: string;
  /** Header variant: "dark" on pages that open with a dark hero. */
  headerTone?: "light" | "dark";
  /** Footer "Get started" button. Pass false when the page ends on its own CTA section. */
  footerCta?: boolean;
  children: ReactNode;
}

/**
 * Page shell for the v2 site: .ci-site root (scopes the CI resets), skip link, CI header, main, CI footer,
 * Organization and Product JSON-LD, and the CI scroll-reveal engine (re-run per route through the data-route selector).
 */
export const CiSiteLayout = ({ seoKey, headerTone = "light", footerCta = true, children }: CiSiteLayoutProps) => {
  const { pathname } = useLocation();
  useScrollReveal(`.ci-site[data-route="${pathname}"]`);

  useEffect(() => {
    const seo = SEO[seoKey];
    if (!seo) return;
    document.title = seo.title;
    const set = (selector: string, value: string) => document.querySelector(selector)?.setAttribute("content", value);
    set('meta[name="description"]', seo.description);
    set('meta[property="og:title"]', seo.ogTitle);
    set('meta[property="og:description"]', seo.ogDescription);
    set('meta[name="twitter:title"]', seo.ogTitle);
    set('meta[name="twitter:description"]', seo.ogDescription);
  }, [seoKey]);

  return (
    <div className="ci-site font-[Poppins]" data-route={pathname}>
      <a href="#main" className="ci-skip-link">
        {nav.skipLink}
      </a>
      <Header tone={headerTone} />
      <main id="main">{children}</main>
      <Footer showCta={footerCta} />
      {/* Organization everywhere, Product on indexed routes. FAQPage comes from FaqSection itself. */}
      {[organizationJsonLd, ...(SEO[seoKey]?.noindex ? [] : [productJsonLd])].map((data) => (
        <script
          key={String(data["@type"])}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }}
        />
      ))}
    </div>
  );
};

export default CiSiteLayout;
