import { useMemo } from "react";

function Report({ students = [], courses = [] }) {
  const report = useMemo(() => {
    const totalStudents = students.length;
    const totalCourses = courses.length;

    const male = students.filter(
      (student) => student.gender === "Male"
    ).length;

    const female = students.filter(
      (student) => student.gender === "Female"
    ).length;

    const courseData = courses.map((course) => {
      const count = students.filter(
        (student) =>
          student.course === course.code
      ).length;

      return {
        ...course,
        count,
      };
    });

    return {
      totalStudents,
      totalCourses,
      male,
      female,
      courseData,
    };
  }, [students, courses]);

  return (
    <div className="report-page">
      <div className="page-heading">
        <div>
          <h1>Reports</h1>

          <p>
            View student and course statistics.
          </p>
        </div>

        <button
          className="add-course-btn"
          onClick={() => window.print()}
        >
          🖨 Print Report
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card purple">
          <div className="stat-icon">👨‍🎓</div>

          <div>
            <span>Total Students</span>
            <h2>{report.totalStudents}</h2>
          </div>
        </div>

        <div className="stat-card blue">
          <div className="stat-icon">📚</div>

          <div>
            <span>Total Courses</span>
            <h2>{report.totalCourses}</h2>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-icon">👨</div>

          <div>
            <span>Male Students</span>
            <h2>{report.male}</h2>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">👩</div>

          <div>
            <span>Female Students</span>
            <h2>{report.female}</h2>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h3>Gender Distribution</h3>

              <p>
                Students by gender
              </p>
            </div>
          </div>

          <div className="report-item">
            <div className="report-row">
              <span>Male</span>
              <strong>
                {report.male}
              </strong>
            </div>

            <div className="progress">
              <div
                className="progress-bar purple-bar"
                style={{
                  width: `${
                    report.totalStudents
                      ? (report.male /
                          report.totalStudents) *
                        100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          <div className="report-item">
            <div className="report-row">
              <span>Female</span>
              <strong>
                {report.female}
              </strong>
            </div>

            <div className="progress">
              <div
                className="progress-bar"
                style={{
                  width: `${
                    report.totalStudents
                      ? (report.female /
                          report.totalStudents) *
                        100
                      : 0
                  }%`,
                  background: "#f59e0b",
                }}
              />
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h3>Course Report</h3>

              <p>
                Students enrolled in each course
              </p>
            </div>
          </div>

          <div className="course-overview">
            {report.courseData.length === 0 ? (
              <p>No courses available.</p>
            ) : (
              report.courseData.map((course) => {
                const percentage =
                  report.totalStudents > 0
                    ? Math.round(
                        (course.count /
                          report.totalStudents) *
                          100
                      )
                    : 0;

                return (
                  <div
                    className="course-stat"
                    key={course.id}
                  >
                    <div className="course-row">
                      <span>
                        {course.code}
                      </span>

                      <strong>
                        {course.count} student
                        {course.count !== 1
                          ? "s"
                          : ""}
                      </strong>
                    </div>

                    <div className="progress">
                      <div
                        className="progress-bar purple-bar"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>

                    <small>
                      {percentage}%
                    </small>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className="dashboard-card report-summary">
        <div className="card-header">
          <div>
            <h3>Student Summary</h3>

            <p>
              Complete registered student list
            </p>
          </div>
        </div>

        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Gender</th>
                <th>Course</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <strong>
                      {student.name}
                    </strong>
                  </td>

                  <td>
                    {student.gender}
                  </td>

                  <td>
                    {student.course || "N/A"}
                  </td>

                  <td>
                    {student.email}
                  </td>

                  <td>
                    {student.phone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Report;