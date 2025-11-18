// Navbar.jsx
// Top navigation with custom logo and links to each page

import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiUser,
  FiLayers,
  FiBookOpen,
  FiGrid,
  FiMail,
} from "react-icons/fi";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        {/* Custom logo with initials */}
        <div className="logo-circle">FH</div>
        <div className="logo-text">
          <span className="logo-name">Feyisayo Habeeb</span>
          <span className="logo-tagline">
            Software Engineering Student • Owner of Triple Tee Fashion
          </span>
        </div>
      </div>

      {/* Navigation links */}
      <nav>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end>
              <FiHome /> <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">
              <FiUser /> <span>About</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects">
              <FiLayers /> <span>Projects</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/education">
              <FiBookOpen /> <span>Education</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/services">
              <FiGrid /> <span>Services</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact">
              <FiMail /> <span>Contact</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
