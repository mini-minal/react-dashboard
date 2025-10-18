import React from "react";
import logout from "../assets/power.png";

const Header = ({ title, toggleSidebar, sidebarOpen }) => {
  return (
    <div className="header">
     <div className="head-content">
       <button className={`hamburger ${sidebarOpen ? "open" : ""}`} onClick={toggleSidebar}>
        <span className="bar1"></span>
        <span className="bar2"></span>
        <span className="bar3"></span>
      </button>
      <h2>{title}</h2>
     </div>
      <div className="logout">
        <img src={logout} alt="" />
      </div>
    </div>
  );
};

export default Header;
