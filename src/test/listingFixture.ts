import type { PublicListing } from "@/api/publicListing";

/**
 * Obviously fake listing for tests, in the backend's contract shape (see src/test/contract/).
 * The number is all zeros, not a real contact.
 */
export const fakeListing = (overrides: Partial<PublicListing> = {}): PublicListing => ({
  slug: "test-plot-1",
  code: "1",
  title: "Test 10 marla plot",
  property_type: "plot",
  deal_type: "sale",
  size: { value: 10, unit: "marla" },
  block_phase: "Block Z",
  area: "Example Town",
  status: "live",
  availability: "available",
  status_label: "Available",
  price: { demand_pkr: 12_500_000, max_pkr: null, display: "PKR 1.25 crore" },
  price_note: null,
  last_confirmed_at: "2026-11-28T09:00:00Z",
  photos: ["https://cdn.example.test/p1.jpg", "https://cdn.example.test/p2.jpg"],
  business: { name: "Example Estate", logo_url: null, whatsapp_number: "+920000000000" },
  whatsapp: {
    url: "https://wa.me/920000000000?text=Hi%2C%20I%27m%20interested%20in%20listing%20%231",
    text: "Hi, I'm interested in listing #1 (Test 10 marla plot)",
  },
  ...overrides,
});
