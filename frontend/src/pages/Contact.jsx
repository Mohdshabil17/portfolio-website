import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <section className="container page-section">
      <motion.div
        className="page-intro"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <span className="section-eyebrow">Contact</span>
        <h1>Let&apos;s build something together</h1>
        <p className="muted-text">
          Send a message using the form below — it is validated by FastAPI and saved
          directly to PostgreSQL.
        </p>
      </motion.div>

      <div className="contact-grid">
        <ContactForm />

        <motion.aside
          className="glass-card contact-info-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <h3>Direct details</h3>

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
            <span className="detail-label">Location &amp; Visa</span>
            <span>Dubai, UAE · UAE residence visa · Immediate joining</span>
          </div>

          <div className="contact-detail">
            <span className="detail-label">Links</span>
            <div className="tag-row">
              <a
                href="https://github.com/Mohdshabil17"
                target="_blank"
                rel="noreferrer"
                className="tag-chip link-chip"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/shabil-sheik-a466983a5"
                target="_blank"
                rel="noreferrer"
                className="tag-chip link-chip"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
