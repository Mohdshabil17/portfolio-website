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
        {/* Left: Name */}
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          Shabil Sheikh<span className="orange-dot" aria-hidden="true" />
        </Link>

        {/* Center: Navigation links */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/work" onClick={closeMenu}>
            Work
          </NavLink>
          <NavLink to="/services" onClick={closeMenu}>
            Expertise
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
          <Link to="/contact" className="mobile-cta-link" onClick={closeMenu}>
            Let&apos;s talk
          </Link>
        </div>

        {/* Right: Small "Let's talk" button + mobile hamburger button */}
        <div className="nav-actions">
          <Link to="/contact" className="nav-cta-btn">
            Let&apos;s talk
          </Link>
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
