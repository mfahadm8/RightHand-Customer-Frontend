interface PageStatusProps {
  title: string;
  body?: string;
  retryLabel?: string;
  onRetry?: () => void;
  busy?: boolean;
}

/**
 * Loading, not found, error and offline messages. Never a blank screen.
 * The retry button uses the copied Calls Insight Button "primary"/"lg" classes on a plain
 * <button>, because the shared Button pulls framer-motion (about 50 KB gzipped, measured) into the page.
 */
const PageStatus = ({ title, body, retryLabel, onRetry, busy = false }: PageStatusProps) => (
  <section
    role={busy ? "status" : "alert"}
    aria-busy={busy}
    className="bg-white rounded-xl p-5 shadow-sm space-y-3 text-center"
  >
    <p className="h5">{title}</p>
    {body && <p className="body-sm">{body}</p>}
    {onRetry && retryLabel && (
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-neutral-800 px-6 text-sm font-regular tracking-[-0.14px] text-white transition-all duration-200 hover:bg-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-800"
      >
        {retryLabel}
      </button>
    )}
  </section>
);

export default PageStatus;
