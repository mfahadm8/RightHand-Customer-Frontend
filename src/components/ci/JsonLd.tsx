import { BUSINESS_ADDRESS, CONTACT_EMAIL, LEGAL_ENTITY, SITE_URL } from "@/config/site";
import type { FaqItem } from "@/content/site/v2/types";

/** Structured data as a script tag. "<" is escaped so copy can never close the tag. */
const JsonLd = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
  />
);

export const OrganizationJsonLd = () => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "RightHand",
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      parentOrganization: { "@type": "Organization", name: LEGAL_ENTITY },
      ...(BUSINESS_ADDRESS ? { address: BUSINESS_ADDRESS } : {}),
    }}
  />
);

export const FaqJsonLd = ({ items }: { items: FaqItem[] }) => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    }}
  />
);
