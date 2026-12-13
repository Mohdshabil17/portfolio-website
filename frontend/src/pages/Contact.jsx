import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <motion.section
      className="container page-section"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="page-intro">
        <span className="section-eyebrow">04 CONTACT</span>
        <h1>Contact</h1>
        <p className="muted-text">
          Available for immediate joining. UAE residence visa.
        </p>
        <p className="muted-text" style={{ marginTop: "4px" }}>
          I usually reply within a day.
        </p>
      </div>

      <div className="contact-grid">
        <ContactForm />

        <aside className="surface-card contact-info-card">
          <h2>Direct links</h2>

          <div className="contact-detail">
            <span className="detail-label">Email</span>
            <a href="mailto:shabilsheikh1717@gmail.com">
              shabilsheikh1717@gmail.com
            </a>
          </div>

          <div className="contact-detail">
            <span className="detail-label">Phone</span>
            <a href="tel:0541386769">054-138-6769</a>
          </div>

          <div className="contact-detail">
            <span className="detail-label">GitHub</span>
            <a
              href="https://github.com/Mohdshabil17"
              target="_blank"
              rel="noreferrer"
            >
              github.com/Mohdshabil17 ↗
            </a>
          </div>

          <div className="contact-detail">
            <span className="detail-label">LinkedIn</span>
            <a
              href="https://www.linkedin.com/in/shabil-sheik-a466983a5"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/shabil-sheik-a466983a5 ↗
            </a>
          </div>
        </aside>
      </div>
    </motion.section>
  );
}
