// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './Navbar.css'; 

// const Navbar = () => { 
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);  
 
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []); 
 
//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   }; 

//   return (
//     <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
//       <div className="navbar-container">
//         {/* Left side - Logo */}
//         <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
//           <span className="logo-aus">Aus</span>
//           <span className="logo-careers">AusCareers</span> 
//         </Link>

//         {/* Tagline */}
//         <div className="navbar-tagline">Find.Apply.Grow</div>

//         {/* Hamburger menu for mobile */}
//         <div className="menu-icon" onClick={toggleMenu}>
//           <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
//           <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
//           <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
//         </div>

//         {/* Middle - Navigation Links */}
//         <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
//           <li className="nav-item">
//             <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/jobs" className="nav-link" onClick={() => setIsMenuOpen(false)}>Find Jobs</Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/categories" className="nav-link" onClick={() => setIsMenuOpen(false)}>Job Categories</Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/career-advice" className="nav-link" onClick={() => setIsMenuOpen(false)}>Career Advice</Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About us</Link>
//           </li>
//         </ul>

//         {/* Right side - Indeed style Links */}
//         <div className="nav-right-links">
//           <Link to="/login" className="nav-link-auth">Sign in</Link>
//           <span className="nav-separator">|</span>
//           {/* <span className="nav-lang">AU En</span> */}
//           {/* <span className="nav-separator">|</span> */}
//           <Link to="/hire" className="nav-link-employer">
//             Employers / Post a Job
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// };
// export default Navbar;
// frontend/src/Component/Navbar.jsx 


// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import './Navbar.css'; 

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   const { user, logout } = useAuth();
//   const navigate = useNavigate();         
                
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   const handleLogout = () => {
//     logout();
//     setIsMenuOpen(false);
//     navigate('/');
//   };

//   return (
//     <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
//       <div className="navbar-container">
//         {/* Left side - Logo */}
//         <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
//           <span className="logo-aus">Aus</span>
//           <span className="logo-careers">AusCareers</span>
//         </Link>

//         {/* Tagline */}
//         <div className="navbar-tagline">Find.Apply.Grow</div>

//         {/* Hamburger menu for mobile */}
//         <div className="menu-icon" onClick={toggleMenu}>
//           <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
//           <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
//           <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
//         </div>

//         {/* Middle - Navigation Links */}
//         <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
//           <li className="nav-item">
//             <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
//               Home
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/jobs" className="nav-link" onClick={() => setIsMenuOpen(false)}>
//               Find Jobs
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/categories" className="nav-link" onClick={() => setIsMenuOpen(false)}>
//               Job Categories
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/career-advice" className="nav-link" onClick={() => setIsMenuOpen(false)}>
//               Career Advice
//             </Link>
//           </li>
//           <li className="nav-item">
//             <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
//               About us
//             </Link>
//           </li>

//           {/* Mobile-only profile/logout inside the menu */}
//           {user && (
//             <li className="nav-item mobile-only-auth">
//               <Link
//                 to="/profile"
//                 className="nav-link"
//                 onClick={() => setIsMenuOpen(false)}
//               >
//                 My Profile
//               </Link>
//             </li>
//           )}
//           {user && (
//             <li className="nav-item mobile-only-auth">
//               <button
//                 onClick={handleLogout}
//                 className="nav-link nav-logout-btn"
//               >
//                 Sign out
//               </button>
//             </li>
//           )}
//         </ul>

//         {/* Right side - Auth links */}
//         <div className="nav-right-links">
//           {user ? (
//             <>
//               <Link to="/profile" className="nav-link-auth">
//                 {user.name?.split(' ')[0] || 'Profile'}
//               </Link>
//               <span className="nav-separator">|</span>
//               <button
//                 onClick={handleLogout}
//                 className="nav-link-auth nav-logout-btn"
//               >
//                 Sign out
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="nav-link-auth">
//                 Sign in
//               </Link>
//               <span className="nav-separator">|</span>
//               <Link to="/register" className="nav-link-auth">
//                 Register
//               </Link>
//             </>
//           )}

//           <span className="nav-separator">|</span>

//           <Link to="/hire" className="nav-link-employer">
//             Employers / Post a Job
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  // Check auth status on mount and when storage changes
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token');
      const userRole = localStorage.getItem('role');
      setIsLoggedIn(!!token);
      setRole(userRole);
    };
    checkAuth();
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('email');
    setIsLoggedIn(false);
    setRole(null);
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-aus">Aus</span>
          <span className="logo-careers">Careers</span>
        </Link>

        {/* Tagline (desktop only) */}
        <span className="navbar-tagline">Find. Apply. Grow.</span>

        {/* Mobile Hamburger */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`hamburger ${menuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger ${menuOpen ? 'active' : ''}`}></span>
          <span className={`hamburger ${menuOpen ? 'active' : ''}`}></span>
        </div>

        {/* Main Nav Links */}
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/jobs" className="nav-link" onClick={() => setMenuOpen(false)}>Find Jobs</Link>
          </li>
          <li className="nav-item">
            <Link to="/career-advice" className="nav-link" onClick={() => setMenuOpen(false)}>Career Advice</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>About Us</Link>
          </li>
          {/* Mobile-only auth links */}
          <li className="nav-item mobile-only-auth">
            {!isLoggedIn ? (
              <>
                <Link to="/login" className="nav-link" onClick={() => setMenuOpen(false)}>Sign in</Link>
                <Link to="/hire" className="nav-link" onClick={() => setMenuOpen(false)}>Employers</Link>
              </>
            ) : (
              <>
                <Link to="/profile" className="nav-link" onClick={() => setMenuOpen(false)}>Profile</Link>
                {role === 'employer' && (
                  <Link to="/hire/post" className="nav-link" onClick={() => setMenuOpen(false)}>Post a Job</Link>
                )}
                <button onClick={handleLogout} className="nav-link nav-logout-btn">Sign out</button>
              </>
            )}
          </li>
        </ul>

        {/* Right-side auth links (desktop) */}
        <div className="nav-right-links">
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="nav-link-auth">Sign in</Link>
              <span className="nav-separator">|</span>
              <Link to="/hire" className="nav-link-employer">Employers</Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="nav-link-auth">Profile</Link>
              {role === 'employer' && (
                <Link to="/hire/post" className="btn-post">Post a Job</Link>
              )}
              <button onClick={handleLogout} className="nav-link-auth nav-logout-btn">Sign out</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;