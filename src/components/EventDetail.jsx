import Tag from "./Tag.jsx";
import ProgressBar from "./ProgressBar.jsx";
import CountdownBadge from "./CountdownBadge.jsx";
import CommentThread from "./CommentThread.jsx";
import { formatDate, pctFilled } from "../data/utils.js";

/**
 * EventDetail — full details for one event: photo, meta, activities, a live
 * countdown, capacity bar, a register button, and the comment thread.
 * Composes several smaller components.
 */
export default function EventDetail({ event, onBack, onRegister, onAddComment, onAddReply }) {
  const full = event.spotsLeft <= 0;

  return (
    <div className="container-narrow">
      <button className="btn btn-ghost" style={{ paddingLeft: 0, marginBottom: "var(--space-4)" }} onClick={onBack}>
        ← Back to events
      </button>

      <div className="plate event-plate" style={{ height: 220, margin: "0 0 var(--space-6)" }}>
        <span>park photo</span>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "var(--space-4)", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ marginBottom: "var(--space-1)" }}>{event.title}</h1>
          <p className="text-muted" style={{ margin: 0 }}>
            {formatDate(event.date)} · {event.time} · {event.park}
          </p>
        </div>
        <CountdownBadge date={event.date} time={event.time} />
      </div>

      <div style={{ display: "flex", gap: "var(--space-2)", margin: "var(--space-4) 0" }}>
        <Tag variant="outline">{event.sizeLabel}</Tag>
        <Tag variant="neutral">Max {event.maxDogs} dogs</Tag>
      </div>

      <p style={{ fontSize: 15, lineHeight: 1.65 }}>{event.description}</p>

      <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginBottom: "var(--space-6)" }}>
        {event.activities.map((act) => (
          <Tag key={act} variant="outline">
            {act}
          </Tag>
        ))}
      </div>

      <hr className="hr" />

      <div className="card" style={{ margin: "var(--space-6) 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
          <span>
            {event.spotsLeft} of {event.maxDogs} spots open
          </span>
        </div>
        <ProgressBar percent={pctFilled(event)} />
        <button className="btn btn-primary btn-block" onClick={onRegister} disabled={full}>
          {full ? "This playdate is full" : "Register for this playdate"}
        </button>
      </div>

      <CommentThread comments={event.comments} onAddComment={onAddComment} onAddReply={onAddReply} />
    </div>
  );
}
