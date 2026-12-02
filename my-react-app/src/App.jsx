import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";

const initialStudents = [
  {
    id: 1,
    name: "Arun",
    age: 21,
    department: "Computer Science"
  },
  {
    id: 2,
    name: "Priya",
    age: 22,
    department: "Information Technology"
  },
  {
    id: 3,
    name: "Kumar",
    age: 20,
    department: "Computer Science"
  }
];

function App() {

  const [students, setStudents] = useState(initialStudents);

  useEffect(() => {
    document.title = `Student Management (${students.length})`;
  }, [students]);

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now()
    };

    setStudents([...students, newStudent]);
  };

  return (
    <>
      <Navbar />

      <div className="container">

        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/students"
            element={<StudentList students={students} />}
          />

          <Route
            path="/add"
            element={<AddStudent addStudent={addStudent} />}
          />

        </Routes>

      </div>
    </>
  );
}

export default App;