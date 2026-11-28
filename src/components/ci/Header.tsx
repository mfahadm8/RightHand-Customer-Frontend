import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoForLight from "@/assets/brand/righthand-logo-dark.svg";
import logoForDark from "@/assets/brand/righthand-logo-light.svg";
import { ctaHref } from "@/config/site";
import { headerCta, nav, navLinks } from "@/content/site/v2/common";
import { useOtherCtaInView } from "./useOtherCtaInView";

export interface HeaderProps {
  /** "light": CI shared/Header (white). "dark": CI security/components/Header (for dark-hero pages). */
  tone?: "light" | "dark";
}

const MenuIcon = ({ open }: { open: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
  </svg>
);

/**
 * Site header ported from Calls Insight (markup and classes unchanged). Differences: RightHand logo instead of
 * the CI mark and wordmark, no "Log In", and exactly one CTA button, hidden while another CTA is in view.
 */
export const Header = ({ tone = "light" }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const ctaHidden = useOtherCtaInView(location.pathname);
  const isActive = (path: string) => location.pathname === path;
  const dark = tone === "dark";
  const close = () => setIsMobileMenuOpen(false);

  const cta = (
    <a
      href={ctaHref(headerCta.context)}
      target="_blank"
      rel="noopener"
      className="cta-button desktop-only ci-header-cta"
      data-cta="header"
      data-hidden={ctaHidden}
      aria-hidden={ctaHidden}
      tabIndex={ctaHidden ? -1 : undefined}
    >
      {headerCta.label}
    </a>
  );

  const logo = (
    <Link to="/" className="logo-wrapper" aria-label={nav.homeLabel}>
      <img src={dark ? logoForDark : logoForLight} alt="RightHand" width={686} height={140} className="ci-logo" />
    </Link>
  );

  if (dark) {
    return (
      <header id="header" className="sec-site-header">
        <div className="sec-header-container">
          {logo}
          <nav className={`sec-main-nav ${isMobileMenuOpen ? "mobile-open" : ""}`} aria-label="Main">
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={isActive(link.to) ? "active text-white !opacity-100" : "!opacity-60"}
                    aria-current={isActive(link.to) ? "page" : undefined}
                    onClick={close}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">{cta}</div>
          <button
            type="button"
            className="sec-mobile-nav-toggle"
            aria-label={nav.toggleMenu}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          {isMobileMenuOpen && (
            <div className="sec-mobile-menu">
              <ul className="sec-mobile-menu-list">
                {navLinks.map((link) => (
                  <li key={link.to} className="sec-mobile-menu-item">
                    <Link to={link.to} className={`sec-mobile-menu-link ${isActive(link.to) ? "sec-active" : ""}`} onClick={close}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>
    );
  }

  return (
    <header id="header" className="site-header">
      <div className="header-container">
        {logo}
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
          {cta}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={nav.toggleMenu}
            aria-expanded={isMobileMenuOpen}
          >
            <MenuIcon open={isMobileMenuOpen} />
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={isActive(link.to) ? "active" : ""} onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
