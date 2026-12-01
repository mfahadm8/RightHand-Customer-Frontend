import type { Translate } from "@/i18n/i18n";
import { isImageUrl } from "../format";

interface PhotoGalleryProps {
  /** Public image URLs from the API; the API gives no alt text, so it is "<title>, Photo n of m". */
  photos: string[];
  title: string;
  t: Translate;
}

/** Swipeable photo strip. Only the first photo loads eagerly; the rest wait until near the screen. */
const PhotoGallery = ({ photos: urls, title, t }: PhotoGalleryProps) => {
  const photos = urls.filter(isImageUrl);
  if (photos.length === 0) return null;
  const total = photos.length;

  return (
    <section aria-label={t("listing.photos")} className="bg-white rounded-xl shadow-sm overflow-hidden">
      <ul
        tabIndex={0}
        aria-label={t("listing.photos")}
        className="flex snap-x snap-mandatory overflow-x-auto scrollbar-hide focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-800"
      >
        {photos.map((url, index) => {
          const position = t("listing.photoCount", { n: index + 1, total });
          return (
            <li key={`${url}-${index}`} className="relative w-full shrink-0 snap-center">
              <img
                src={url}
                alt={`${title}, ${position}`}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                width={800}
                height={600}
                className="block aspect-[4/3] w-full bg-neutral-100 object-cover"
              />
              {total > 1 && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 end-2 rounded-sm bg-neutral-900/70 px-2 py-1 text-[12px] text-white"
                >
                  {index + 1} / {total}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default PhotoGallery;
