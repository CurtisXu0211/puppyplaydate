/**
 * NavBar — top navigation. Highlights the active view and shows a live count
 * of the owner's registered playdates.
 */
export default function NavBar({ view, dashboardCount, onHome, onDashboard }) {
  const onEventsView = view === "home" || view === "detail" || view === "register";
  return (
    <nav className="nav">
      <span className="nav-brand" onClick={onHome}>
        Puppy Playdate Meetup
      </span>
      <button className={`nav-link ${onEventsView ? "is-active" : ""}`} onClick={onHome}>
        Browse Events
      </button>
      <button className={`nav-link ${view === "dashboard" ? "is-active" : ""}`} onClick={onDashboard}>
        My Playdates ({dashboardCount})
      </button>
    </nav>
  );
}
