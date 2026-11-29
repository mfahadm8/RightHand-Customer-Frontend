/**
 * Photo Sphere Viewer wrapper. Imported only with import(), so the viewer and three.js
 * stay out of the page's first download and load when the buyer opens a room.
 */
import { Viewer } from "@photo-sphere-viewer/core";
import { MarkersPlugin } from "@photo-sphere-viewer/markers-plugin";
import { VideoPlugin } from "@photo-sphere-viewer/video-plugin";
import { EquirectangularVideoAdapter } from "@photo-sphere-viewer/equirectangular-video-adapter";
import "@photo-sphere-viewer/core/index.css";
import "@photo-sphere-viewer/markers-plugin/index.css";
import "@photo-sphere-viewer/video-plugin/index.css";
import type { Room, Spot } from "./tourData";

export interface SphereOptions {
  container: HTMLElement;
  room: Room;
  mode: "photo" | "video";
  facing: Spot;
  doorLabel: (to: string) => string;
  onDoor: (to: string) => void;
  onReady: () => void;
}

export function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const doorHtml = (label: string) => {
  const span = document.createElement("span");
  span.className = "tour-door";
  span.textContent = label;
  return span.outerHTML;
};

/** Opens one room. Returns a function that tears the viewer down. */
export function openSphere(o: SphereOptions): () => void {
  const { room, mode } = o;
  const common = { container: o.container, defaultZoomLvl: 0, touchmoveTwoFingers: false, mousewheelCtrlKey: false, loadingTxt: "" };
  const markers: [typeof MarkersPlugin, object] = [MarkersPlugin, {}];
  const video = mode === "video" && room.video;
  const viewer = video
    ? new Viewer({
        ...common,
        adapter: EquirectangularVideoAdapter.withConfig({ autoplay: true, muted: true }),
        panorama: { source: room.video },
        plugins: [[VideoPlugin, { progressbar: true }], markers],
        navbar: ["videoPlay", "videoVolume", "videoTime", "zoom", "fullscreen"],
      })
    : new Viewer({ ...common, panorama: room.photoPreview ?? room.photo, plugins: [markers], navbar: ["zoom", "fullscreen"] });

  const mp = viewer.getPlugin<MarkersPlugin>(MarkersPlugin);
  mp.addEventListener("select-marker", ({ marker }) => {
    const to = (marker.data as { to?: string } | undefined)?.to;
    if (to) o.onDoor(to);
  });
  viewer.addEventListener("ready", () => {
    o.onReady();
    viewer.rotate(o.facing);
    mp.setMarkers(room.links.map((l, i) => ({
      id: `door-${i}`, position: { yaw: l.yaw, pitch: l.pitch }, html: doorHtml(o.doorLabel(l.to)),
      anchor: "center center", data: { to: l.to },
    })));
    // 3G: the small preview shows first; swap to the full photo once it has downloaded.
    if (!video && room.photoPreview && room.photo) {
      const full = new Image();
      full.onload = () => viewer.setPanorama(room.photo!, { transition: false, showLoader: false, position: viewer.getPosition() });
      full.src = room.photo;
    }
  }, { once: true });
  return () => viewer.destroy();
}
