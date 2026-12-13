import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  // Close mobile dropdown when tapping/clicking outside the navbar
  useEffect(() => {
    if (!menuOpen) return;

    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [menuOpen]);

  return (
    <header className="navbar-wrapper">
      <nav ref={navRef} className="navbar container" aria-label="Main navigation">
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
          <a href="tel:0541386769" className="mobile-phone-link" onClick={closeMenu}>
            054-138-6769
          </a>
        </div>

        {/* Right: Phone number pill + mobile hamburger button */}
        <div className="nav-actions">
          <a href="tel:0541386769" className="phone-pill">
            054-138-6769
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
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
