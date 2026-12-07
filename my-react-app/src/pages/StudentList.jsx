import { useState } from "react";
import { Link } from "react-router-dom";
import { getStudents, saveStudents } from "../utils/storage";

export default function StudentList() {
  const [students, setStudents] = useState(getStudents);

  const handleDelete = (id) => {
    if (!window.confirm("Delete this student?")) return;
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    saveStudents(updated);
  };

  return (
    <div className="container mt-5">
      <h1>Student List</h1>
      <Link to="/add" className="btn btn-primary my-3">Add Student</Link>

      {students.length === 0 && <p>No students found.</p>}

      <div className="row g-3">
        {students.map((s) => (
          <div className="col-md-3" key={s.id}>
            <div className="card p-3 shadow-sm">
              <h4 className="text-primary">{s.name}</h4>
              <p>Age: {s.age}</p>
              <p>Department: {s.department}</p>
              <div>
                <button
                  className="btn btn-danger me-2"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
                <Link to={`/edit/${s.id}`} className="btn btn-secondary">
                  Edit
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}