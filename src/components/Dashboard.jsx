import { formatDate } from "../data/utils.js";

/**
 * Dashboard — the owner's "My Playdates" page. Lists every event they've
 * registered for, with the option to view or cancel each one.
 */
export default function Dashboard({ registrations, eventsById, onView, onCancel, onBrowse }) {
  return (
    <div className="container-narrow" style={{ maxWidth: 820 }}>
      <h1 style={{ marginBottom: "var(--space-6)" }}>My Playdates</h1>

      {registrations.length === 0 ? (
        <div className="card" style={{ padding: "var(--space-8)", textAlign: "center" }}>
          <div className="text-muted" style={{ marginBottom: "var(--space-4)" }}>
            No playdates yet — go find one your pup will love.
          </div>
          <button className="btn btn-primary" style={{ alignSelf: "center" }} onClick={onBrowse}>
            Browse events
          </button>
        </div>
      ) : (
        <div className="stack" style={{ gap: "var(--space-3)" }}>
          {registrations.map((reg) => {
            const event = eventsById[reg.eventId];
            if (!event) return null;
            return (
              <div
                key={reg.id}
                className="card"
                style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}
              >
                <div>
                  <div className="card-title">{event.title}</div>
                  <div className="card-meta">
                    {formatDate(event.date)} · {event.time} · {event.park}
                  </div>
                  <div style={{ fontSize: 13, marginTop: "var(--space-1)" }}>
                    {reg.dogName} ({reg.breed})
                  </div>
                </div>
                <div style={{ display: "flex", gap: "var(--space-2)" }}>
                  <button className="btn btn-secondary" onClick={() => onView(reg.eventId)}>
                    View event
                  </button>
                  <button className="btn btn-secondary" onClick={() => onCancel(reg.id)}>
                    Cancel
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
