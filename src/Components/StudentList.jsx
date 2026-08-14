function StudentList({
  students,
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <div className="student-list-card">

      {/* Header */}
      <div className="student-list-header">

        <div>
          <h2>Student List</h2>
          <p>Manage all registered students</p>
        </div>

        <div className="student-count">
          <strong>{students.length}</strong>
          <span>Students</span>
        </div>

      </div>

      {/* Empty State */}
      {students.length === 0 ? (

        <div className="empty-students">

          <div className="empty-icon">
            👨‍🎓
          </div>

          <h3>No students found</h3>

          <p>
            There are no students to display.
          </p>

        </div>

      ) : (

        /* Table */
        <div className="table-wrapper">

          <table className="student-table">

            <thead>
              <tr>
                <th>Student</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  {/* Student */}
                  <td>

                    <div className="table-student">

                      <div className="table-avatar">
                        {student.name
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="table-student-info">

                        <strong>
                          {student.name}
                        </strong>

                        <span>
                          ID: #{student.id}
                        </span>

                      </div>

                    </div>

                  </td>

                  {/* Email */}
                  <td>
                    {student.email}
                  </td>

                  {/* Phone */}
                  <td>
                    {student.phone || "—"}
                  </td>

                  {/* Age */}
                  <td>
                    {student.age || "—"}
                  </td>

                  {/* Gender */}
                  <td>
                    {student.gender || "—"}
                  </td>

                  {/* Course */}
                  <td>

                    <span className="course-badge">
                      {student.course}
                    </span>

                  </td>

                  {/* Actions */}
                  <td>

                    <div className="action-buttons">

                      {/* View */}
                      <button
                        type="button"
                        className="view-action"
                        onClick={() =>
                          onView(student)
                        }
                        title="View Student"
                      >
                        👁️
                      </button>

                      {/* Edit */}
                      <button
                        type="button"
                        className="edit-action"
                        onClick={() =>
                          onEdit(student)
                        }
                        title="Edit Student"
                      >
                        ✏️
                      </button>

                      {/* Delete */}
                      <button
                        type="button"
                        className="delete-action"
                        onClick={() =>
                          onDelete(student.id)
                        }
                        title="Delete Student"
                      >
                        🗑️
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}

export default StudentList;