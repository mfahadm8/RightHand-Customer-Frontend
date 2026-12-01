import type { PublicBusiness } from "@/api/publicListing";
import type { Translate } from "@/i18n/i18n";
import { isImageUrl } from "../format";

interface DealerCardProps {
  dealer: PublicBusiness;
  t: Translate;
}

/** Dealer branding from the API: logo (or initial) and name. The number is only used in the WhatsApp link. */
const DealerCard = ({ dealer, t }: DealerCardProps) => (
  <section className="bg-white rounded-xl p-5 shadow-sm flex items-center gap-4">
    {isImageUrl(dealer.logo_url) ? (
      <img
        src={dealer.logo_url}
        alt={t("listing.dealerLogo", { name: dealer.name })}
        loading="lazy"
        width={48}
        height={48}
        className="h-12 w-12 shrink-0 rounded-lg bg-neutral-50 object-contain"
      />
    ) : (
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-neutral-800 text-white h5-light"
      >
        {dealer.name.trim().charAt(0).toUpperCase() || "?"}
      </span>
    )}
    <div className="min-w-0">
      <p className="body-xs">{t("listing.dealer")}</p>
      <p className="h5 break-words">{dealer.name}</p>
    </div>
  </section>
);

export default DealerCard;
