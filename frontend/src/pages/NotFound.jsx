import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <motion.section
      className="container page-section"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="glass-card not-found-card">
        <span className="section-eyebrow">404</span>
        <h1>Page not found</h1>
        <p className="muted-text">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link to="/" className="btn-primary-pill">
          <span>Back to Home</span>
          <span className="btn-orange-circle" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </motion.section>
  );
}
