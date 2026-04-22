function StudentRow({ index, student, onScoreChange }) {
  const isPass = student.score >= 40;
  const statusText = isPass ? "Pass" : "Fail";
  const statusClass = isPass ? "status-pass" : "status-fail";

  const handleChange = (e) => {
    onScoreChange(student.id, e.target.value);
  };

  return (
    <tr>
      <td>{index}</td>
      <td>{student.name}</td>
      <td>
        <input
          type="number"
          min="0"
          max="100"
          value={student.score}
          onChange={handleChange}
          className="score-input"
        />
      </td>
      <td>
        <span className={statusClass}>{statusText}</span>
      </td>
    </tr>
  );
}

export default StudentRow;