import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoForLight from "@/assets/brand/righthand-logo-dark.svg";
import logoForDark from "@/assets/brand/righthand-logo-light.svg";
import { CTA_SR_SUFFIX, ctaHref, ctaLabel } from "@/config/site";
import { headerCta, nav, navLinks } from "@/content/site/v2/common";
import { routeCtaContext } from "./routeCtaContext";
import { useOtherCtaInView } from "./useOtherCtaInView";

export interface HeaderProps {
  /** "light": white CI header. "dark": the same header themed dark, for pages that open with a dark hero. */
  tone?: "light" | "dark";
}

const MenuIcon = ({ open }: { open: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
  </svg>
);

/**
 * Site header ported from Calls Insight shared/Header (markup and classes unchanged). Differences: RightHand logo,
 * no "Log In", one shell for every route (the dark tone is a theme, not a second component), and exactly one CTA
 * button, shown on mobile too and hidden while any other CTA is in view.
 */
export const Header = ({ tone = "light" }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const ctaHidden = useOtherCtaInView(pathname);
  const isActive = (path: string) => pathname === path;
  const dark = tone === "dark";
  const close = () => setIsMobileMenuOpen(false);

  return (
    <header id="header" className={`site-header${dark ? " site-header--dark" : ""}`}>
      <div className="header-container">
        <Link to="/" className="logo-wrapper" aria-label={nav.homeLabel}>
          <img src={dark ? logoForDark : logoForLight} alt="RightHand" width={686} height={140} className="ci-logo" />
        </Link>
        <nav className="main-nav desktop-only" aria-label="Main">
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={isActive(link.to) ? "active" : ""} aria-current={isActive(link.to) ? "page" : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <a
            href={ctaHref(routeCtaContext(pathname))}
            target="_blank"
            rel="noopener"
            className="cta-button ci-header-cta"
            data-cta="header"
            data-hidden={ctaHidden}
            aria-hidden={ctaHidden || undefined}
            tabIndex={ctaHidden ? -1 : undefined}
          >
            {ctaLabel(headerCta.label)}
            <span className="ci-sr-only">{CTA_SR_SUFFIX}</span>
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={nav.toggleMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <MenuIcon open={isMobileMenuOpen} />
          </button>
        </div>
      </div>
      {/* No CTA inside the menu: the header button above stays in view, so a menu CTA would be a duplicate. */}
      {isMobileMenuOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Main">
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={isActive(link.to) ? "active" : ""}
                  aria-current={isActive(link.to) ? "page" : undefined}
                  onClick={close}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
