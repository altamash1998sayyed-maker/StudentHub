function StudentProfile({ student, onClose }) {
  if (!student) {
    return null;
  }

  return (
    <div className="profile-overlay">

      <div className="profile-modal">

        {/* Header */}

        <div className="profile-header">

          <div>
            <h2>Student Profile</h2>
            <p>Complete student information</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
          >
            ✕
          </button>

        </div>

        {/* Profile Top */}

        <div className="profile-top">

          <div className="large-avatar">
            {student.name
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="profile-name">

            <h1>{student.name}</h1>

            <span>
              Student ID: #{student.id}
            </span>

            <div className="active-badge">
              ● Active
            </div>

          </div>

        </div>

        {/* Information */}

        <div className="profile-section">

          <h3>Personal Information</h3>

          <div className="profile-grid">

            <div className="profile-field">
              <span>📧 Email</span>
              <strong>{student.email}</strong>
            </div>

            <div className="profile-field">
              <span>📱 Phone</span>
              <strong>
                {student.phone || "Not provided"}
              </strong>
            </div>

            <div className="profile-field">
              <span>🎂 Age</span>
              <strong>
                {student.age || "Not provided"}
              </strong>
            </div>

            <div className="profile-field">
              <span>⚧ Gender</span>
              <strong>
                {student.gender || "Not provided"}
              </strong>
            </div>

          </div>

        </div>

        {/* Academic Information */}

        <div className="profile-section">

          <h3>Academic Information</h3>

          <div className="profile-grid">

            <div className="profile-field">

              <span>📚 Course</span>

              <strong className="profile-course">
                {student.course}
              </strong>

            </div>

          </div>

        </div>

        {/* Address */}

        <div className="profile-section">

          <h3>Address</h3>

          <div className="address-box">
            📍 {student.address || "Not provided"}
          </div>

        </div>

        {/* Footer */}

        <div className="profile-footer">

          <button
            type="button"
            className="profile-close-button"
            onClick={onClose}
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
}

export default StudentProfile;