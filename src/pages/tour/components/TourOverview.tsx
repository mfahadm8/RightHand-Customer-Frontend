import { useState } from "react";
import { cn } from "@/utils/cn";
import { tourStrings as t } from "@/content/tour/strings.en";
import type { Tour } from "../tourData";

interface TourOverviewProps {
  tour: Tour;
  floorId: string;
  onFloor: (id: string) => void;
  onRoom: (id: string) => void;
}

const chip = "min-h-[44px] rounded-full border border-neutral-200 bg-white px-4 text-sm text-neutral-800 hover:border-primary-500";

/** The plan of one floor with a pin per room, a floor switcher and a row of room buttons. */
const TourOverview = ({ tour, floorId, onFloor, onRoom }: TourOverviewProps) => {
  const floor = tour.floors.find((f) => f.id === floorId) ?? tour.floors[0];
  const rooms = tour.rooms.filter((r) => r.floor === floor.id);
  const [ratio, setRatio] = useState(1.5);

  return (
    <div className="space-y-4">
      {tour.floors.length > 1 && (
        <nav aria-label={t.floors} className="flex flex-wrap gap-2">
          {tour.floors.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === floor.id} onClick={() => onFloor(f.id)}
              className={cn(chip, f.id === floor.id && "border-neutral-800 bg-neutral-800 text-white")}>
              {f.name || f.id}
            </button>
          ))}
        </nav>
      )}

      <div className="rounded-xl bg-white p-3 shadow-sm">
        <div className="relative mx-auto w-full" style={{ aspectRatio: ratio, maxHeight: "70vh", maxWidth: `calc(70vh * ${ratio})` }}>
          <img src={floor.overview} alt={t.overviewAlt(floor.name)} className="block h-full w-full select-none"
            onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight || 1.5)} />
          {rooms.map((r) => (
            <button key={r.id} type="button" aria-label={t.openRoom(r.name)} onClick={() => onRoom(r.id)}
              className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              style={{ left: `${r.pin.x}%`, top: `${r.pin.y}%` }}>
              <span className="block h-6 w-6 rounded-full border-[3px] border-white bg-primary-500 shadow-md" />
              <span className="pointer-events-none absolute top-full whitespace-nowrap rounded bg-neutral-800 px-2 py-0.5 text-xs font-semibold text-white">
                {r.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <nav aria-label={t.rooms} className="flex flex-wrap gap-2">
        {tour.rooms.map((r) => (
          <button key={r.id} type="button" className={chip} onClick={() => onRoom(r.id)}>
            {r.name}
            {r.video && <span className="ml-1 text-xs uppercase tracking-wide text-neutral-500">{t.video_tag}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default TourOverview;
