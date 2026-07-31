import React from 'react';
import { NavLink } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand-title">
        <span>💼</span> Job SkillMatch Platform
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Home
        </NavLink>
        <NavLink to="/jobseeker" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Job Seeker
        </NavLink>
        <NavLink to="/employer" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Employer Hub
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          Admin Portal
        </NavLink>
      </nav>
    </header>
  );
};
