import { Bell, Sun, Moon, ChevronDown } from "lucide-react";

function Navbar({
  activePage,
  darkMode,
  setDarkMode,
}) {
  const toggleTheme = () => {
    setDarkMode((previous) => !previous);
  };

  return (
    <header className="navbar">

      {/* PAGE TITLE */}
      <div className="navbar-title">
        <h2>{activePage}</h2>

        <p>
          Overview of your student information
        </p>
      </div>

      {/* NAVBAR ACTIONS */}
      <div className="navbar-actions">

        {/* NOTIFICATION */}
        <button
          type="button"
          className="icon-button notification-button"
          title="Notifications"
          aria-label="Notifications"
        >
          <Bell
            size={19}
            strokeWidth={2}
          />

          <span className="notification-dot" />
        </button>

        {/* DARK / LIGHT MODE */}
        <button
          type="button"
          className={`theme-button ${
            darkMode ? "theme-dark" : "theme-light"
          }`}
          onClick={toggleTheme}
          title={
            darkMode
              ? "Switch to Light Mode"
              : "Switch to Dark Mode"
          }
          aria-label={
            darkMode
              ? "Switch to Light Mode"
              : "Switch to Dark Mode"
          }
        >
          {darkMode ? (
            <Sun
              size={19}
              strokeWidth={2}
            />
          ) : (
            <Moon
              size={19}
              strokeWidth={2}
            />
          )}
        </button>

        {/* ADMIN PROFILE */}
        <div className="navbar-profile">

          <div className="profile-avatar">
            A
          </div>

          <div className="admin-info">
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown
            className="profile-arrow"
            size={17}
          />

        </div>

      </div>
    </header>
  );
}

export default Navbar;