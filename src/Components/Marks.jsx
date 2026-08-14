import { useState } from "react";

function Marks({ students = [] }) {
  const [marks, setMarks] = useState({});

  const updateMarks = (studentId, value) => {
    setMarks((prev) => ({
      ...prev,
      [studentId]: value,
    }));
  };

  const getGrade = (mark) => {
    const value = Number(mark);

    if (!mark) return "-";
    if (value >= 90) return "A+";
    if (value >= 80) return "A";
    if (value >= 70) return "B+";
    if (value >= 60) return "B";
    if (value >= 50) return "C";
    if (value >= 40) return "D";

    return "F";
  };

  return (
    <div className="marks-page">
      <div className="page-heading">
        <div>
          <h1>Marks</h1>

          <p>
            Manage student examination marks.
          </p>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h3>Student Marks</h3>

            <p>
              Enter marks out of 100.
            </p>
          </div>
        </div>

        {students.length === 0 ? (
          <p>No students available.</p>
        ) : (
          <div className="table-container">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Marks</th>
                  <th>Grade</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => {
                  const mark = marks[student.id] || "";

                  return (
                    <tr key={student.id}>
                      <td>
                        <strong>
                          {student.name}
                        </strong>
                      </td>

                      <td>
                        {student.course || "N/A"}
                      </td>

                      <td>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={mark}
                          placeholder="Enter marks"
                          onChange={(e) =>
                            updateMarks(
                              student.id,
                              e.target.value
                            )
                          }
                        />
                      </td>

                      <td>
                        <span className="grade-badge">
                          {getGrade(mark)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Marks;