import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      {/* Faint outlined background word */}
      <div className="hero-watermark" aria-hidden="true">
        SHABIL
      </div>

      <div className="container hero-inner">
        <div className="hero-top-meta">
          <span>SHABIL SHEIKH / PORTFOLIO</span>
          <span>DUBAI, UAE</span>
        </div>

        <div className="hero-grid">
          {/* Left column: Headline, intro, currently line, and CTA buttons */}
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <h1 className="hero-title">
              Full stack development, built end to end.
            </h1>

            <p className="hero-subtitle">
              I build React front-ends and FastAPI and PostgreSQL back-ends.
            </p>

            <p className="hero-currently">
              <strong>Currently:</strong> Deepening Python and AI agent development
              (Model Context Protocol).
            </p>

            <div className="hero-actions">
              <Link to="/work" className="btn-primary">
                View my work
              </Link>
              <Link to="/contact" className="btn-secondary">
                Get in touch
              </Link>
              {/* Place Shabil_Sheikh_CV.pdf inside frontend/public/ */}
              <a
                href="/Shabil_Sheikh_CV.pdf"
                download="Shabil_Sheikh_CV.pdf"
                className="btn-secondary"
              >
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right column: Small "Open to work" card */}
          <motion.div
            className="hero-side"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <div className="surface-card availability-card">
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
      </div>
    </section>
  );
}
