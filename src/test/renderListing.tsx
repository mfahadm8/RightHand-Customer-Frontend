import { afterEach, beforeEach, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { setTrackSink, type TrackEvent } from "@/tracking/track";
import ListingPage from "@/pages/listing/ListingPage";

export const ok = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });

export const renderAt = (path = "/l/test-plot-1?src=wa-agent") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/l/:slug" element={<ListingPage />} />
      </Routes>
    </MemoryRouter>,
  );

/** Stubs fetch and records tracked events for each test. */
export function setupListingTestEnv() {
  const env = {
    fetchMock: vi.fn(),
    events: [] as Array<[TrackEvent, string, string | null]>,
    /** Spec 0051: every `/e.gif?…` the page asked for. */
    beacons: [] as string[],
  };
  let resetSink: () => void = () => undefined;
  beforeEach(() => {
    env.fetchMock = vi.fn();
    vi.stubGlobal("fetch", env.fetchMock);
    env.events = [];
    env.beacons = [];
    vi.stubGlobal("Image", class { set src(url: string) { env.beacons.push(url); } });
    resetSink = setTrackSink((event, props) => env.events.push([event, props.listing_code, props.source]));
  });
  afterEach(() => {
    cleanup();
    resetSink();
    vi.unstubAllGlobals();
  });
  return env;
}
