import { useEffect, useMemo, useState } from "react";

import Attendance from "./Components/Attendance.jsx";
import Marks from "./Components/Marks.jsx";
import Fees from "./Components/Fees.jsx";
import Report from "./Components/Report.jsx";

import AddCourse from "./Components/AddCourse.jsx";
import CourseList from "./Components/CourseList.jsx";

import AddStudent from "./Components/AddStudent.jsx";
import SearchStudent from "./Components/SearchStudent.jsx";
import StudentList from "./Components/StudentList.jsx";
import EditStudent from "./Components/EditStudent.jsx";
import StudentProfile from "./Components/StudentProfile.jsx";

import Sidebar from "./Components/Sidebar.jsx";
import Navbar from "./Components/Navbar.jsx";

import "./App.css";

const DEFAULT_COURSES = [
  {
    id: 1,
    name: "Bachelor of Computer Applications",
    code: "BCA",
    description: "Computer applications and software development.",
    duration: "3 Years",
    fees: 50000,
  },
  {
    id: 2,
    name: "Bachelor of Science in Information Technology",
    code: "BScIT",
    description: "Information technology, programming and databases.",
    duration: "3 Years",
    fees: 55000,
  },
  {
    id: 3,
    name: "Bachelor of Business Administration",
    code: "BBA",
    description: "Business administration and management studies.",
    duration: "3 Years",
    fees: 45000,
  },
];

const DEFAULT_STUDENTS = [
  {
    id: 1,
    name: "Rahul Sharma",
    age: 21,
    gender: "Male",
    phone: "9876543210",
    email: "rahul@gmail.com",
    course: "BCA",
    address: "Mumbai, Maharashtra",
  },
  {
    id: 2,
    name: "Priya Patel",
    age: 22,
    gender: "Female",
    phone: "9876543211",
    email: "priya@gmail.com",
    course: "BScIT",
    address: "Thane, Maharashtra",
  },
  {
    id: 3,
    name: "Amit Kumar",
    age: 20,
    gender: "Male",
    phone: "9876543212",
    email: "amit@gmail.com",
    course: "BCA",
    address: "Bhayandar, Maharashtra",
  },
  {
    id: 4,
    name: "Sneha Verma",
    age: 21,
    gender: "Female",
    phone: "9876543213",
    email: "sneha@gmail.com",
    course: "BBA",
    address: "Mumbai, Maharashtra",
  },
  {
    id: 5,
    name: "Arjun Singh",
    age: 22,
    gender: "Male",
    phone: "9876543214",
    email: "arjun@gmail.com",
    course: "BScIT",
    address: "Mira Road, Maharashtra",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("studenthub-theme") === "dark";
});

  const [students, setStudents] = useState(DEFAULT_STUDENTS);

  const [courses, setCourses] = useState(DEFAULT_COURSES);

  const [showAddStudent, setShowAddStudent] = useState(false);

  const [showAddCourse, setShowAddCourse] = useState(false);

  const [editingStudent, setEditingStudent] = useState(null);

  const [viewingStudent, setViewingStudent] = useState(null);

  const [editingCourse, setEditingCourse] = useState(null);

  const [search, setSearch] = useState("");

  const [courseFilter, setCourseFilter] = useState("");

  const [genderFilter, setGenderFilter] = useState("");

  useEffect(() => {
  document.body.classList.toggle("dark-mode", darkMode);

  localStorage.setItem(
    "studenthub-theme",
    darkMode ? "dark" : "light"
  );
}, [darkMode]);

  const filteredStudents = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        !searchValue ||
        student.name.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue) ||
        student.phone.includes(searchValue);

      const matchesCourse =
        !courseFilter ||
        student.course === courseFilter;

      const matchesGender =
        !genderFilter ||
        student.gender === genderFilter;

      return (
        matchesSearch &&
        matchesCourse &&
        matchesGender
      );
    });
  }, [
    students,
    search,
    courseFilter,
    genderFilter,
  ]);

  /* =========================
     STUDENTS
  ========================= */

  const handleAddStudent = (newStudent) => {
    const studentWithId = {
      ...newStudent,
      id:
        students.length > 0
          ? Math.max(
              ...students.map((student) => student.id)
            ) + 1
          : 1,
    };

    setStudents((previous) => [
      ...previous,
      studentWithId,
    ]);

    setShowAddStudent(false);
  };

  const handleUpdateStudent = (updatedStudent) => {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );

    setEditingStudent(null);
  };

  const handleDeleteStudent = (studentId) => {
    const student = students.find(
      (item) => item.id === studentId
    );

    const confirmed = window.confirm(
      `Delete ${student?.name || "this student"}?`
    );

    if (!confirmed) return;

    setStudents((previous) =>
      previous.filter(
        (student) => student.id !== studentId
      )
    );
  };

  /* =========================
     COURSES
  ========================= */

  const handleAddCourse = (newCourse) => {
    const courseWithId = {
      ...newCourse,
      id:
        courses.length > 0
          ? Math.max(
              ...courses.map((course) => course.id)
            ) + 1
          : 1,
    };

    setCourses((previous) => [
      ...previous,
      courseWithId,
    ]);

    setShowAddCourse(false);
  };

  const handleDeleteCourse = (courseId) => {
    const course = courses.find(
      (item) => item.id === courseId
    );

    const usedByStudents = students.some(
      (student) => student.course === course?.code
    );

    if (usedByStudents) {
      window.alert(
        "This course is assigned to students and cannot be deleted."
      );
      return;
    }

    const confirmed = window.confirm(
      `Delete ${course?.name || "this course"}?`
    );

    if (!confirmed) return;

    setCourses((previous) =>
      previous.filter(
        (course) => course.id !== courseId
      )
    );
  };

  /* =========================
     DASHBOARD
  ========================= */

  const Dashboard = () => {
    const maleCount = students.filter(
      (student) => student.gender === "Male"
    ).length;

    const femaleCount = students.filter(
      (student) => student.gender === "Female"
    ).length;

    return (
      <div className="dashboard-page">
        <div className="welcome-section">
          <h1>Welcome back, Admin 👋</h1>
          <p>
            Here's what's happening with your
            students today.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card purple">
            <div className="stat-icon">👨‍🎓</div>

            <div>
              <span>Total Students</span>
              <h2>{students.length}</h2>
            </div>
          </div>

          <div className="stat-card blue">
            <div className="stat-icon">📚</div>

            <div>
              <span>Total Courses</span>
              <h2>{courses.length}</h2>
            </div>
          </div>

          <div className="stat-card green">
            <div className="stat-icon">👨</div>

            <div>
              <span>Male Students</span>
              <h2>{maleCount}</h2>
            </div>
          </div>

          <div className="stat-card orange">
            <div className="stat-icon">👩</div>

            <div>
              <span>Female Students</span>
              <h2>{femaleCount}</h2>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-header">
              <div>
                <h3>Recent Students</h3>
                <p>
                  Recently registered students
                </p>
              </div>

              <button
                className="view-button"
                onClick={() =>
                  setActivePage("Students")
                }
              >
                View All
              </button>
            </div>

            {students
              .slice(-5)
              .reverse()
              .map((student) => (
                <div
                  className="recent-student"
                  key={student.id}
                >
                  <div className="student-avatar">
                    {student.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="student-info">
                    <strong>
                      {student.name}
                    </strong>

                    <span>
                      {student.course}
                    </span>
                  </div>

                  <span className="student-status">
                    Active
                  </span>
                </div>
              ))}
          </div>

          <div className="dashboard-card">
            <div className="card-header">
              <div>
                <h3>Course Overview</h3>
                <p>
                  Students enrolled by course
                </p>
              </div>
            </div>

            {courses.map((course) => {
              const count = students.filter(
                (student) =>
                  student.course === course.code
              ).length;

              const percentage =
                students.length > 0
                  ? Math.round(
                      (count / students.length) *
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
                      {count} student
                      {count !== 1 ? "s" : ""}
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
            })}
          </div>
        </div>
      </div>
    );
  };

  /* =========================
     STUDENTS PAGE
  ========================= */

  const StudentsPage = () => (
    <div className="students-page">
      <div className="page-heading">
        <div>
          <h1>Students</h1>
          <p>
            Manage all registered students.
          </p>
        </div>

        <button
          className="add-student-btn"
          onClick={() =>
            setShowAddStudent(true)
          }
        >
          + Add Student
        </button>
      </div>

      <SearchStudent
        search={search}
        setSearch={setSearch}
        courseFilter={courseFilter}
        setCourseFilter={setCourseFilter}
        genderFilter={genderFilter}
        setGenderFilter={setGenderFilter}
        students={students}
      />

      <StudentList
        students={filteredStudents}
        onEdit={setEditingStudent}
        onDelete={handleDeleteStudent}
        onView={setViewingStudent}
      />
    </div>
  );

  /* =========================
     COURSES PAGE
  ========================= */

  const CoursesPage = () => (
    <div className="courses-page">
      <div className="page-heading">
        <div>
          <h1>Courses</h1>
          <p>
            Manage all available courses.
          </p>
        </div>

        <button
          className="add-course-btn"
          onClick={() =>
            setShowAddCourse(true)
          }
        >
          + Add Course
        </button>
      </div>

     <CourseList
  courses={courses}
  onEdit={setEditingCourse}
  onDelete={handleDeleteCourse}
  onAdd={() => setShowAddCourse(true)}
/>
    </div>
  );

  /* =========================
     PAGE RENDER
  ========================= */

  const renderPage = () => {
    switch (activePage) {
      case "Students":
        return <StudentsPage />;

      case "Courses":
        return <CoursesPage />;

      case "Attendance":
        return (
          <Attendance students={students} />
        );

      case "Marks":
        return <Marks students={students} />;

      case "Fees":
        return (
          <Fees
            students={students}
            courses={courses}
          />
        );

      case "Reports":
        return (
          <Report
            students={students}
            courses={courses}
          />
        );

      case "Dashboard":
      default:
        return <Dashboard />;
    }
  };

  return (
    <div
      className={`app-container ${
        darkMode ? "dark-mode" : ""
      }`}
    >
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        darkMode={darkMode}
      />

      <main className="main-content">
        <Navbar
          activePage={activePage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <div className="page-content">
          {renderPage()}
        </div>
      </main>

      {/* ADD STUDENT */}
      {showAddStudent && (
        <AddStudent
          courses={courses}
          onAddStudent={handleAddStudent}
          onClose={() =>
            setShowAddStudent(false)
          }
        />
      )}

      {/* EDIT STUDENT */}
      {editingStudent && (
        <EditStudent
          student={editingStudent}
          onUpdateStudent={handleUpdateStudent}
          onCancel={() =>
            setEditingStudent(null)
          }
        />
      )}

      {/* STUDENT PROFILE */}
      {viewingStudent && (
        <StudentProfile
          student={viewingStudent}
          onClose={() =>
            setViewingStudent(null)
          }
        />
      )}

      {/* ADD COURSE */}
      {showAddCourse && (
        <AddCourse
          onAddCourse={handleAddCourse}
          onClose={() =>
            setShowAddCourse(false)
          }
        />
      )}
    </div>
  );
}

export default App;