import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { tourStrings as t } from "@/content/tour/strings.en";
import { TOURS_BASE_URL } from "@/config/site";
import { isValidCode, parseTour, tourFolder, type Tour } from "./tourData";
import TourOverview from "./components/TourOverview";
import RoomView from "./components/RoomView";
import "./tour.css";

type Load = { state: "loading" } | { state: "missing" } | { state: "ready"; tour: Tour };

/** Public tour for one listing: /l/<code>/tour. Static files only, no login. */
const TourPage = () => {
  const { code } = useParams();
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [floorId, setFloorId] = useState("");
  const [current, setCurrent] = useState<string>();
  const [cameFrom, setCameFrom] = useState<string>();

  useEffect(() => {
    if (!isValidCode(code)) return setLoad({ state: "missing" });
    const folder = tourFolder(TOURS_BASE_URL, code);
    let live = true;
    fetch(folder + "tour.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((raw) => {
        if (!live) return;
        const tour = parseTour(raw, folder);
        const start = tour.rooms.find((r) => r.id === tour.start);
        setFloorId(start?.floor ?? tour.floors[0].id);
        setCurrent(start?.id);
        setLoad({ state: "ready", tour });
      })
      .catch(() => live && setLoad({ state: "missing" }));
    return () => { live = false; };
  }, [code]);

  const tour = load.state === "ready" ? load.tour : undefined;
  const openRoom = useCallback((id: string) => {
    const room = tour?.rooms.find((r) => r.id === id);
    if (!room) return;
    setCurrent((prev) => { setCameFrom(prev); return id; });
    setFloorId(room.floor);
  }, [tour]);

  useEffect(() => { if (tour?.title) document.title = tour.title; }, [tour]);

  if (load.state === "loading") return <p className="app-layout py-10 text-neutral-600">{t.loading}</p>;
  if (load.state === "missing" || !tour) {
    return (
      <main className="app-layout py-10">
        <div className="mx-auto max-w-[560px] rounded-xl bg-white p-5 shadow-sm">
          <h1 className="h4 mb-2">{t.unavailableTitle}</h1>
          <p className="text-neutral-700">{t.unavailableBody}</p>
        </div>
      </main>
    );
  }

  const room = tour.rooms.find((r) => r.id === current);
  return (
    <main className="app-layout space-y-3 py-4">
      <header>
        <h1 className="h4">{tour.title || t.defaultTitle}</h1>
        {!room && <p className="text-sm text-neutral-600">{t.hint}</p>}
      </header>
      {room
        ? <RoomView tour={tour} room={room} cameFrom={cameFrom} onRoom={openRoom} onBack={() => { setCurrent(undefined); setCameFrom(undefined); }} />
        : <TourOverview tour={tour} floorId={floorId} onFloor={setFloorId} onRoom={openRoom} />}
    </main>
  );
};

export default TourPage;
