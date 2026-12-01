import StatusChip from "@/components/shared/StatusChip";
import type { PublicListing } from "@/api/publicListing";
import type { Translate } from "@/i18n/i18n";
import { formatConfirmedDate, formatLocation, formatPrice, formatSize } from "../format";

interface KeyFactsProps {
  listing: PublicListing;
  t: Translate;
  locale: string;
}

/** Title, availability, price with its freshness, and the facts list. First thing on the page. */
const KeyFacts = ({ listing, t, locale }: KeyFactsProps) => {
  const gone = listing.status === "gone";
  const confirmed = formatConfirmedDate(listing.last_confirmed_at, locale);
  const facts: Array<[string, string | null]> = [
    [t("listing.type"), listing.property_type],
    [t("listing.size"), formatSize(listing.size)],
    [t("listing.location"), formatLocation(listing)],
  ];

  return (
    <section aria-labelledby="listing-title" className="bg-white rounded-xl p-5 shadow-sm space-y-4">
      <div className="space-y-2">
        <StatusChip
          status={gone ? "error" : "success"}
          label={gone ? t("listing.gone.title") : t("listing.available")}
        />
        <h1 id="listing-title" className="h4 break-words">{listing.title}</h1>
      </div>

      {gone ? (
        <div role="status" data-testid="listing-gone" className="bg-status-red-10 rounded-lg p-4">
          <p className="h6">{t("listing.gone.title")}</p>
          <p className="body-sm text-neutral-700 mt-1">{t("listing.gone.body")}</p>
        </div>
      ) : (
        <div className="bg-neutral-50 rounded-lg p-4" data-testid="listing-price">
          <p className="body-xs">{t("listing.price")}</p>
          <p className="h3 break-words">{formatPrice(listing.price, t, locale)}</p>
          <p className="body-sm text-neutral-700 mt-1" data-testid="listing-freshness">
            {confirmed ? t("listing.lastConfirmed", { date: confirmed }) : t("listing.notConfirmed")}
          </p>
        </div>
      )}

      <div>
        <h2 className="sr-only">{t("listing.facts")}</h2>
        <dl className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
          {facts
            .filter((fact): fact is [string, string] => fact[1] !== null)
            .map(([label, value]) => (
              <div key={label} className="bg-neutral-50 rounded-lg p-3">
                <dt className="body-xs">{label}</dt>
                <dd className="h6 break-words">{value}</dd>
              </div>
            ))}
        </dl>
        <p className="body-xs mt-3">{t("listing.code", { code: listing.code })}</p>
      </div>
    </section>
  );
};

export default KeyFacts;
