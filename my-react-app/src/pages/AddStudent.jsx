import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudents, saveStudents } from "../utils/storage";

export default function AddStudent() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", age: "", department: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const list = getStudents();
    saveStudents([
      ...list,
      {
        id: Date.now(),
        name: form.name.trim(),
        age: Number(form.age),
        department: form.department.trim(),
      },
    ]);
    navigate("/students");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 420 }}>
      <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
        <h2>Add Student</h2>
        <input
          className="form-control mt-3"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mt-3"
          type="number"
          name="age"
          placeholder="Age"
          min="1"
          max="100"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mt-3"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <button className="btn btn-primary mt-3">Add Student</button>
      </form>
    </div>
  );
}