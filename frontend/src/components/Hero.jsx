import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import portraitImg from "../assets/shabil-portrait.png";

export default function Hero() {
  return (
    <section className="hero">
      {/* Very large, faint outlined background watermark */}
      <div className="hero-watermark" aria-hidden="true">
        SHABIL
      </div>

      <div className="hero-grid container">
        {/* Left column: Intro text and CTA buttons */}
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="hero-label">Full Stack Developer</span>

          <h1 className="hero-title">
            Building reliable products{" "}
            <span className="hero-title-light">from API to interface.</span>
          </h1>

          <p className="hero-subtitle">
            React, FastAPI and PostgreSQL. Based in Dubai, UAE.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="btn-primary-pill">
              <span>Let&apos;s talk</span>
              <span className="btn-orange-circle" aria-hidden="true">
                →
              </span>
            </Link>

            <Link to="/work" className="btn-text-link">
              View work <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>

        {/* Center/Right: Portrait cutout (no CSS filters applied) */}
        <motion.div
          className="hero-portrait-wrap"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <img
            src={portraitImg}
            alt="Shabil Sheikh"
            className="hero-portrait"
          />

          {/* Bottom-right glass availability card */}
          <div className="glass-card availability-card">
            <div className="availability-header">
              <span className="availability-dot" aria-hidden="true" />
              <strong>Open to work</strong>
            </div>

            <div className="availability-bar" aria-hidden="true">
              <div className="availability-bar-fill" />
            </div>

            <div className="tag-row">
              <span className="tag-chip">Immediate joining</span>
              <span className="tag-chip">UAE residence visa</span>
              <span className="tag-chip">Dubai</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
