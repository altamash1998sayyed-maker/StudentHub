import { useMemo, useState } from "react";

function Attendance({ students = [] }) {
  const [attendance, setAttendance] = useState({});
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const markAttendance = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [`${selectedDate}-${studentId}`]: status,
    }));
  };

  const getStatus = (studentId) => {
    return (
      attendance[`${selectedDate}-${studentId}`] ||
      "Not Marked"
    );
  };

  const summary = useMemo(() => {
    let present = 0;
    let absent = 0;

    students.forEach((student) => {
      const status = getStatus(student.id);

      if (status === "Present") present++;
      if (status === "Absent") absent++;
    });

    return {
      present,
      absent,
      total: students.length,
    };
  }, [students, attendance, selectedDate]);

  return (
    <div className="attendance-page">
      <div className="page-heading">
        <div>
          <h1>Attendance</h1>
          <p>
            Track and manage student attendance.
          </p>
        </div>

        <div>
          <label>
            Select Date
          </label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) =>
              setSelectedDate(e.target.value)
            }
          />
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-icon">✓</div>

          <div>
            <span>Present</span>
            <h2>{summary.present}</h2>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">✕</div>

          <div>
            <span>Absent</span>
            <h2>{summary.absent}</h2>
          </div>
        </div>

        <div className="stat-card blue">
          <div className="stat-icon">👨‍🎓</div>

          <div>
            <span>Total Students</span>
            <h2>{summary.total}</h2>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h3>Daily Attendance</h3>

            <p>
              {selectedDate}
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
                  <th>Attendance</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => {
                  const status = getStatus(student.id);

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
                        <div className="attendance-actions">
                          <button
                            className={
                              status === "Present"
                                ? "attendance-btn present active"
                                : "attendance-btn present"
                            }
                            onClick={() =>
                              markAttendance(
                                student.id,
                                "Present"
                              )
                            }
                          >
                            Present
                          </button>

                          <button
                            className={
                              status === "Absent"
                                ? "attendance-btn absent active"
                                : "attendance-btn absent"
                            }
                            onClick={() =>
                              markAttendance(
                                student.id,
                                "Absent"
                              )
                            }
                          >
                            Absent
                          </button>
                        </div>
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

export default Attendance;