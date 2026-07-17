import { SIZE_FILTERS } from "../data/events.js";

/**
 * SizeFilter — segmented control letting the user filter events by dog size.
 * Controlled component: parent owns `active`, we call `onChange` on click.
 */
export default function SizeFilter({ active, onChange }) {
  return (
    <div className="seg">
      {SIZE_FILTERS.map((opt) => (
        <button
          key={opt.key}
          className={`seg-opt ${active === opt.key ? "is-active" : ""}`}
          onClick={() => onChange(opt.key)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
