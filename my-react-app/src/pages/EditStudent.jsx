import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getStudents, saveStudents } from "../utils/storage";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const students = getStudents();
  const [form, setForm] = useState(
    () => students.find((s) => s.id === Number(id)) || null
  );

  if (!form) {
    return (
      <div className="container mt-4">
        <p>Student not found.</p>
        <Link to="/students" className="btn btn-secondary">Back to list</Link>
      </div>
    );
  }

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = students.map((s) =>
      s.id === Number(id)
        ? {
            ...s,
            name: form.name.trim(),
            age: Number(form.age),
            department: form.department.trim(),
          }
        : s
    );
    saveStudents(updated);
    navigate("/students");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 420 }}>
      <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
        <h2>Edit Student</h2>

        <label className="mt-3">Student Name</label>
        <input
          className="form-control"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label className="mt-3">Age</label>
        <input
          className="form-control"
          type="number"
          name="age"
          min="1"
          max="100"
          value={form.age}
          onChange={handleChange}
          required
        />

        <label className="mt-3">Department</label>
        <input
          className="form-control"
          name="department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary mt-3">Update Student</button>
      </form>
    </div>
  );
}