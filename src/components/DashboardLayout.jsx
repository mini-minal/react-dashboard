import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DashboardLayout = ({ children, title }) => {
  // Sidebar open: default depends on window width
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);

  // Listen to window resize to handle responsiveness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setSidebarOpen(true);
      else setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  
  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="content-wrapper">
        <Header title={title} toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
        <div className="main-content">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
