/** Buyer-facing strings for the virtual tour. Add strings.ur-roman.ts with the same keys for Roman Urdu. */
export const tourStrings = {
  defaultTitle: "Virtual tour",
  hint: "Tap a room to look around",
  loading: "Loading tour…",
  loadingRoom: "Loading room…",
  offlineTitle: "No connection",
  offlineBody: "Check your mobile data or Wi-Fi, then try again.",
  retry: "Try again",
  unavailableTitle: "This tour isn't available",
  unavailableBody: "The link may be old or mistyped. Ask the dealer on WhatsApp for a fresh link.",
  floors: "Floors",
  rooms: "Rooms",
  back: "← Back to plan",
  door: (name: string) => `→ ${name}`,
  photo: "360 photo",
  video: "360 video",
  video_tag: "video",
  openRoom: (name: string) => `Open ${name}`,
  flatFallback: "Your phone can't show the 360 view, so here is the flat photo.",
  overviewAlt: (floor: string) => (floor ? `Plan of the ${floor}` : "Plan of the property"),
};
export type TourStrings = typeof tourStrings;
