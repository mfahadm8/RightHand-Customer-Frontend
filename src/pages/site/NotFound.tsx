import { Link } from "react-router-dom";
import CiSiteLayout from "@/components/ci/CiSiteLayout";
import { DarkHeroSection } from "@/components/ci/sections/DarkHeroSection";
import { notFound } from "@/content/site/v2/common";

/** 404 page, prerendered as 404.html (the CloudFront error page). CI dark hero with two links. */
const NotFound = () => (
  <CiSiteLayout seoKey="404" headerTone="dark" footerCta={false}>
    <div className="sec-page-container">
      <DarkHeroSection content={notFound}>
        <ul className="flex flex-wrap gap-x-6">
          {notFound.links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="inline-flex min-h-[44px] items-center text-[18px] text-[#CFE4BA] underline underline-offset-4">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </DarkHeroSection>
    </div>
  </CiSiteLayout>
);

export default NotFound;
