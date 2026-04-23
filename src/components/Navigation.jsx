import React from "react";
import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">EduManage</Link>
        <div className="navbar-links">
          <Link to="/students" className="nav-link">Students</Link>
          <Link to="/teachers" className="nav-link">Teachers</Link>
          <Link to="/classes" className="nav-link">Class View</Link>
          <Link to="/school" className="nav-link">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
