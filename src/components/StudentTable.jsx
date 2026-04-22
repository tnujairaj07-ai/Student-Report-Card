import StudentRow from "./StudentRow.jsx";

function StudentTable({ students, onScoreChange }) {
  return (
    <section className="table-section">
      <h2>Students</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Score</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="4" className="empty-row">
                No students yet. Add a student below.
              </td>
            </tr>
          ) : (
            students.map((student, index) => (
              <StudentRow
                key={student.id}
                index={index + 1}
                student={student}
                onScoreChange={onScoreChange}
              />
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}

export default StudentTable;