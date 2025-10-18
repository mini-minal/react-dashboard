import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const active = "active";

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      {/* Close button visible on mobile */}
      <button className="sidebar-close" onClick={toggleSidebar}>✕</button>

      <h1>Online Store</h1>
      <ul>
        <li><Link to="/" className={location.pathname === "/" ? active : ""} onClick={toggleSidebar}>Products</Link></li>
        <li><Link to="/add" className={location.pathname === "/add" ? active : ""} onClick={toggleSidebar}>Add Product</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
