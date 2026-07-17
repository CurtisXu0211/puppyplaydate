import { useState } from "react";
import NavBar from "./components/NavBar.jsx";
import Home from "./pages/Home.jsx";
import EventDetail from "./components/EventDetail.jsx";
import RegisterForm from "./components/RegisterForm.jsx";
import Confirmation from "./components/Confirmation.jsx";
import Dashboard from "./components/Dashboard.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { SEED_EVENTS } from "./data/events.js";

/**
 * App — owns all shared state and decides which view to render.
 *
 * "Backend" is mocked with localStorage (per the project spec): events and
 * registrations are persisted, so a refresh keeps the user's changes.
 */
export default function App() {
  const [events, setEvents] = useLocalStorage("pp_events", SEED_EVENTS);
  const [registrations, setRegistrations] = useLocalStorage("pp_registrations", []);

  const [view, setView] = useState("home");
  const [filterSize, setFilterSize] = useState("all");
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [justRegistered, setJustRegistered] = useState(false);

  const selectedEvent = events.find((ev) => ev.id === selectedEventId) || null;
  const eventsById = Object.fromEntries(events.map((ev) => [ev.id, ev]));

  // — navigation —
  const goHome = () => setView("home");
  const goDashboard = () => setView("dashboard");
  const openDetail = (id) => {
    setSelectedEventId(id);
    setView("detail");
  };
  const openRegister = () => {
    setJustRegistered(false);
    setView("register");
  };
  const backToDetail = () => setView("detail");

  // — modifying the data (persisted) —
  const submitRegistration = (form) => {
    const regId = "r" + Date.now();
    setRegistrations((rs) => [...rs, { id: regId, eventId: selectedEventId, ...form }]);
    setEvents((evs) =>
      evs.map((ev) => (ev.id === selectedEventId ? { ...ev, spotsLeft: Math.max(0, ev.spotsLeft - 1) } : ev))
    );
    setJustRegistered(true);
  };

  const cancelRegistration = (regId) => {
    const reg = registrations.find((r) => r.id === regId);
    setRegistrations((rs) => rs.filter((r) => r.id !== regId));
    if (reg) {
      setEvents((evs) => evs.map((ev) => (ev.id === reg.eventId ? { ...ev, spotsLeft: ev.spotsLeft + 1 } : ev)));
    }
  };

  const addComment = (eventId, name, text) => {
    const newComment = { id: "c" + Date.now(), name, text, replies: [] };
    setEvents((evs) => evs.map((ev) => (ev.id === eventId ? { ...ev, comments: [...ev.comments, newComment] } : ev)));
  };

  const addReply = (eventId, commentId, text) => {
    const newReply = { id: "cr" + Date.now(), name: "You", text };
    setEvents((evs) =>
      evs.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              comments: ev.comments.map((c) => (c.id === commentId ? { ...c, replies: [...c.replies, newReply] } : c)),
            }
          : ev
      )
    );
  };

  return (
    <>
      <NavBar view={view} dashboardCount={registrations.length} onHome={goHome} onDashboard={goDashboard} />

      {view === "home" && (
        <Home events={events} filterSize={filterSize} onFilterChange={setFilterSize} onOpenEvent={openDetail} />
      )}

      {view === "detail" && selectedEvent && (
        <EventDetail
          event={selectedEvent}
          onBack={goHome}
          onRegister={openRegister}
          onAddComment={(name, text) => addComment(selectedEvent.id, name, text)}
          onAddReply={(commentId, text) => addReply(selectedEvent.id, commentId, text)}
        />
      )}

      {view === "register" && selectedEvent && (
        <div className="container-form">
          {justRegistered ? (
            <Confirmation
              dogName={registrations[registrations.length - 1]?.dogName}
              eventTitle={selectedEvent.title}
              onBack={backToDetail}
              onDashboard={goDashboard}
            />
          ) : (
            <RegisterForm event={selectedEvent} onBack={backToDetail} onSubmit={submitRegistration} />
          )}
        </div>
      )}

      {view === "dashboard" && (
        <Dashboard
          registrations={registrations}
          eventsById={eventsById}
          onView={openDetail}
          onCancel={cancelRegistration}
          onBrowse={goHome}
        />
      )}
    </>
  );
}
