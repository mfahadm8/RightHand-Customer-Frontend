import { Rotate3d } from "lucide-react";

interface TourSlotProps {
  /** Link to the listing's 360 tour; null hides the slot. */
  href: string | null;
  label: string;
  onOpen?: () => void;
}

/** Placeholder for the 360 tour entry (spec 0002). Renders nothing until a listing has a tour. */
const TourSlot = ({ href, label, onOpen }: TourSlotProps) => {
  if (!href) return null;
  return (
    <a
      href={href}
      onClick={onOpen}
      data-testid="tour-slot"
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-regular text-neutral-900 shadow-sm transition-all duration-200 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-800"
    >
      <Rotate3d aria-hidden="true" className="h-4 w-4 shrink-0 text-neutral-800" />
      {label}
    </a>
  );
};

export default TourSlot;
