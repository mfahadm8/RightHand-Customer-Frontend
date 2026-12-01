import StatusChip from "@/components/shared/StatusChip";
import type { Availability } from "@/api/publicListing";

interface AvailabilityChipProps {
  availability: Availability;
  label: string;
}

/**
 * The page's availability signal. Gone and unconfirmed use the shared StatusChip ("error",
 * "warning": dark text, readable). "Available" keeps the StatusChip markup and green dot but
 * uses dark neutral-800 text on the green-10 tint, because the shared "success" variant
 * (#82c441 text) is about 1.8:1 contrast (see docs/decisions.md, 2026-12-01).
 */
const AvailabilityChip = ({ availability, label }: AvailabilityChipProps) => {
  if (availability === "gone") return <StatusChip status="error" label={label} />;
  if (availability === "unconfirmed") return <StatusChip status="warning" label={label} />;
  return (
    <div className="bg-status-green-10 rounded-sm px-2 py-1 flex items-center gap-1.5 w-fit">
      <div aria-hidden="true" className="bg-secondary-700 rounded-full w-2 h-2 flex-shrink-0" />
      <span className="body-xs text-neutral-800 whitespace-nowrap">{label}</span>
    </div>
  );
};

export default AvailabilityChip;
