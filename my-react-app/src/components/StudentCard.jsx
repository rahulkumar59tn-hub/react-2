import React from "react";

function StudentCard({ student }) {
  return (
    <div className="student-card">

      <h3>{student.name}</h3>

      <p><strong>ID:</strong> {student.id}</p>

      <p><strong>Age:</strong> {student.age}</p>

      <p><strong>Department:</strong> {student.department}</p>

    </div>
  );
}

export default StudentCard;