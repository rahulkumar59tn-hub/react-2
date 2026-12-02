import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent({ addStudent }) {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!name.trim() || !age || !department.trim()) {

      setMessage("Please fill all fields");

      return;
    }

    if (Number(age) <= 0) {
      setMessage("Please enter a valid age");
      return;
    }

    addStudent({
      name: name.trim(),
      age: Number(age),
      department: department.trim()
    });

    setMessage("Student Added Successfully!");

    setTimeout(() => {
      navigate("/students");
    }, 1000);

  };

  return (
    <div className="form-container">

      <h1>Add New Student</h1>

      <form onSubmit={handleSubmit}>

        <label>Student Name</label>

        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Age</label>

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label>Department</label>

        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button type="submit">
          Submit
        </button>

      </form>

      {message && <p className="message">{message}</p>}

    </div>
  );
}

export default AddStudent;