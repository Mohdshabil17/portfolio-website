import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="nav-logo">
            Shabil Sheikh<span className="orange-dot" aria-hidden="true" />
          </span>
          <p className="footer-note">Dubai, UAE · Built with React, FastAPI &amp; PostgreSQL</p>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/Mohdshabil17"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shabil-sheik-a466983a5"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:shabilsheikh1717@gmail.com">Email</a>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
