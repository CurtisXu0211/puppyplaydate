import SizeFilter from "../components/SizeFilter.jsx";
import EventCard from "../components/EventCard.jsx";

/**
 * Home — the landing page: intro, size filter, and a responsive grid of
 * event cards. Filtering is a controlled interaction owned by App.
 */
export default function Home({ events, filterSize, onFilterChange, onOpenEvent }) {
  const filtered =
    filterSize === "all" ? events : events.filter((ev) => ev.size === filterSize || ev.size === "all");

  return (
    <div className="container">
      <h1 style={{ marginBottom: "var(--space-1)" }}>Find your dog's next playdate</h1>
      <p className="text-muted" style={{ maxWidth: 520, marginBottom: "var(--space-6)" }}>
        Browse upcoming meetups around Madison, organized by date, park and dog size.
      </p>

      <div style={{ marginBottom: "var(--space-6)", width: "fit-content" }}>
        <SizeFilter active={filterSize} onChange={onFilterChange} />
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted">No events match this size yet — try another filter.</p>
      ) : (
        <div className="event-grid">
          {filtered.map((ev) => (
            <EventCard key={ev.id} event={ev} onOpen={() => onOpenEvent(ev.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
