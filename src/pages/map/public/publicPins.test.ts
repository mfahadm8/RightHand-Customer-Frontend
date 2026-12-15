import { describe, expect, it } from "vitest";
import { offersByPlot } from "./publicPins";

const NOW = Date.parse("2026-12-14T10:00:00");
const card = (more: object = {}) => ({ plot: "FH-C-14", block: "Block C", size: "10 marla", deal: "sale", confirmed: "2026-12-01", ...more });
const file = (cards: object[], more: object = {}) => ({ dealers: [{ handle: "ali-estate", name: "Ali Estate", wa: "https://wa.me/920000000000", cards, ...more }] });

describe("offersByPlot (spec 0054)", () => {
  it("groups dealers by plot and keeps a demand inside its window", () => {
    const two = { dealers: [...file([card({ demand: 15_000_000, demand_until: "2026-12-20T09:00:00Z" })]).dealers,
      { handle: "noor", name: "Noor", wa: "https://wa.me/920000000001", cards: [card()] }] };
    const got = offersByPlot(two, NOW).get("FH-C-14")!;
    expect(got.map((o) => o.handle)).toEqual(["ali-estate", "noor"]);
    expect(got[0].card).toMatchObject({ plot: "FH-C-14", demand: 15_000_000, demand_until: "2026-12-20T09:00:00Z" });
  });

  it("hides a card 30 days after it was confirmed", () => {
    expect(offersByPlot(file([card({ confirmed: "2026-11-10" })]), NOW).size).toBe(0);
  });

  it("drops a bad file, dealer or card", () => {
    expect(offersByPlot(null, NOW).size).toBe(0);
    expect(offersByPlot({ dealers: "x" }, NOW).size).toBe(0);
    expect(offersByPlot(file([card()], { wa: "https://evil.example/920" }), NOW).size).toBe(0);
    expect(offersByPlot(file([card()], { handle: "../x" }), NOW).size).toBe(0);
    expect(offersByPlot(file([card({ plot: "<b>" }), card({ confirmed: "soon" })]), NOW).size).toBe(0);
  });

  it("keeps the listing code for the WhatsApp text, else the plot", () => {
    expect(offersByPlot(file([card({ code: "12" })]), NOW).get("FH-C-14")![0].card.code).toBe("12");
    expect(offersByPlot(file([card({ code: "#x y" })]), NOW).get("FH-C-14")![0].card.code).toBe("FH-C-14");
  });
});
