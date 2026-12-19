/** Lucide's search, chevron-left and chevron-down (ISC, lucide-react 0.552), drawn here so a
 * society map's first load needs no icon runtime (spec 0053 size budget). Same look as `lucide-react`. */
const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const SearchIcon = ({ className }: { className: string }) => (
  <svg {...svg} className={className}><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
);
export const ChevronLeftIcon = ({ className }: { className: string }) => <svg {...svg} className={className}><path d="m15 18-6-6 6-6" /></svg>;
export const ChevronDownIcon = ({ className }: { className: string }) => <svg {...svg} className={className}><path d="m6 9 6 6 6-6" /></svg>;
export const MenuIcon = ({ className }: { className: string }) => <svg {...svg} className={className}><path d="M4 6h16M4 12h16M4 18h16" /></svg>;
export const PlusIcon = ({ className }: { className: string }) => <svg {...svg} className={className}><path d="M12 5v14M5 12h14" /></svg>;
