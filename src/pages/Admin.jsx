import { useEffect, useState } from "react";
import "../styles.css";
import Toast from "../components/Toast";
 
const SPORTS = ["Cricket", "Football", "Basketball", "Tennis", "Badminton", "Swimming", "Volleyball", "Other"];
const SPORT_ICONS = {
  Cricket: "🏏", Football: "⚽", Basketball: "🏀", Tennis: "🎾",
  Badminton: "🏸", Swimming: "🏊", Volleyball: "🏐", Other: "🏅"
};
 
export default function Admin() {
  const [slots, setSlots] = useState([]);
  const [sport, setSport] = useState("");
  const [time, setTime] = useState("");
  const [toasts, setToasts] = useState([]);
 
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("slots")) || [];
    setSlots(data);
  }, []);
 
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };
  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));
 
  const addSlot = () => {
    if (!sport || !time) { addToast("Please fill in all fields.", "error"); return; }
    const newSlot = { id: Date.now(), sport, time };
    const updated = [...slots, newSlot];
    setSlots(updated);
    localStorage.setItem("slots", JSON.stringify(updated));
    setSport(""); setTime("");
    addToast(`${sport} slot added! ✅`);
  };
 
  const deleteSlot = (id, sportName) => {
    const updated = slots.filter((s) => s.id !== id);
    setSlots(updated);
    localStorage.setItem("slots", JSON.stringify(updated));
    // Also remove related bookings
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    localStorage.setItem("bookings", JSON.stringify(bookings.filter((b) => b.slotId !== id)));
    addToast(`${sportName} slot removed.`, "error");
  };
 
  return (
    <div className="container">
      <div className="page-header animate-in">
        <div className="page-header-badge">⚙️ Admin Panel</div>
        <h2>Manage Slots</h2>
        <p>Create and remove sport booking slots for users.</p>
      </div>
 
      <div className="admin-form animate-in">
        <h3>Add New Slot</h3>
        <div className="form-row">
          <div className="form-group">
            <label>Sport</label>
            <select value={sport} onChange={(e) => setSport(e.target.value)}>
              <option value="">Select sport…</option>
              {SPORTS.map((s) => (
                <option key={s} value={s}>{SPORT_ICONS[s]} {s}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Time Slot</label>
            <input
              type="text"
              placeholder="e.g. 6:00 AM – 7:00 AM"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>
        <div className="form-actions">
          <button onClick={addSlot}>+ Add Slot</button>
          <button className="btn-secondary" onClick={() => { setSport(""); setTime(""); }}>
            Clear
          </button>
        </div>
      </div>
 
      {slots.length > 0 && (
        <div className="stats-bar animate-in">
          <div className="stat-card">
            <div className="stat-value">{slots.length}</div>
            <div className="stat-label">Active Slots</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{[...new Set(slots.map(s => s.sport))].length}</div>
            <div className="stat-label">Sports</div>
          </div>
        </div>
      )}
 
      {slots.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🗂️</div>
          <h3>No slots yet</h3>
          <p>Use the form above to add your first sport slot.</p>
        </div>
      )}
 
      <div className="cards-grid">
        {slots.map((s) => {
          const icon = SPORT_ICONS[s.sport] || "🏅";
          return (
            <div className="card animate-in" key={s.id}>
              <div className="card-sport-icon">{icon}</div>
              <h3>{s.sport}</h3>
              <div className="card-time">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                </svg>
                {s.time}
              </div>
              <div className="card-footer">
                <span className="card-status">Active</span>
                <button className="delete" onClick={() => deleteSlot(s.id, s.sport)}>Delete</button>
              </div>
            </div>
          );
        })}
      </div>
 
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
