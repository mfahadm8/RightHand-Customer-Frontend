import { Link, useLocation } from "react-router-dom";
import logoForDark from "@/assets/brand/righthand-logo-light.svg";
import { BUSINESS_ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY, LEGAL_REG } from "@/config/site";
import { footer, nav, navLinks } from "@/content/site/v2/common";
import { CiCta } from "./CiCta";
import { routeCtaContext } from "./routeCtaContext";

export interface FooterProps {
  /**
   * Show the "Start on WhatsApp" button. Pages that end on their own CTA section pass false; the footer then
   * carries no WhatsApp link at all (one CTA per view), only the email as plain contact info.
   */
  showCta?: boolean;
}

/** Dark site footer ported from Calls Insight shared/Footer (classes unchanged), with RightHand links and legal lines. */
export const Footer = ({ showCta = true }: FooterProps) => {
  const { pathname } = useLocation();
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-content">
        <div className="footer-column-main">
          <Link to="/" className="footer-logo-wrapper" aria-label={nav.homeLabel}>
            <img src={logoForDark} alt="RightHand" width={686} height={140} className="ci-logo" />
          </Link>
          <p className="copyright">{footer.bottomLine(LEGAL_ENTITY)}</p>
          <p className="copyright">
            {LEGAL_ENTITY} · {LEGAL_REG}
          </p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h2 className="footer-title">{footer.productTitle}</h2>
            <ul>
              {navLinks.slice(1).map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column footer-column--legal">
            <h2 className="footer-title">{footer.legalTitle}</h2>
            <ul>
              {footer.legalLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column footer-column--contact">
            <h2 className="footer-title">{footer.getStartedTitle}</h2>
            <p>{footer.getStartedBody}</p>
            <p>{footer.runBy(LEGAL_ENTITY)}</p>
            {BUSINESS_ADDRESS && <p>{BUSINESS_ADDRESS}</p>}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            {showCta && (
              <CiCta context={routeCtaContext(pathname)} label={footer.cta.label} className="cta-button w-fit" marker="footer" />
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
