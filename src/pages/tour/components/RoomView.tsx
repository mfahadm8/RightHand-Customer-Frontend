import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { tourStrings as t } from "@/content/tour/strings.en";
import { facingFor, type Room, type Tour } from "../tourData";

interface RoomViewProps {
  tour: Tour;
  room: Room;
  cameFrom?: string;
  onRoom: (id: string) => void;
  onBack: () => void;
}

const barBtn = "min-h-[44px] rounded-md bg-neutral-800/80 px-3 text-sm font-medium text-white backdrop-blur";

/** One room in 360. Loads the viewer on first use and falls back to a flat photo or plain video. */
const RoomView = ({ tour, room, cameFrom, onRoom, onBack }: RoomViewProps) => {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"photo" | "video">(room.photo ? "photo" : "video");
  const [flat, setFlat] = useState(false);

  useEffect(() => setMode(room.photo ? "photo" : "video"), [room.id, room.photo]);

  useEffect(() => {
    let close: (() => void) | undefined;
    let cancelled = false;
    import("../sphereViewer")
      .then((m) => {
        if (cancelled || !box.current) return;
        if (!m.webglAvailable()) throw new Error("no WebGL");
        close = m.openSphere({
          container: box.current, room, mode, facing: facingFor(room, cameFrom), onDoor: onRoom,
          doorLabel: (to) => tour.rooms.find((r) => r.id === to)?.name ?? to,
        });
        setFlat(false);
      })
      .catch(() => !cancelled && setFlat(true));
    return () => { cancelled = true; close?.(); };
  }, [tour, room, mode, cameFrom, onRoom]);

  return (
    <div className="relative h-[75vh] min-h-[360px] overflow-hidden rounded-xl bg-black">
      {flat ? (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-4 pt-16 text-center text-white">
          {mode === "video" && room.video
            ? <video src={room.video} controls muted playsInline className="max-h-[80%] w-full" />
            : <img src={room.photo} alt={room.name} className="max-h-[80%] w-full object-cover" />}
          <p className="text-sm text-neutral-200">{t.flatFallback}</p>
        </div>
      ) : (
        <div ref={box} className="absolute inset-0" />
      )}
      <div className="pointer-events-none absolute inset-x-2 top-2 z-20 flex flex-wrap items-center gap-2">
        <button type="button" className={cn(barBtn, "pointer-events-auto")} onClick={onBack}>← {t.back}</button>
        <h2 className="text-lg font-semibold text-white [text-shadow:0_1px_4px_rgba(0,0,0,.6)]">{room.name}</h2>
        {room.photo && room.video && (
          <span className="pointer-events-auto ml-auto flex gap-1">
            {(["photo", "video"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}
                className={cn(barBtn, mode === m && "bg-white text-neutral-900")}>{t[m]}</button>
            ))}
          </span>
        )}
      </div>
    </div>
  );
};

export default RoomView;
