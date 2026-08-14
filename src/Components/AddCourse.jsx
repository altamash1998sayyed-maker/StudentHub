import { useState } from "react";

function AddCourse({ onAddCourse, onClose }) {
  const [course, setCourse] = useState({
    name: "",
    code: "",
    description: "",
    duration: "",
    fees: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCourse((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!course.name.trim()) {
      newErrors.name = "Course name is required";
    }

    if (!course.code.trim()) {
      newErrors.code = "Course code is required";
    }

    if (!course.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!course.duration.trim()) {
      newErrors.duration = "Duration is required";
    }

    if (!course.fees) {
      newErrors.fees = "Course fees are required";
    } else if (Number(course.fees) < 0) {
      newErrors.fees = "Fees cannot be negative";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onAddCourse({
      ...course,
      fees: Number(course.fees),
    });

    setCourse({
      name: "",
      code: "",
      description: "",
      duration: "",
      fees: "",
    });

    setErrors({});
  };

  return (
    <div className="modal-overlay">
      <div className="course-modal">

        <div className="modal-header">
          <div>
            <h2>Add New Course</h2>
            <p>Create a new course for your students.</p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Course Name */}
          <div className="form-group">
            <label>Course Name</label>

            <input
              type="text"
              name="name"
              placeholder="e.g. Bachelor of Computer Applications"
              value={course.name}
              onChange={handleChange}
            />

            {errors.name && (
              <span className="error">
                {errors.name}
              </span>
            )}
          </div>

          {/* Course Code */}
          <div className="form-group">
            <label>Course Code</label>

            <input
              type="text"
              name="code"
              placeholder="e.g. BCA"
              value={course.code}
              onChange={handleChange}
            />

            {errors.code && (
              <span className="error">
                {errors.code}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description</label>

            <textarea
              name="description"
              placeholder="Enter course description..."
              value={course.description}
              onChange={handleChange}
              rows="3"
            />

            {errors.description && (
              <span className="error">
                {errors.description}
              </span>
            )}
          </div>

          {/* Duration */}
          <div className="form-row">

            <div className="form-group">
              <label>Duration</label>

              <input
                type="text"
                name="duration"
                placeholder="e.g. 3 Years"
                value={course.duration}
                onChange={handleChange}
              />

              {errors.duration && (
                <span className="error">
                  {errors.duration}
                </span>
              )}
            </div>

            {/* Fees */}
            <div className="form-group">
              <label>Course Fees</label>

              <input
                type="number"
                name="fees"
                placeholder="e.g. 50000"
                value={course.fees}
                onChange={handleChange}
                min="0"
              />

              {errors.fees && (
                <span className="error">
                  {errors.fees}
                </span>
              )}
            </div>

          </div>

          {/* Buttons */}
          <div className="modal-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
            >
              + Add Course
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddCourse;