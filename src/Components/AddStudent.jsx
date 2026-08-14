import { useEffect, useState } from "react";

const INITIAL_FORM = {
  name: "",
  age: "",
  gender: "",
  phone: "",
  email: "",
  address: "",
  course: "",
};

function AddStudent({
  onAddStudent,
  courses = [],
  onClose,
}) {
  const [student, setStudent] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prevent background scrolling while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    // Only allow numbers for phone
    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "");

      setStudent((previous) => ({
        ...previous,
        [name]: numericValue.slice(0, 10),
      }));
    } else {
      setStudent((previous) => ({
        ...previous,
        [name]: value,
      }));
    }

    // Remove error while user is correcting field
    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const name = student.name.trim();
    const email = student.email.trim();
    const address = student.address.trim();
    const phone = student.phone.trim();

    // Name
    if (!name) {
      newErrors.name = "Student name is required.";
    } else if (name.length < 2) {
      newErrors.name =
        "Name must contain at least 2 characters.";
    }

    // Age
    if (!student.age) {
      newErrors.age = "Age is required.";
    } else if (
      Number(student.age) < 16 ||
      Number(student.age) > 60
    ) {
      newErrors.age =
        "Age must be between 16 and 60.";
    }

    // Gender
    if (!student.gender) {
      newErrors.gender = "Please select a gender.";
    }

    // Phone
    if (!phone) {
      newErrors.phone =
        "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone =
        "Phone number must contain exactly 10 digits.";
    }

    // Email
    if (!email) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    // Address
    if (!address) {
      newErrors.address =
        "Address is required.";
    } else if (address.length < 5) {
      newErrors.address =
        "Please enter a complete address.";
    }

    // Course
    if (!student.course) {
      newErrors.course =
        "Please select a course.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const newStudent = {
      ...student,
      name: student.name.trim(),
      age: Number(student.age),
      phone: student.phone.trim(),
      email: student.email.trim().toLowerCase(),
      address: student.address.trim(),
    };

    onAddStudent(newStudent);

    setStudent(INITIAL_FORM);
    setErrors({});
    setIsSubmitting(false);

    onClose();
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      onClose();
    }
  };

  return (
    <div
      className="student-modal-overlay"
      onMouseDown={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role="presentation"
    >
      <div
        className="student-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-student-title"
      >
        {/* ================================
            HEADER
        ================================= */}

        <div className="student-modal-header">
          <div className="student-modal-heading">
            <div className="student-modal-icon">
              👨‍🎓
            </div>

            <div>
              <h2 id="add-student-title">
                Add New Student
              </h2>

              <p>
                Register a new student in
                StudentHub.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="student-modal-close"
            onClick={onClose}
            aria-label="Close add student dialog"
          >
            ×
          </button>
        </div>

        {/* ================================
            FORM
        ================================= */}

        <form
          className="student-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="student-form-grid">

            {/* NAME */}

            <div className="form-group">
              <label htmlFor="student-name">
                Student Name
                <span className="required">*</span>
              </label>

              <input
                id="student-name"
                type="text"
                name="name"
                value={student.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                autoComplete="name"
                className={
                  errors.name ? "input-error" : ""
                }
                aria-invalid={Boolean(errors.name)}
              />

              {errors.name && (
                <small className="form-error">
                  {errors.name}
                </small>
              )}
            </div>

            {/* EMAIL */}

            <div className="form-group">
              <label htmlFor="student-email">
                Email Address
                <span className="required">*</span>
              </label>

              <input
                id="student-email"
                type="email"
                name="email"
                value={student.email}
                onChange={handleChange}
                placeholder="e.g. rahul@gmail.com"
                autoComplete="email"
                className={
                  errors.email ? "input-error" : ""
                }
                aria-invalid={Boolean(errors.email)}
              />

              {errors.email && (
                <small className="form-error">
                  {errors.email}
                </small>
              )}
            </div>

            {/* AGE */}

            <div className="form-group">
              <label htmlFor="student-age">
                Age
                <span className="required">*</span>
              </label>

              <input
                id="student-age"
                type="number"
                name="age"
                value={student.age}
                onChange={handleChange}
                placeholder="e.g. 21"
                min="16"
                max="60"
                className={
                  errors.age ? "input-error" : ""
                }
                aria-invalid={Boolean(errors.age)}
              />

              {errors.age && (
                <small className="form-error">
                  {errors.age}
                </small>
              )}
            </div>

            {/* GENDER */}

            <div className="form-group">
              <label htmlFor="student-gender">
                Gender
                <span className="required">*</span>
              </label>

              <select
                id="student-gender"
                name="gender"
                value={student.gender}
                onChange={handleChange}
                className={
                  errors.gender
                    ? "input-error"
                    : ""
                }
                aria-invalid={Boolean(
                  errors.gender
                )}
              >
                <option value="">
                  Select Gender
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

              {errors.gender && (
                <small className="form-error">
                  {errors.gender}
                </small>
              )}
            </div>

            {/* PHONE */}

            <div className="form-group">
              <label htmlFor="student-phone">
                Phone Number
                <span className="required">*</span>
              </label>

              <input
                id="student-phone"
                type="tel"
                name="phone"
                value={student.phone}
                onChange={handleChange}
                placeholder="10 digit phone number"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={10}
                className={
                  errors.phone ? "input-error" : ""
                }
                aria-invalid={Boolean(errors.phone)}
              />

              {errors.phone && (
                <small className="form-error">
                  {errors.phone}
                </small>
              )}
            </div>

            {/* COURSE */}

            <div className="form-group">
              <label htmlFor="student-course">
                Course
                <span className="required">*</span>
              </label>

              <select
                id="student-course"
                name="course"
                value={student.course}
                onChange={handleChange}
                disabled={courses.length === 0}
                className={
                  errors.course
                    ? "input-error"
                    : ""
                }
                aria-invalid={Boolean(
                  errors.course
                )}
              >
                <option value="">
                  Select Course
                </option>

                {courses.map((course) => (
                  <option
                    key={course.id}
                    value={course.code}
                  >
                    {course.code} — {course.name}
                  </option>
                ))}
              </select>

              {errors.course && (
                <small className="form-error">
                  {errors.course}
                </small>
              )}

              {courses.length === 0 && (
                <small className="form-hint">
                  No courses available. Please add
                  a course first.
                </small>
              )}
            </div>

            {/* ADDRESS */}

            <div className="form-group full-width">
              <label htmlFor="student-address">
                Address
                <span className="required">*</span>
              </label>

              <textarea
                id="student-address"
                name="address"
                value={student.address}
                onChange={handleChange}
                placeholder="Enter complete address"
                rows={4}
                className={
                  errors.address
                    ? "input-error"
                    : ""
                }
                aria-invalid={Boolean(
                  errors.address
                )}
              />

              {errors.address && (
                <small className="form-error">
                  {errors.address}
                </small>
              )}
            </div>
          </div>

          {/* ================================
              FOOTER
          ================================= */}

          <div className="student-modal-footer">
            <button
              type="button"
              className="student-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="student-save-btn"
              disabled={
                courses.length === 0 ||
                isSubmitting
              }
            >
              {isSubmitting ? (
                <>
                  <span className="button-spinner" />
                  Saving...
                </>
              ) : (
                <>
                  <span className="save-icon">
                    +
                  </span>
                  Add Student
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;