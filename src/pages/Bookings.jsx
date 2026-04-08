import { useEffect, useState } from "react";
import "../styles.css";
import Toast from "../components/Toast";
 
const SPORT_ICONS = {
  Cricket: "🏏", Football: "⚽", Basketball: "🏀", Tennis: "🎾",
  Badminton: "🏸", Swimming: "🏊", Volleyball: "🏐", default: "🏅"
};
 
export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [toasts, setToasts] = useState([]);
 
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);
 
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };
 
  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));
 
  const handleCancel = (id, sport) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
    addToast(`${sport} booking cancelled.`, "error");
  };
 
  return (
    <div className="container">
      <div className="page-header animate-in">
        <div className="page-header-badge">📋 Your Sessions</div>
        <h2>Booking History</h2>
        <p>Manage and review all your sport slot reservations.</p>
      </div>
 
      {bookings.length > 0 && (
        <div className="stats-bar animate-in">
          <div className="stat-card">
            <div className="stat-value">{bookings.length}</div>
            <div className="stat-label">Total Bookings</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{[...new Set(bookings.map(b => b.sport))].length}</div>
            <div className="stat-label">Sports</div>
          </div>
        </div>
      )}
 
      {bookings.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>No bookings yet</h3>
          <p>Head to the home page to browse available sport slots.</p>
        </div>
      )}
 
      <div className="cards-grid">
        {bookings.map((b) => {
          const icon = SPORT_ICONS[b.sport] || SPORT_ICONS.default;
          return (
            <div className="card animate-in" key={b.id}>
              <div className="card-sport-icon">{icon}</div>
              <h3>{b.sport}</h3>
              <div className="card-time">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                </svg>
                {b.time}
              </div>
              <div className="card-footer">
                <span className="card-status booked">Confirmed</span>
                <button className="delete" onClick={() => handleCancel(b.id, b.sport)}>
                  Cancel
                </button>
              </div>
            </div>
          );
        })}
      </div>
 
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}