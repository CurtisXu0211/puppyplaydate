import Tag from "./Tag.jsx";
import { formatDate, badgeInfo } from "../data/utils.js";

/**
 * EventCard — one event in the home grid. Clicking opens the detail view.
 */
export default function EventCard({ event, onOpen }) {
  const badge = badgeInfo(event);
  return (
    <div className="card elev-sm" style={{ cursor: "pointer", padding: 0, overflow: "hidden" }} onClick={onOpen}>
      <div className="event-plate" style={{ height: 130 }}>
        <span>event photo</span>
      </div>
      <div style={{ padding: "var(--space-3)", display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
        <div className="card-kicker">{event.sizeLabel}</div>
        <div className="card-title">{event.title}</div>
        <div className="card-meta">
          {formatDate(event.date)} · {event.time} · {event.park}
        </div>
        <div className="row-between" style={{ marginTop: "var(--space-2)" }}>
          <Tag variant={badge.urgent ? "accent" : "neutral"}>{badge.label}</Tag>
          <span className="text-muted" style={{ fontSize: 12 }}>
            {event.spotsLeft}/{event.maxDogs} spots
          </span>
        </div>
      </div>
    </div>
  );
}
