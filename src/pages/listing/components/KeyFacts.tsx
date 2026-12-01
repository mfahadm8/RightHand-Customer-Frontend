import type { Availability, PublicListing } from "@/api/publicListing";
import type { Translate } from "@/i18n/i18n";
import type { StringKey } from "@/i18n/strings.en";
import AvailabilityChip from "./AvailabilityChip";
import {
  formatConfirmedDate,
  formatDeal,
  formatLocation,
  formatPrice,
  formatPropertyType,
  formatSize,
  shownAvailability,
} from "../format";

interface KeyFactsProps {
  listing: PublicListing;
  t: Translate;
  locale: string;
}

const CHIP_LABELS: Record<Availability, StringKey> = {
  available: "listing.available",
  unconfirmed: "listing.unconfirmed",
  gone: "listing.gone.title",
};

/** Title, availability, price with its freshness, and the facts list. First thing on the page. */
const KeyFacts = ({ listing, t, locale }: KeyFactsProps) => {
  const availability = shownAvailability(listing);
  const confirmed = formatConfirmedDate(listing.last_confirmed_at, locale);
  const facts: Array<[string, string | null]> = [
    [t("listing.type"), formatPropertyType(listing.property_type, t)],
    [t("listing.deal"), formatDeal(listing.deal_type, t)],
    [t("listing.size"), formatSize(listing.size, t)],
    [t("listing.location"), formatLocation(listing)],
  ];

  return (
    <section aria-labelledby="listing-title" className="bg-white rounded-xl p-5 shadow-sm space-y-4">
      <div className="space-y-2" data-testid="listing-availability" data-availability={availability}>
        <AvailabilityChip availability={availability} label={t(CHIP_LABELS[availability])} />
        <h1 id="listing-title" className="h4 break-words">{listing.title}</h1>
      </div>

      {availability === "gone" ? (
        <div role="status" data-testid="listing-gone" className="bg-status-red-10 rounded-lg p-4">
          <p className="h6">{t("listing.gone.title")}</p>
          <p className="body-sm text-neutral-700 mt-1">{t("listing.gone.body")}</p>
        </div>
      ) : (
        <div className="bg-neutral-50 rounded-lg p-4" data-testid="listing-price">
          <p className="body-xs">{t("listing.price")}</p>
          <p className="h3 break-words">{formatPrice(listing, t, locale)}</p>
          <p className="body-sm text-neutral-700 mt-1" data-testid="listing-freshness">
            {confirmed ? t("listing.lastConfirmed", { date: confirmed }) : t("listing.notConfirmed")}
          </p>
          {availability === "unconfirmed" && (
            <p className="body-sm text-neutral-700 mt-1">{t("listing.unconfirmedBody")}</p>
          )}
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
        {listing.code && <p className="body-xs mt-3">{t("listing.code", { code: listing.code })}</p>}
      </div>
    </section>
  );
};

export default KeyFacts;
