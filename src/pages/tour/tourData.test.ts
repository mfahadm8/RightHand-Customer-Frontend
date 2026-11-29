import { describe, expect, it } from "vitest";
import { assetUrl, facingFor, isValidCode, parseTour, tourFolder } from "./tourData";

const F = tourFolder("https://cdn.example", "A12");
const room = (id: string, extra: object = {}) => ({ id, name: id, pin: { x: 10, y: 20 }, photo: `panos/${id}.jpg`, ...extra });

describe("isValidCode", () => {
  it("accepts plain listing codes", () => {
    expect(isValidCode("12")).toBe(true);
    expect(isValidCode("dha-p6-12")).toBe(true);
  });
  it("refuses anything that could change the path", () => {
    for (const c of [undefined, "", "../x", "a/b", "a.b", "x".repeat(33), "a%2Fb"]) expect(isValidCode(c)).toBe(false);
  });
});

describe("assetUrl", () => {
  it("resolves paths inside the tour folder", () => {
    expect(F).toBe("https://cdn.example/tours/A12/");
    expect(assetUrl(F, "panos/Living room.jpg")).toBe("https://cdn.example/tours/A12/panos/Living%20room.jpg");
  });
  it("refuses absolute URLs and parent paths", () => {
    for (const p of ["https://evil.example/x.jpg", "/x.jpg", "../x.jpg", "a/../../x.jpg", "javascript:alert(1)"]) {
      expect(assetUrl(F, p)).toBeUndefined();
    }
  });
});

describe("parseTour", () => {
  it("reads a single-overview tour as one floor", () => {
    const t = parseTour({ title: "House", overview: "overview.png", rooms: [room("hall")] }, F);
    expect(t.floors).toEqual([{ id: "main", name: "", overview: F + "overview.png" }]);
    expect(t.rooms[0]).toMatchObject({ floor: "main", photo: F + "panos/hall.jpg" });
  });
  it("keeps floors and puts rooms on an unknown floor onto the first one", () => {
    const t = parseTour({
      floors: [{ id: "g", name: "Ground", overview: "g.png" }, { id: "u", name: "Upper", overview: "u.png" }],
      rooms: [room("a", { floor: "u" }), room("b", { floor: "roof" })],
    }, F);
    expect(t.rooms.map((r) => r.floor)).toEqual(["u", "g"]);
  });
  it("drops rooms without media or a pin, and links to missing rooms", () => {
    const t = parseTour({
      overview: "o.png",
      rooms: [
        room("a", { links: [{ to: "b", yaw: 1, pitch: 0 }, { to: "ghost", yaw: 1, pitch: 0 }, { to: "b", yaw: "x" }] }),
        room("b"), { id: "nomedia", pin: { x: 1, y: 1 } }, { id: "nopin", photo: "p.jpg" },
      ],
    }, F);
    expect(t.rooms.map((r) => r.id)).toEqual(["a", "b"]);
    expect(t.rooms[0].links).toEqual([{ to: "b", yaw: 1, pitch: 0 }]);
  });
  it("reads the small preview photo", () => {
    const t = parseTour({ overview: "o.png", rooms: [room("a", { photo_preview: "panos/a-small.jpg" })] }, F);
    expect(t.rooms[0].photoPreview).toBe(F + "panos/a-small.jpg");
  });
  it("throws when there is nothing to show", () => {
    expect(() => parseTour(null, F)).toThrow();
    expect(() => parseTour({ overview: "o.png", rooms: [] }, F)).toThrow();
  });
  it("only keeps a start room that exists", () => {
    expect(parseTour({ overview: "o.png", start: "zzz", rooms: [room("a")] }, F).start).toBeUndefined();
    expect(parseTour({ overview: "o.png", start: "a", rooms: [room("a")] }, F).start).toBe("a");
  });
});

describe("facingFor", () => {
  const r = parseTour({ overview: "o.png", rooms: [room("a", { view: { yaw: 0.5, pitch: 0.1 }, links: [{ to: "b", yaw: 1, pitch: -0.2 }] }), room("b")] }, F).rooms[0];
  it("faces away from the door you came through", () => expect(facingFor(r, "b")).toEqual({ yaw: 1 + Math.PI, pitch: 0 }));
  it("uses the start view from the overview", () => expect(facingFor(r, undefined)).toEqual({ yaw: 0.5, pitch: 0.1 }));
});
