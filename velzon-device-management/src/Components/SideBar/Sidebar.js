

import React from 'react';
import { FaSignOutAlt } from 'react-icons/fa'; 
import '../SideBar/Sidebar.css';

const Sidebar = ({ menuItems, activeNav, setActiveNav, onLogout }) => {
  return (
    <div className="sidebar">
      <div className="logo-container">
        <h2 className="logo">VeLZON</h2>
      </div>

      
      <div className="nav-content">
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

     
      <div className="logout-container">
        <button className="nav-item logout-btn" onClick={onLogout}>
          <span className="nav-icon"><FaSignOutAlt /></span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;