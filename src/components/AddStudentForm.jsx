import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddStudent(name, score || 0);
    setName("");
    setScore("");
  };

  return (
    <section className="form-section">
      <h2>Add New Student</h2>
      <form className="add-student-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="student-score">Score</label>
          <input
            id="student-score"
            type="number"
            min="0"
            max="100"
            placeholder="Enter score"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary">
          Add Student
        </button>
      </form>
    </section>
  );
}

export default AddStudentForm;