import { useState } from "react";
import Header from "./components/Header.jsx";
import StudentTable from "./components/StudentTable.jsx";
import AddStudentForm from "./components/AddStudentForm.jsx";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", score: 75 },
    { id: 2, name: "Ananya", score: 35 },
    { id: 3, name: "Vikram", score: 90 },
  ]);

  const handleScoreChange = (id, newScore) => {
    const scoreNumber = Number(newScore);
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? { ...student, score: Number.isNaN(scoreNumber) ? 0 : scoreNumber }
          : student
      )
    );
  };

  const handleAddStudent = (name, score) => {
    const scoreNumber = Number(score);
    if (!name.trim()) return;
    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      score: Number.isNaN(scoreNumber) ? 0 : scoreNumber,
    };
    setStudents(prev => [...prev, newStudent]);
  };

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <StudentTable students={students} onScoreChange={handleScoreChange} />
        <AddStudentForm onAddStudent={handleAddStudent} />
      </main>
    </div>
  );
}

export default App;