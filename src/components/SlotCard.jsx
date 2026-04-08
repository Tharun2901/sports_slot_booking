export default function SlotCard({ slot, onBook }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{slot.sport}</h3>
      <p>Time: {slot.time}</p>
      <button onClick={() => onBook(slot._id)}>Book</button>
    </div>
  );
}