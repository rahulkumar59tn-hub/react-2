import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active fw-bold" : "");

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Student App</Link>
      <div className="navbar-nav">
        <NavLink className={linkClass} to="/" end>Home</NavLink>
        <NavLink className={linkClass} to="/students">Students</NavLink>
        <NavLink className={linkClass} to="/add">Add Student</NavLink>
      </div>
    </nav>
  );
}