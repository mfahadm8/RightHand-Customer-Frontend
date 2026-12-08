/**
 * Page tracking interface (spec 0015). No-op for now: no third-party trackers.
 * A real sink (our own endpoint) can replace `sink` later without touching pages.
 */
export type TrackEvent = "page_open" | "whatsapp_tap" | "directions_tap" | "tour_open" | "room_view";

export interface TrackProps {
  listing_code: string;
  /** Where the link came from, from ?src= (e.g. "wa-agent"). */
  source: string | null;
}

export type TrackSink = (event: TrackEvent, props: TrackProps) => void;

const noop: TrackSink = () => undefined;
let sink: TrackSink = noop;

export const track: TrackSink = (event, props) => sink(event, props);

/** Swap the sink (tests, or a future first-party endpoint). Returns a reset function. */
export function setTrackSink(next: TrackSink): () => void {
  sink = next;
  return () => {
    sink = noop;
  };
}
