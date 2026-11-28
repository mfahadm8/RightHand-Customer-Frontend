import { useEffect, type ReactNode } from "react";
import type { CtaContext } from "@/config/site";
import { nav } from "@/content/site/common.en";
import { SEO } from "@/content/site/seo.en";
import { MobileCtaBar } from "./MobileCtaBar";
import { OrganizationJsonLd } from "./JsonLd";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

interface SiteLayoutProps {
  /** Key into SEO (e.g. "", "features"); sets the title and description on client navigation. */
  seoKey: string;
  /** Prefill for the mobile CTA bar. Omit on pages without a hero CTA (legal pages). */
  ctaContext?: CtaContext;
  children: ReactNode;
}

/** Page shell for the public site: skip link, nav, main landmark, footer and mobile CTA bar. */
export const SiteLayout = ({ seoKey, ctaContext, children }: SiteLayoutProps) => {
  useEffect(() => {
    const seo = SEO[seoKey];
    if (!seo) return;
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
  }, [seoKey]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-neutral-900"
      >
        {nav.skipLink}
      </a>
      <SiteNav />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      {ctaContext && <MobileCtaBar context={ctaContext} />}
      <OrganizationJsonLd />
    </div>
  );
};

export default SiteLayout;
