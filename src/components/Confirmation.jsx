/**
 * Confirmation — shown after a successful registration.
 */
export default function Confirmation({ dogName, eventTitle, onBack, onDashboard }) {
  return (
    <div className="card elev-sm" style={{ padding: "var(--space-8)", textAlign: "center" }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          border: "1.5px solid var(--color-accent)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto var(--space-4)",
        }}
      >
        <div
          style={{
            width: 22,
            height: 12,
            borderLeft: "2px solid var(--color-accent)",
            borderBottom: "2px solid var(--color-accent)",
            transform: "rotate(-45deg) translate(2px,-2px)",
          }}
        />
      </div>
      <h2 style={{ marginBottom: "var(--space-2)" }}>You're all set!</h2>
      <p className="text-muted" style={{ marginBottom: "var(--space-6)" }}>
        {dogName} is registered for {eventTitle}.
      </p>
      <div style={{ display: "flex", gap: "var(--space-2)", justifyContent: "center" }}>
        <button className="btn btn-secondary" onClick={onBack}>
          Back to event
        </button>
        <button className="btn btn-primary" onClick={onDashboard}>
          View My Playdates
        </button>
      </div>
    </div>
  );
}
