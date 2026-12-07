import { useEffect, useRef } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useLang } from "@/i18n/useLang";
import { track } from "@/tracking/track";
import { useListing } from "./useListing";
import { whatsappHref } from "./format";
import KeyFacts from "./components/KeyFacts";
import PhotoGallery from "./components/PhotoGallery";
import DealerCard from "./components/DealerCard";
import WhatsAppButton from "./components/WhatsAppButton";
import TourSlot from "./components/TourSlot";
import PageStatus from "./components/PageStatus";
import LanguageSwitch from "./components/LanguageSwitch";

/** Public listing page, /l/:slug (spec 0015). No login; data from the public API only. */
const ListingPage = () => {
  const { slug = "" } = useParams();
  const [params] = useSearchParams();
  const source = params.get("src");
  const { lang, t, setLang, dir, locale } = useLang();
  const { state, retry } = useListing(slug);
  const opened = useRef<string | null>(null);

  const listing = state.kind === "ready" ? state.listing : null;

  useEffect(() => {
    if (!listing || opened.current === listing.slug) return;
    opened.current = listing.slug;
    track("page_open", { listing_code: listing.code ?? listing.slug, source });
    document.title = listing.title;
  }, [listing, source]);

  const href = listing ? whatsappHref(listing) : null;

  return (
    <div lang={lang} dir={dir} className="min-h-screen bg-neutral-50 pb-28">
      <header className="mx-auto flex max-w-[720px] justify-end px-4 pt-4">
        <LanguageSwitch
          lang={lang}
          label={t("lang.switchTo")}
          ariaLabel={t("lang.switchLabel")}
          onChange={setLang}
        />
      </header>
      <main className="mx-auto max-w-[720px] space-y-4 px-4 py-4">
        {state.kind === "loading" && <PageStatus busy title={t("listing.loading")} />}
        {state.kind === "not_found" && (
          <PageStatus title={t("listing.notFound.title")} body={t("listing.notFound.body")} />
        )}
        {state.kind === "error" && (
          <PageStatus
            title={t("listing.error.title")}
            body={t("listing.error.body")}
            retryLabel={t("listing.retry")}
            onRetry={retry}
          />
        )}
        {state.kind === "offline" && (
          <PageStatus
            title={t("listing.offline.title")}
            body={t("listing.offline.body")}
            retryLabel={t("listing.retry")}
            onRetry={retry}
          />
        )}
        {listing && (
          <>
            <KeyFacts listing={listing} t={t} locale={locale} />
            <TourSlot href={null} label={t("listing.tour")} />
            <PhotoGallery photos={listing.photos} title={listing.title} t={t} />
            <DealerCard dealer={listing.business} t={t} />
          </>
        )}
      </main>
      {listing && href && (
        <div className="fixed inset-x-0 bottom-0 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-sm">
          <div className="mx-auto max-w-[720px]">
            <WhatsAppButton
              href={href}
              label={listing.status === "gone" ? t("listing.whatsappGone") : t("listing.whatsapp")}
              onTap={() => track("whatsapp_tap", { listing_code: listing.code ?? listing.slug, source })}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingPage;
