import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = ({ isOpen, onClose, closeSidebar }) => {
  const role = localStorage.getItem("userRole");
  const navigate = useNavigate();

  // 🔥 normalize close handler
  const handleClose = onClose || closeSidebar;

  const logout = () => {
    localStorage.clear();
    navigate("/");
    handleClose && handleClose();
  };

  const navClass = ({ isActive }) =>
    isActive ? "menu-item active" : "menu-item";

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={handleClose} />}

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="logo">WEBSAGA</h2>
          <div className="sidebar-header">
            <h2 className="logo desktop-only">WEBSAGA</h2>

            <button className="close-btn mobile-only" onClick={onClose}>
              ✕
            </button>
          </div>

        </div>

        <nav className="menu">
          <NavLink to={`/${role}/dashboard`} className={navClass} onClick={handleClose}>
            Dashboard
          </NavLink>

          {role === "admin" && (
            <>
              <NavLink to="/admin/programs" className={navClass} onClick={handleClose}>Programs</NavLink>
              <NavLink to="/admin/branches" className={navClass} onClick={handleClose}>Branches</NavLink>
              <NavLink to="/admin/regulations" className={navClass} onClick={handleClose}>Regulations</NavLink>
              <NavLink to="/admin/courses" className={navClass} onClick={handleClose}>Courses</NavLink>
              <NavLink to="/admin/faculty" className={navClass} onClick={handleClose}>Faculty</NavLink>
              <NavLink to="/admin/qp-generation" className={navClass} onClick={handleClose}>QP Generation</NavLink>
              <NavLink to="/admin/qp-history" className={navClass} onClick={handleClose}>QP History</NavLink>
            </>
          )}

          {role === "faculty" && (
            <>
              <NavLink to="/faculty/my-courses" className={navClass} onClick={handleClose}>My Courses</NavLink>
              <NavLink to="/faculty/questions" className={navClass} onClick={handleClose}>Course Outcomes</NavLink>
              <NavLink to="/faculty/change-password" className={navClass} onClick={handleClose}>Change Password</NavLink>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
