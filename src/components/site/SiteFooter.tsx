import { Link } from "react-router-dom";
import LogoDark from "@/assets/brand/righthand-logo-dark.svg";
import { BUSINESS_ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY, ctaHref } from "@/config/site";
import { footer, nav, navLinks } from "@/content/site/common.en";
import type { LinkItem } from "@/content/site/types";
import type { ReactNode } from "react";

const footerLink = "inline-flex min-h-[44px] items-center text-[14px] text-neutral-700 hover:text-neutral-900 hover:underline underline-offset-4";

const Column = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h2 className="mb-2 text-[13px] font-semibold uppercase tracking-[0.06em] text-neutral-900">{title}</h2>
    <ul>{children}</ul>
  </div>
);

const LinkItems = ({ links }: { links: LinkItem[] }) =>
  links.map((link) => (
    <li key={link.to}>
      <Link to={link.to} className={footerLink}>
        {link.label}
      </Link>
    </li>
  ));

/** Site footer: product, company and legal links, plus the non-affiliation line. No Meta or WhatsApp logos. */
export const SiteFooter = () => (
  <footer className="border-t border-neutral-100 bg-neutral-50">
    <div className="site-container py-12 md:py-16">
      <Link to="/" aria-label={nav.homeLabel} className="inline-flex min-h-[44px] items-center">
        <img src={LogoDark} alt="RightHand" width={686} height={140} className="h-7 w-auto" />
      </Link>
      <div className="mt-8 grid gap-8 sm:grid-cols-3">
        <Column title={footer.productTitle}>
          <LinkItems links={navLinks} />
        </Column>
        <Column title={footer.companyTitle}>
          <li className="py-2 text-[14px] leading-[1.5] text-neutral-700">{footer.runBy(LEGAL_ENTITY)}</li>
          {BUSINESS_ADDRESS && <li className="py-2 text-[14px] leading-[1.5] text-neutral-700">{BUSINESS_ADDRESS}</li>}
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className={footerLink}>
              {CONTACT_EMAIL}
            </a>
          </li>
          <li>
            <a href={ctaHref("home")} target="_blank" rel="noopener" className={footerLink}>
              {footer.whatsappUs}
            </a>
          </li>
        </Column>
        <Column title={footer.legalTitle}>
          <LinkItems links={footer.legalLinks} />
        </Column>
      </div>
      <p className="mt-10 border-t border-neutral-100 pt-6 text-[12px] leading-[1.6] text-neutral-500">
        {footer.bottomLine(LEGAL_ENTITY)}
      </p>
    </div>
  </footer>
);

export default SiteFooter;
