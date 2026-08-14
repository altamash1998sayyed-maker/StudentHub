function CourseList({
  courses = [],
  onEdit,
  onDelete,
  onAdd,
}) {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <div>
          <h3>Courses</h3>
          <p>
            Manage all available courses
          </p>
        </div>

        <button
          type="button"
          className="add-course-btn"
          onClick={onAdd}
        >
          + Add Course
        </button>
      </div>

      {courses.length === 0 ? (
        <div className="empty-state">
          <div>📚</div>

          <h3>No courses found</h3>

          <p>
            Add your first course to
            StudentHub.
          </p>
        </div>
      ) : (
        <div className="course-list">
          {courses.map((course) => (
            <div
              className="course-item"
              key={course.id}
            >
              <div className="course-icon">
                📚
              </div>

              <div className="course-info">
                <strong>
                  {course.name}
                </strong>

                <span>
                  {course.code} •{" "}
                  {course.duration}
                </span>

                <small>
                  ₹
                  {Number(
                    course.fees || 0
                  ).toLocaleString()}
                </small>
              </div>

              <div className="course-actions">
                <button
                  type="button"
                  className="edit-btn"
                  onClick={() =>
                    onEdit(course)
                  }
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() =>
                    onDelete(course.id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CourseList;