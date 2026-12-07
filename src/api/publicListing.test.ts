import { afterEach, describe, expect, it, vi } from "vitest";
import { fakeListing } from "@/test/listingFixture";
import { fetchPublicListing, isValidSlug, ListingRequestError, parsePublicListing } from "./publicListing";
import { takePrefetchedListing } from "./prefetch";

const kindOf = async (p: Promise<unknown>) => {
  try {
    await p;
    return "ok";
  } catch (err) {
    return err instanceof ListingRequestError ? err.kind : "other";
  }
};

afterEach(() => {
  vi.unstubAllGlobals();
  delete window.__listingPrefetch;
});

describe("parsePublicListing", () => {
  it("accepts the contract shape", () => {
    expect(parsePublicListing(fakeListing())).toEqual(fakeListing());
  });
  it("accepts null price, size and confirmation", () => {
    const body = fakeListing({ price: null, size: null, last_confirmed_at: null });
    expect(parsePublicListing(body)?.price).toBeNull();
  });
  it("rejects an unknown status or a non-numeric price", () => {
    expect(parsePublicListing({ ...fakeListing(), status: "available" })).toBeNull();
    expect(parsePublicListing({ ...fakeListing(), price: { demand_pkr: "1 crore" } })).toBeNull();
    expect(parsePublicListing("nope")).toBeNull();
  });
});

describe("fetchPublicListing", () => {
  it("rejects a bad slug without calling the API", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(isValidSlug("../admin")).toBe(false);
    expect(await kindOf(fetchPublicListing("../admin"))).toBe("not_found");
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("calls /public/listings/<slug> and maps 404, 500, network and bad body", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(fakeListing()), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    expect(await kindOf(fetchPublicListing("test-plot-1"))).toBe("ok");
    expect(String(fetchMock.mock.calls[0][0])).toMatch(/\/public\/listings\/test-plot-1$/);

    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 404 }));
    expect(await kindOf(fetchPublicListing("x"))).toBe("not_found");
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 500 }));
    expect(await kindOf(fetchPublicListing("x"))).toBe("error");
    fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    expect(await kindOf(fetchPublicListing("x"))).toBe("offline");
    fetchMock.mockResolvedValueOnce(new Response("{\"slug\":1}", { status: 200 }));
    expect(await kindOf(fetchPublicListing("x"))).toBe("error");
  });
});

describe("prefetched request from index.html", () => {
  it("is used once, for the same slug only, without a second API call", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = Promise.resolve(new Response(JSON.stringify(fakeListing()), { status: 200 }));
    window.__listingPrefetch = { slug: "test-plot-1", response };
    const started = takePrefetchedListing("test-plot-1");
    expect(started).toBe(response);
    expect(takePrefetchedListing("test-plot-1")).toBeNull();
    expect(await kindOf(fetchPublicListing("test-plot-1", undefined, started))).toBe("ok");
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("is dropped for a different slug", () => {
    window.__listingPrefetch = { slug: "other", response: Promise.resolve(new Response("{}")) };
    expect(takePrefetchedListing("test-plot-1")).toBeNull();
    expect(window.__listingPrefetch).toBeUndefined();
  });
  it("maps a failed early request to offline", async () => {
    const failed = Promise.reject(new TypeError("Failed to fetch"));
    expect(await kindOf(fetchPublicListing("test-plot-1", undefined, failed))).toBe("offline");
  });
});
