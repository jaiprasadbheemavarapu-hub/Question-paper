import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="dashboard">
        {/* Navbar ALWAYS visible on mobile */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Page content */}
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
