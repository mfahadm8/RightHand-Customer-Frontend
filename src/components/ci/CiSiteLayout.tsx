import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { nav } from "@/content/site/v2/common";
import { SEO } from "@/content/site/v2/seo";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { OrganizationJsonLd } from "./JsonLd";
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
 * Organization JSON-LD, and the CI scroll-reveal engine (re-run per route through the data-route selector).
 */
export const CiSiteLayout = ({ seoKey, headerTone = "light", footerCta = true, children }: CiSiteLayoutProps) => {
  const { pathname } = useLocation();
  useScrollReveal(`.ci-site[data-route="${pathname}"]`);

  useEffect(() => {
    const seo = SEO[seoKey];
    if (!seo) return;
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
  }, [seoKey]);

  return (
    <div className="ci-site font-[Poppins]" data-route={pathname}>
      <a href="#main" className="ci-skip-link">
        {nav.skipLink}
      </a>
      <Header tone={headerTone} />
      <main id="main">{children}</main>
      <Footer showCta={footerCta} />
      <OrganizationJsonLd />
    </div>
  );
};

export default CiSiteLayout;
