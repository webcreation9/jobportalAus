import React from 'react';
import { Link } from 'react-router-dom';
import './EmployerNavbar.css';

const EmployerNavbar = () => {
  return (
    <nav className="emp-navbar">
      <div className="emp-navbar-container">
        {/* Logo */}
        <Link to="/" className="emp-logo">
          <span className="emp-logo-text">AusCareers</span>
          <span className="emp-logo-sub">For Employers</span>
        </Link>

        {/* Links */}
        <ul className="emp-nav-links">
          <li><Link to="/hire/post">Post a job</Link></li>
          <li><Link to="/hire/resumes">Find resumes</Link></li>
          <li><Link to="/hire/products">Products</Link></li>
          <li><Link to="/hire/pricing">Pricing</Link></li>
          <li><Link to="/hire/resources">Resources</Link></li>
        </ul>

        {/* Right Actions */}
        <div className="emp-nav-actions">
          <Link to="/help" className="emp-link-help">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            Help
          </Link>
          <Link to="/login" className="emp-btn-outline">Sign in</Link>
          <Link to="/hire/post" className="emp-btn-solid">Post a job</Link>
          <span className="emp-divider"></span>
          <Link to="/" className="emp-link-seeker">For job seekers</Link>
        </div>
      </div>
    </nav>
  );
};

export default EmployerNavbar;
