/**
 * Tag — a small reusable pill used across cards, detail views and the
 * activity list. `variant` selects the color treatment.
 */
export default function Tag({ variant = "neutral", children }) {
  return <span className={`tag tag-${variant}`}>{children}</span>;
}
