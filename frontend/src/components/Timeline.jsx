import { motion } from "framer-motion";

export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          className="timeline-item glass-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
        >
          <div className="timeline-header">
            <div>
              <h3>{item.title}</h3>
              <p className="timeline-org">{item.organization}</p>
            </div>
            <span className="tag-chip">{item.period}</span>
          </div>

          {item.points && (
            <ul className="timeline-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  );
}
