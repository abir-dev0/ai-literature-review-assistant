import React from 'react';

const Navbar = ({ onLinkClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => onLinkClick && onLinkClick()} style={{ cursor: 'pointer' }}>
        <div className="logo-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <span className="logo-text">ScholarMind <span className="highlight">AI</span></span>
      </div>
      <div className="navbar-links">
        <a href="#" onClick={(e) => { e.preventDefault(); onLinkClick && onLinkClick(); }}>Home</a>
        <a href="#about" onClick={() => onLinkClick && onLinkClick()}>About</a>
        <a href="#how-it-works" onClick={() => onLinkClick && onLinkClick()}>How it works</a>
      </div>
    </nav>
  );
};

export default Navbar;
