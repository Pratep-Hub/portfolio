import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsMobile((prev) => !prev);
  const handleClose = () => setIsMobile(false);

  return (
    <div className="navbar-wrapper">
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="navbar-container">
          {/* Left Links (desktop only) */}
        <ul className="nav-links">
  <li><a href="#home">Home</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="#service">Service</a></li>
</ul>

          {/* Center Brand */}
       <div className="navbar-brand">
  <span className="brand-first-letter">J</span>
  <span className="brand-rest">oe</span>
</div>

          {/* Right Links (desktop only) */}
      <ul className="nav-links">
  <li><a href="#resume">Resume</a></li>
  <li><a href="#projects">Project</a></li>
  <li><a href="#contact">Contact Us</a></li>
</ul>

          {/* Mobile Toggle Icon */}
          <button
            className="mobile-menu-icon"
            onClick={toggleMenu}
            aria-expanded={isMobile}
            aria-label={isMobile ? "Close menu" : "Open menu"}
          >
            {isMobile ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* ✅ Mobile dropdown below navbar with animation */}
      <div className={`mobile-dropdown ${isMobile ? "open" : ""}`}>
       <ul className="nav-links-mobile" onClick={handleClose}>
  <li><a href="#home">Home</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="#service">Service</a></li>
  <li><a href="#resume">Resume</a></li>
  <li><a href="#projects">Project</a></li>
  <li><a href="#contact">Contact Us</a></li>
</ul>

      </div>
    </div>
  );
};

export default Navbar;
