import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container">
        {/* Left: Brand logo with small orange dot */}
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          Shabil Sheikh<span className="orange-dot" aria-hidden="true" />
        </Link>

        {/* Center: Navigation links using React Router NavLink */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/work" onClick={closeMenu}>
            Work
          </NavLink>
          <NavLink to="/services" onClick={closeMenu}>
            Services
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </div>

        {/* Right: Phone number pill + mobile menu button */}
        <div className="nav-actions">
          <a href="tel:0541386769" className="phone-pill">
            054-138-6769
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
