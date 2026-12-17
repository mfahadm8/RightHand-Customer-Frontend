/** Spec 0053: Save picture (`…#picture`), loaded only when the dealer taps it. Draws the whole
 * society with every stamp and pin at 1080×1350 (feed) and 1080×1920 (Status) on the phone, with a
 * QR code to this dealer map (`s=qr`), then shares or saves them. Nothing is uploaded. */
import { useEffect, useState } from "react";
import { Download, Share2 } from "lucide-react";
import type { Translate } from "@/i18n/i18n";
import { fetchTile, type MapIndex } from "@/pages/plot/societyMap";
import { placeName, priceText } from "./dealerMap";
import { drawSociety, type PicSize, type SocietyScene } from "./drawSociety";
import { qrMatrix, qrUrl } from "./qr";
import type { Dealer } from "./useDealerMap";

const SIZES: PicSize[] = ["feed", "status"];
const NAMES: Record<PicSize, "plot.make.size.feed" | "plot.make.size.status"> = { feed: "plot.make.size.feed", status: "plot.make.size.status" };
type Picture = { size: PicSize; file: File; url: string };
type State = { kind: "loading" } | { kind: "ready"; pictures: Picture[] } | { kind: "failed" };
interface Props { index: MapIndex; dealer: Dealer; t: Translate; locale: string }

async function scene({ index, dealer, t, locale }: Props): Promise<SocietyScene> {
  const { stock, layer } = dealer;
  // Every plan tile (a tile that fails is left out: the outlines, stamps and pins still draw).
  const got = await Promise.allSettled(index.tiles.map((x) => fetchTile(x.url)));
  const updated = new Date(`${stock.updated}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  return {
    outlines: index.outlines.filter((o) => o.hull.length >= 3),
    plots: got.flatMap((r) => (r.status === "fulfilled" ? r.value : [])),
    stamps: layer.stamps.map((s) => ({ ll: s.ll, more: s.extra, label: placeName(s.b) })),
    pins: layer.pins.map((p) => ({ ll: p.ll, text: priceText(p.card, t, locale) })),
    name: stock.business.name,
    phone: stock.business.phone_display,
    head: t("dmap.pic.forSale", { society: index.society.name }),
    scan: t("dmap.pic.scan"),
    updated: t("dmap.pic.updated", { date: updated }),
    qr: await qrMatrix(qrUrl(window.location.href)),
  };
}

async function make(props: Props): Promise<Picture[]> {
  const s = await scene(props);
  await Promise.all([400, 500, 700, 800].map((w) => document.fonts?.load(`${w} 20px Poppins`).catch(() => [])));
  const out: Picture[] = [];
  for (const size of SIZES) { // one at a time, so a cheap phone holds one big canvas
    const canvas = document.createElement("canvas");
    drawSociety(canvas, size, s);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.9));
    canvas.width = 0;
    if (!blob) throw new Error("no_blob");
    const file = new File([blob], `${props.index.society.id}-map-${size}.jpg`, { type: "image/jpeg" });
    out.push({ size, file, url: URL.createObjectURL(blob) });
  }
  return out;
}

export default function DealerPicture(props: Props) {
  const { t } = props;
  const [state, setState] = useState<State>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let live = true, made: Picture[] = [];
    make(props).then((p) => live && ((made = p), setState({ kind: "ready", pictures: p })), () => live && setState({ kind: "failed" }));
    return () => ((live = false), made.forEach((p) => URL.revokeObjectURL(p.url)));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- drawn once per open (and per retry)
  }, [attempt]);
  const files = state.kind === "ready" ? state.pictures.map((p) => p.file) : [];
  const canShare = files.length > 0 && !!navigator.canShare?.({ files });
  const button = "flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 font-bold";
  return (
    <main className="mx-auto max-w-[720px] space-y-3 px-4 pt-4" data-testid="dealer-picture">
      <h1 className="text-2xl font-bold leading-tight">{t("dmap.pic.title")}</h1>
      <p className="text-sm text-neutral-500">{t("dmap.pic.help")}</p>
      {state.kind === "loading" && <p role="status" className="text-sm">{t("dmap.pic.loading")}</p>}
      {state.kind === "failed" && (
        <>
          <p role="alert" className="text-sm font-bold text-primary-700">{t("plot.make.failed")}</p>
          <button type="button" className={`${button} border-[1.5px] border-neutral-900 bg-white`} onClick={() => { setState({ kind: "loading" }); setAttempt((n) => n + 1); }}>
            {t("plot.make.retry")}
          </button>
        </>
      )}
      {state.kind === "ready" && (
        <>
          {canShare && (
            <button type="button" className={`${button} w-full bg-secondary-500 text-neutral-900`} onClick={() => void navigator.share({ files }).catch(() => {})}>
              <Share2 aria-hidden="true" className="h-5 w-5" />{t("plot.make.share")}
            </button>
          )}
          <ul data-clarity-mask="true" className="grid grid-cols-2 gap-2">
            {state.pictures.map((p) => (
              <li key={p.size} className="space-y-1">
                <img src={p.url} alt={t(NAMES[p.size])} className="w-full rounded-lg border border-neutral-100" data-testid={`picture-${p.size}`} />
                <a href={p.url} download={p.file.name} aria-label={`${t("plot.make.save")}: ${t(NAMES[p.size])}`} className={`${button} border-[1.5px] border-neutral-900 bg-white text-xs`}>
                  <Download aria-hidden="true" className="h-4 w-4" />{t(NAMES[p.size])}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <a href="#" className="inline-flex min-h-11 items-center text-sm font-bold underline">{t("map.back")}</a>
    </main>
  );
}
