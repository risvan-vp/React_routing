import React from 'react';
import { NavLink } from 'react-router-dom';
import './style.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>cyber square</h2>
      <nav>
        
        <NavLink 
          to="/dashboard/profile" 
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Profile
          
          
        </NavLink>
        <NavLink 
          to="/dashboard/settings" 
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Settings
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
