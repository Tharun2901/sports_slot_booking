import { Link, useLocation } from "react-router-dom";
 
export default function Navbar() {
  const { pathname } = useLocation();
 
  return (
    <nav>
      <Link to="/" className="nav-brand">
        <div className="nav-brand-icon">🏟️</div>
        <span className="nav-brand-text">SPORT<span>SLOT</span></span>
      </Link>
      <div className="nav-links">
        <Link to="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/bookings" className={pathname === "/bookings" ? "active" : ""}>My Bookings</Link>
        <Link to="/admin" className={pathname === "/admin" ? "active" : ""}>Admin</Link>
      </div>
    </nav>
  );
}