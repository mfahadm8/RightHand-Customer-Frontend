import type { PublicListing } from "@/api/publicListing";

/** Obviously fake listing for tests. The number is a reserved-looking dummy, not a real contact. */
export const fakeListing = (overrides: Partial<PublicListing> = {}): PublicListing => ({
  slug: "test-plot-1",
  code: "TST-0001",
  title: "Test 10 marla plot",
  property_type: "Plot",
  size: { value: 10, unit: "marla" },
  block: "Block Z",
  area: "Example Town",
  status: "live",
  price: { demand_pkr: 12_500_000, max_pkr: null },
  last_confirmed_at: "2026-11-28T09:00:00Z",
  photos: [
    { url: "https://cdn.example.test/p1.jpg", alt: "Front view of the test plot" },
    { url: "https://cdn.example.test/p2.jpg", alt: "" },
  ],
  dealer: { name: "Example Estate", logo_url: null, whatsapp: "+00 000 0000000" },
  whatsapp_text: "Hi, I am interested in listing TST-0001",
  ...overrides,
});
