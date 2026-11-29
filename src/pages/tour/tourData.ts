/** tour.json: the format written by the virtual tour kit (tools/prepare.py and its Place pins editor). */

export interface Spot { yaw: number; pitch: number }
export interface DoorLink extends Spot { to: string }
export interface Floor { id: string; name: string; overview: string }
export interface Room {
  id: string;
  name: string;
  floor: string;
  pin: { x: number; y: number };
  photo?: string;
  photoPreview?: string;
  video?: string;
  view?: Spot;
  links: DoorLink[];
}
export interface Tour { title: string; floors: Floor[]; rooms: Room[]; start?: string }

const CODE = /^[A-Za-z0-9-]{1,32}$/;

/** A listing code is used to build a file path, so only plain codes are accepted. */
export const isValidCode = (code: string | undefined): code is string => !!code && CODE.test(code);

export const tourFolder = (base: string, code: string) => `${base.replace(/\/+$/, "")}/tours/${code}/`;

/** Paths in tour.json are relative to the tour's folder; absolute URLs and parent paths are refused. */
export function assetUrl(folder: string, path: string | undefined): string | undefined {
  if (!path || /^[a-z]+:|^\/|(^|\/)\.\.(\/|$)/i.test(path)) return undefined;
  return folder + path.split("/").map(encodeURIComponent).join("/");
}

const num = (v: unknown): number | undefined => (typeof v === "number" && Number.isFinite(v) ? v : undefined);
const str = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v : undefined);
const spot = (v: unknown): Spot | undefined => {
  const o = v as Record<string, unknown> | undefined;
  const yaw = num(o?.yaw), pitch = num(o?.pitch);
  return yaw === undefined || pitch === undefined ? undefined : { yaw, pitch };
};

/** Turns untrusted JSON into a Tour, dropping anything malformed. Throws if nothing usable is left. */
export function parseTour(raw: unknown, folder: string): Tour {
  const t = (raw ?? {}) as Record<string, unknown>;
  const rawFloors = Array.isArray(t.floors) && t.floors.length ? t.floors : [{ id: "main", name: "", overview: t.overview }];
  const floors: Floor[] = [];
  for (const f of rawFloors as Record<string, unknown>[]) {
    const id = str(f?.id), overview = assetUrl(folder, str(f?.overview));
    if (id && overview) floors.push({ id, name: str(f.name) ?? "", overview });
  }
  if (!floors.length) throw new Error("tour.json has no overview image");

  const rooms: Room[] = [];
  for (const r of (Array.isArray(t.rooms) ? t.rooms : []) as Record<string, unknown>[]) {
    const id = str(r?.id), pin = r?.pin as Record<string, unknown> | undefined;
    const x = num(pin?.x), y = num(pin?.y);
    const photo = assetUrl(folder, str(r?.photo)), video = assetUrl(folder, str(r?.video));
    if (!id || x === undefined || y === undefined || (!photo && !video)) continue;
    const floor = floors.some((f) => f.id === r.floor) ? (r.floor as string) : floors[0].id;
    const links = (Array.isArray(r.links) ? r.links : [])
      .map((l: Record<string, unknown>) => ({ to: str(l?.to), ...spot(l) }))
      .filter((l): l is DoorLink => !!l.to && l.yaw !== undefined);
    rooms.push({
      id, name: str(r.name) ?? id, floor, pin: { x, y }, photo, video, links,
      photoPreview: photo && assetUrl(folder, str(r.photo_preview)), view: spot(r.view),
    });
  }
  if (!rooms.length) throw new Error("tour.json has no rooms");
  const ids = new Set(rooms.map((r) => r.id));
  for (const r of rooms) r.links = r.links.filter((l) => ids.has(l.to) && l.to !== r.id);
  const start = str(t.start);
  return { title: str(t.title) ?? "", floors, rooms, start: start && ids.has(start) ? start : undefined };
}

/** Through a door, face away from the door you came in by; otherwise use the room's start view. */
export function facingFor(room: Room, cameFrom: string | undefined): Spot {
  const back = cameFrom && room.links.find((l) => l.to === cameFrom);
  if (back) return { yaw: back.yaw + Math.PI, pitch: 0 };
  return room.view ?? { yaw: 0, pitch: 0 };
}
