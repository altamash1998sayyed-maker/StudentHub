import { useState } from "react";

function Fees({ students = [], courses = [] }) {
  const [payments, setPayments] = useState({});

  const getCourseFees = (courseCode) => {
    const course = courses.find(
      (item) => item.code === courseCode
    );

    return course?.fees || 0;
  };

  const getPaidAmount = (studentId) => {
    return Number(payments[studentId] || 0);
  };

  const updatePayment = (studentId, value) => {
    setPayments((prev) => ({
      ...prev,
      [studentId]: value,
    }));
  };

  const getStatus = (student) => {
    const totalFees = getCourseFees(student.course);
    const paid = getPaidAmount(student.id);

    if (paid >= totalFees && totalFees > 0) {
      return "Paid";
    }

    if (paid > 0) {
      return "Partial";
    }

    return "Pending";
  };

  const totalFees = students.reduce(
    (sum, student) =>
      sum + getCourseFees(student.course),
    0
  );

  const totalPaid = students.reduce(
    (sum, student) =>
      sum + getPaidAmount(student.id),
    0
  );

  const totalPending = totalFees - totalPaid;

  return (
    <div className="fees-page">
      <div className="page-heading">
        <div>
          <h1>Fees</h1>

          <p>
            Manage student fee payments.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card purple">
          <div className="stat-icon">₹</div>

          <div>
            <span>Total Fees</span>
            <h2>₹{totalFees.toLocaleString()}</h2>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-icon">✓</div>

          <div>
            <span>Total Paid</span>
            <h2>₹{totalPaid.toLocaleString()}</h2>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">!</div>

          <div>
            <span>Pending</span>
            <h2>
              ₹{Math.max(totalPending, 0).toLocaleString()}
            </h2>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h3>Fee Records</h3>

            <p>
              Record payments for students.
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
                  <th>Total Fees</th>
                  <th>Paid</th>
                  <th>Remaining</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => {
                  const fee = getCourseFees(
                    student.course
                  );

                  const paid = getPaidAmount(
                    student.id
                  );

                  const remaining = Math.max(
                    fee - paid,
                    0
                  );

                  const status = getStatus(student);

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
                        ₹{fee.toLocaleString()}
                      </td>

                      <td>
                        <input
                          type="number"
                          min="0"
                          max={fee}
                          value={
                            payments[student.id] || ""
                          }
                          placeholder="Paid"
                          onChange={(e) =>
                            updatePayment(
                              student.id,
                              e.target.value
                            )
                          }
                        />
                      </td>

                      <td>
                        ₹{remaining.toLocaleString()}
                      </td>

                      <td>
                        <span
                          className={`fee-status ${status.toLowerCase()}`}
                        >
                          {status}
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

export default Fees;