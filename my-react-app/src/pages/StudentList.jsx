import React from "react";
import { useNavigate } from "react-router-dom";
import StudentCard from "../components/StudentCard";

function StudentList({ students = [] }) {

  const navigate = useNavigate();

  return (
    <div className="student-list">

      <h1>Student List</h1>

      <button onClick={() => navigate("/add")}>
        Add Student
      </button>

      <div className="student-container">

        {students.length > 0 ? (

          students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
            />
          ))

        ) : (

          <p>No Students Found</p>

        )}

      </div>

    </div>
  );
}

export default StudentList;