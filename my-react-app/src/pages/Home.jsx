import { Link } from "react-router-dom";
import { getStudents } from "../utils/storage";

export default function Home() {
  const total = getStudents().length;

  return (
    <div className="container mt-5 text-center">
      <h1>Student Management</h1>
      <p className="lead">Manage your students easily.</p>
      <p>Total students: <strong>{total}</strong></p>
      <Link to="/students" className="btn btn-primary me-2">View Students</Link>
      <Link to="/add" className="btn btn-outline-primary">Add Student</Link>
    </div>
  );
}