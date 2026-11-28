import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LogoLight from "@/assets/brand/righthand-logo-light.svg";
import { cta, nav, navLinks } from "@/content/site/common.en";
import type { LinkItem } from "@/content/site/types";
import { cn } from "@/utils/cn";
import { CtaLink } from "./CtaButton";

const linkBase = "inline-flex min-h-[44px] items-center text-[14px] font-medium underline-offset-[6px] transition-colors";

/** Route links get a mint underline when active; hash links (/#pricing) never do. */
const SiteLink = ({ link, className, onClick }: { link: LinkItem; className?: string; onClick?: () => void }) =>
  link.to.includes("#") ? (
    <Link to={link.to} className={cn(linkBase, "text-white/80 hover:text-white", className)} onClick={onClick}>
      {link.label}
    </Link>
  ) : (
    <NavLink
      to={link.to}
      end
      onClick={onClick}
      className={({ isActive }) =>
        cn(linkBase, isActive ? "text-secondary-100 underline decoration-2" : "text-white/80 hover:text-white", className)
      }
    >
      {link.label}
    </NavLink>
  );

/** Sticky dark navigation with a full-height sheet on phones. */
export const SiteNav = () => {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-neutral-900">
      <nav aria-label="Main" className="site-container flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label={nav.homeLabel} className="flex min-h-[44px] shrink-0 items-center">
          <img src={LogoLight} alt="RightHand" width={686} height={140} className="h-7 w-auto lg:h-8" />
        </Link>
        <ul className="hidden items-center gap-4 md:flex lg:gap-7">
          {navLinks.map((link) => (
            <li key={link.to}>
              <SiteLink link={link} />
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <CtaLink context="home" label={cta.shortLabel} className="min-h-[44px] px-4 text-[14px] lg:hidden" />
          <CtaLink context="home" className="hidden min-h-[44px] px-5 text-[14px] lg:inline-flex" />
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white md:hidden"
          aria-label={nav.openMenu}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          <Menu aria-hidden="true" className="h-6 w-6" />
        </button>
      </nav>
      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={nav.menuTitle}
          className="fixed inset-0 z-50 flex flex-col bg-neutral-900 md:hidden"
        >
          <div className="site-container flex h-16 shrink-0 items-center justify-between">
            <img src={LogoLight} alt="" width={686} height={140} className="h-7 w-auto" />
            <button
              ref={closeRef}
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-white"
              aria-label={nav.closeMenu}
              onClick={close}
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <ul className="site-container flex flex-1 flex-col gap-1 overflow-y-auto py-4">
            {navLinks.map((link) => (
              <li key={link.to}>
                <SiteLink link={link} onClick={close} className="w-full py-2 text-[20px]" />
              </li>
            ))}
          </ul>
          <div className="site-container pb-safe pt-4">
            <div className="pb-6">
              <CtaLink context="home" className="w-full" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteNav;
