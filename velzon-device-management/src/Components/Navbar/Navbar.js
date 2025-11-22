

import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbarcontainer">
        <div className="navbar-top">
          <div className="navbar-header">
            <h1 className="page-title">Device Management</h1>
            <h3 className="page-subtitle">Here's what's happening with your store today.</h3>
          </div>
          
          <div className="navbar-controls">
            <div className="searchbar">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search search-icon" viewBox="0 0 16 16">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
              </svg>
              <input type="search" placeholder="Search..." aria-label="Search"/>
            </div>
            
            <div className="navbar-right">
              <div className="notification-bell">
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="16" fill="currentColor" className="bi bi-bell" viewBox="0 0 16 16">
                  <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6"/>
                </svg>
                <span className="badge">3</span>
              </div>
              
              <div className="user-profile">
                <img src="https://thumbs.dreamstime.com/b/serious-handsome-young-indian-professional-man-looking-camera-formal-suit-confident-stylish-businessman-executive-legal-315449484.jpg" alt="User Avatar" className="user-avatar"/>
                <div className="user-info">
                  <div className="user-name">Kamlesh Gandham</div>
                  <div className="user-email">user@gmail.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <hr className="width" />
        
        <div className="navbar-navigation">
          <h2 className="profile-id">User Profile Id</h2>
          <div className="breadcrumb">
            <span>Device Management</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-right" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>
            </svg>
            <span>User Name</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;