import {
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  IndianRupee,
  FileText,
} from "lucide-react";

function Sidebar({
  activePage,
  setActivePage,
}) {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Students",
      icon: Users,
    },
    {
      name: "Courses",
      icon: BookOpen,
    },
    {
      name: "Attendance",
      icon: ClipboardCheck,
    },
    {
      name: "Marks",
      icon: GraduationCap,
    },
    {
      name: "Fees",
      icon: IndianRupee,
    },
    {
      name: "Reports",
      icon: FileText,
    },
  ];

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          🎓
        </div>

        <div className="logo-text">
          <h2>
            Student<span>Hub</span>
          </h2>

          <p>Management System</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="sidebar-nav">

        <p className="nav-title">
          MENU
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            activePage === item.name;

          return (
            <button
              type="button"
              key={item.name}
              className={`nav-item ${
                isActive ? "active" : ""
              }`}
              onClick={() =>
                setActivePage(item.name)
              }
            >
              <Icon size={20} />

              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Admin */}
      <div className="sidebar-footer">

        <div className="sidebar-admin-avatar">
          A
          <span className="online-dot"></span>
        </div>

        <div className="sidebar-admin-info">
          <strong>Admin</strong>
          <span>Administrator</span>
        </div>

      </div>
    </aside>
  );
}

export default Sidebar;