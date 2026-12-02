import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home">

      <h1>Student Management System</h1>

      <p>Welcome to Student Management Application</p>

      <button onClick={() => navigate("/students")}>
        View Students
      </button>

    </div>
  );
}

export default Home;