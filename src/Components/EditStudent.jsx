import { useState } from "react";

function EditStudent({
  student,
  onUpdateStudent,
  onCancel,
}) {
  const [formData, setFormData] = useState({
    name: student.name || "",
    email: student.email || "",
    age: student.age || "",
    gender: student.gender || "",
    phone: student.phone || "",
    course: student.course || "",
    address: student.address || "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (
      formData.age < 16 ||
      formData.age > 60
    ) {
      newErrors.age =
        "Age must be between 16 and 60";
    }

    if (!formData.gender) {
      newErrors.gender =
        "Please select gender";
    }

    if (!formData.phone) {
      newErrors.phone =
        "Phone number is required";
    } else if (
      !/^[0-9]{10}$/.test(formData.phone)
    ) {
      newErrors.phone =
        "Phone must contain exactly 10 digits";
    }

    if (!formData.course.trim()) {
      newErrors.course =
        "Course is required";
    }

    if (!formData.address.trim()) {
      newErrors.address =
        "Address is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onUpdateStudent({
      ...student,
      ...formData,
    });
  };

  return (
    <div className="edit-overlay">

      <div className="edit-modal">

        {/* Header */}

        <div className="edit-header">

          <div>
            <h2>Edit Student</h2>

            <p>
              Update student information
            </p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onCancel}
          >
            ✕
          </button>

        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          <div className="edit-form-grid">

            {/* Name */}

            <div className="form-group">

              <label>Student Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter student name"
              />

              {errors.name && (
                <span className="error">
                  {errors.name}
                </span>
              )}

            </div>

            {/* Email */}

            <div className="form-group">

              <label>Email</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
              />

              {errors.email && (
                <span className="error">
                  {errors.email}
                </span>
              )}

            </div>

            {/* Age */}

            <div className="form-group">

              <label>Age</label>

              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
              />

              {errors.age && (
                <span className="error">
                  {errors.age}
                </span>
              )}

            </div>

            {/* Gender */}

            <div className="form-group">

              <label>Gender</label>

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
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
                <span className="error">
                  {errors.gender}
                </span>
              )}

            </div>

            {/* Phone */}

            <div className="form-group">

              <label>Phone</label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />

              {errors.phone && (
                <span className="error">
                  {errors.phone}
                </span>
              )}

            </div>

            {/* Course */}

            <div className="form-group">

              <label>Course</label>

              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="Enter course"
              />

              {errors.course && (
                <span className="error">
                  {errors.course}
                </span>
              )}

            </div>

            {/* Address */}

            <div className="form-group full-width">

              <label>Address</label>

              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter address"
                rows="3"
              />

              {errors.address && (
                <span className="error">
                  {errors.address}
                </span>
              )}

            </div>

          </div>

          {/* Buttons */}

          <div className="edit-actions">

            <button
              type="button"
              className="cancel-button"
              onClick={onCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-button"
            >
              💾 Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditStudent;