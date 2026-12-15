/** A colour swatch for the map key and the nearby list (square for the plan, round for landmarks). */
const Dot = ({ fill = "#262626", round = false }: { fill?: string; round?: boolean }) => (
  <span aria-hidden="true" className={`inline-block h-3 w-3 shrink-0 border border-neutral-300 ${round ? "rounded-full" : "rounded-sm"}`} style={{ background: fill }} />
);

export default Dot;
