import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-note">Shabil Sheikh · Dubai, UAE</p>

        <div className="footer-groups">
          <div className="footer-links" aria-label="Page links">
            <Link to="/work">Work</Link>
            <Link to="/services">Expertise</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-links" aria-label="External and CV links">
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
            <a href="/Shabil_Sheikh_CV.pdf" download="Shabil_Sheikh_CV.pdf">
              Download CV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
