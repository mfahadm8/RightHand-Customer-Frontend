import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import type { PlotSnapshot } from "./plotData";

interface Props {
  business: NonNullable<PlotSnapshot["business"]>;
  society: string;
  t: Translate;
  /** Spec 0053: the dealer map's buttons, in a row under the name. */
  children?: ReactNode;
}

/** The dealer's name and number, pinned on top: the first thing a buyer (or a rival) sees. */
export default function DealerBar({ business, society, t, children }: Props) {
  const { name, phone, phone_display: shown, logo_url: logo } = business;
  return (
    <header className="sticky top-0 z-10 bg-neutral-900 px-4 py-2.5 text-white">
      <div className="flex items-center gap-2.5">
        {logo ? <img src={logo} alt="" className="h-10 w-10 shrink-0 rounded-full bg-white object-contain" />
          : <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary-500 font-bold text-neutral-900">{name.slice(0, 2).toUpperCase()}</span>}
        <div className="min-w-0">
          <p className="truncate font-bold leading-tight">{name}</p>
          <p className="text-xs text-neutral-200">{t("plot.dealerOf", { society })}</p>
        </div>
        <a href={`tel:${phone}`} data-clarity-mask="true" aria-label={t("plot.callLabel", { name, phone: shown })} className="ms-auto flex min-h-11 flex-col items-end justify-center">
          <span className="flex items-center gap-1 whitespace-nowrap text-xl font-bold leading-none text-secondary-300"><Phone aria-hidden="true" className="h-4 w-4" />{shown}</span>
          <span className="text-xs text-neutral-200">{t("plot.tapToCall")}</span>
        </a>
      </div>
      {children}
    </header>
  );
}
