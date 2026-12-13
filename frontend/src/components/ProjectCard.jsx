import { motion } from "framer-motion";

export default function ProjectCard({ project, index = 0 }) {
  // Split comma-separated tech_stack string into individual tag chips
  const tags = project.tech_stack
    ? project.tech_stack.split(",").map((tag) => tag.trim()).filter(Boolean)
    : [];

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div className="project-card-top">
        <h3>{project.title}</h3>
        <span className="project-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <p className="project-desc">{project.description}</p>

      <div className="tag-row">
        {tags.map((tag) => (
          <span key={tag} className="tag-chip dark-chip">
            {tag}
          </span>
        ))}
      </div>

      {(project.github_url || project.live_url) && (
        <div className="project-links">
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      )}
    </motion.article>
  );
}
