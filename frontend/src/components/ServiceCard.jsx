import { motion } from "framer-motion";

export default function ServiceCard({ title, description, usage, tags }) {
  return (
    <motion.div
      className="surface-card service-card"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
    >
      <h2>{title}</h2>
      <p>{description}</p>
      {usage && <p className="service-usage">{usage}</p>}
      <div className="tag-row">
        {tags.map((tag) => (
          <span key={tag} className="tag-chip">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
