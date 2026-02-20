import React from "react";

const Navbar = ({ onMenuClick }) => {
  return (
    <div className="navbar">
      <button className="menu-toggle" onClick={onMenuClick}>
        ☰
      </button>

      <span className="navbar-title mobile-only">WEBSAGA</span>
    </div>
  );
};

export default Navbar;
