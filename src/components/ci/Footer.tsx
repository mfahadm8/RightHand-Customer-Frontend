import { Link } from "react-router-dom";
import logoForDark from "@/assets/brand/righthand-logo-light.svg";
import { BUSINESS_ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY, ctaHref } from "@/config/site";
import { footer, nav, navLinks } from "@/content/site/v2/common";
import { CiCta } from "./CiCta";

export interface FooterProps {
  /** Show the "Get started" button. Pages that end on their own CTA section pass false (one CTA per view). */
  showCta?: boolean;
}

/** Dark site footer ported from Calls Insight shared/Footer (classes unchanged), with RightHand links and legal lines. */
export const Footer = ({ showCta = true }: FooterProps) => (
  <footer id="footer" className="site-footer">
    <div className="footer-content">
      <div className="footer-column-main">
        <Link to="/" className="footer-logo-wrapper" aria-label={nav.homeLabel}>
          <img src={logoForDark} alt="RightHand" width={686} height={140} className="ci-logo" />
        </Link>
        <p className="copyright">{footer.bottomLine(LEGAL_ENTITY)}</p>
      </div>
      <div className="footer-links">
        <div className="footer-column">
          <h4>{footer.productTitle}</h4>
          <ul>
            {navLinks.slice(1).map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-column">
          <h4>{footer.legalTitle}</h4>
          <ul>
            {footer.legalLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-column">
          <h4>{footer.getStartedTitle}</h4>
          <p>{footer.getStartedBody}</p>
          <p>{footer.runBy(LEGAL_ENTITY)}</p>
          {BUSINESS_ADDRESS && <p>{BUSINESS_ADDRESS}</p>}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {showCta ? (
            <CiCta context={footer.cta.context} label={footer.cta.label} className="cta-button w-fit" marker="footer" />
          ) : (
            <a href={ctaHref("home")} target="_blank" rel="noopener">
              {footer.whatsappUs}
            </a>
          )}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
