import { useEffect, useState } from "react";
import "../styles.css";
import Toast from "../components/Toast";
 
const SPORT_ICONS = {
  Cricket: "🏏", Football: "⚽", Basketball: "🏀", Tennis: "🎾",
  Badminton: "🏸", Swimming: "🏊", Volleyball: "🏐", default: "🏅"
};
 
export default function Home() {
  const [slots, setSlots] = useState([]);
  const [search, setSearch] = useState("");
  const [toasts, setToasts] = useState([]);
 
  useEffect(() => {
    const savedSlots = JSON.parse(localStorage.getItem("slots")) || [];
    setSlots(savedSlots);
  }, []);
 
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };
 
  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));
 
  const handleBook = (slot) => {
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const alreadyBooked = bookings.some((b) => b.slotId === slot.id);
    if (alreadyBooked) {
      addToast("You already booked this slot!", "error");
      return;
    }
    const newBooking = { ...slot, slotId: slot.id, id: Date.now() };
    localStorage.setItem("bookings", JSON.stringify([...bookings, newBooking]));
    addToast(`${slot.sport} slot booked successfully! 🎉`);
  };
 
  const filtered = slots.filter((s) =>
    s.sport.toLowerCase().includes(search.toLowerCase()) ||
    s.time.toLowerCase().includes(search.toLowerCase())
  );
 
  const bookedIds = (JSON.parse(localStorage.getItem("bookings")) || []).map((b) => b.slotId);
 
  return (
    <div className="container">
      <div className="page-header animate-in">
        <div className="page-header-badge">🟢 Live Slots</div>
        <h2>Available Slots</h2>
        <p>Find and book your favourite sport sessions. Real-time availability.</p>
      </div>
 
      {slots.length > 0 && (
        <div className="stats-bar animate-in">
          <div className="stat-card">
            <div className="stat-value">{slots.length}</div>
            <div className="stat-label">Total Slots</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{slots.length - bookedIds.filter(id => slots.find(s => s.id === id)).length}</div>
            <div className="stat-label">Available</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{[...new Set(slots.map(s => s.sport))].length}</div>
            <div className="stat-label">Sports</div>
          </div>
        </div>
      )}
 
      {slots.length > 3 && (
        <div className="search-bar animate-in">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search by sport or time..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}
 
      {filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🏟️</div>
          <h3>{search ? "No matches found" : "No slots available"}</h3>
          <p>{search ? "Try a different search term." : "Check back later or ask an admin to add slots."}</p>
        </div>
      )}
 
      <div className="cards-grid">
        {filtered.map((slot) => {
          const isBooked = bookedIds.includes(slot.id);
          const icon = SPORT_ICONS[slot.sport] || SPORT_ICONS.default;
          return (
            <div className="card animate-in" key={slot.id}>
              <div className="card-sport-icon">{icon}</div>
              <h3>{slot.sport}</h3>
              <div className="card-time">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                </svg>
                {slot.time}
              </div>
              <div className="card-footer">
                <span className={`card-status ${isBooked ? "booked" : ""}`}>
                  {isBooked ? "Booked" : "Available"}
                </span>
                {!isBooked && (
                  <button onClick={() => handleBook(slot)}>Book Now</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
 
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}