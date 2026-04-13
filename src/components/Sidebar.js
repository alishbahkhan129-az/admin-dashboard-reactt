import React from 'react';
import { NavLink } from 'react-router-dom'; // Import NavLink for navigation
function Sidebar() {
  return (
    <div className="sidebar">
      <h1>Admin</h1>
      <ul>
        <li>
          <NavLink to="/" end>Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="/users">Users</NavLink>
        </li>
        <li>
          <NavLink to="/reports">Reports</NavLink>
        </li>
        <li>
          <NavLink to="/settings">Settings</NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;