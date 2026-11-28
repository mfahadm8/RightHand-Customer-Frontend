import { Link } from "react-router-dom";
import { notFound } from "@/content/site/common.en";
import { CtaButton } from "@/components/site/CtaButton";
import SiteLayout from "@/components/site/SiteLayout";

/** 404 page (spec section 10). Prerendered as 404.html, the CloudFront error page. */
const NotFound = () => (
  <SiteLayout seoKey="404">
    <section aria-labelledby="page-title" className="bg-neutral-900 text-white">
      <div className="site-container py-20 md:py-28">
        <h1 id="page-title" className="site-h1">
          {notFound.title}
        </h1>
        <p className="site-lead mt-4 text-white/75">{notFound.body}</p>
        <ul className="mt-6 flex flex-wrap gap-x-6">
          {notFound.links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-secondary-100 underline underline-offset-4"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <CtaButton context="notFound" tone="dark" />
        </div>
      </div>
    </section>
  </SiteLayout>
);

export default NotFound;
