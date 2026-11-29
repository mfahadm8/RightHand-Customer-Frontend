import { tourStrings as t } from "@/content/tour/strings.en";

interface NoticeProps { title: string; body: string; onRetry?: () => void }

/** A full-page message for a tour that can't be shown, with an optional retry. */
const Notice = ({ title, body, onRetry }: NoticeProps) => (
  <main className="app-layout py-10">
    <div className="mx-auto max-w-[560px] space-y-3 rounded-xl bg-white p-5 shadow-sm">
      <h1 className="h4">{title}</h1>
      <p className="text-neutral-700">{body}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="min-h-[44px] rounded-md bg-neutral-800 px-4 text-sm font-medium text-white">
          {t.retry}
        </button>
      )}
    </div>
  </main>
);

export default Notice;
