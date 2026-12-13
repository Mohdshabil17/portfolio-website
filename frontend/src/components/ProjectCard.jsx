import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProjectCard({ project, index = 0 }) {
  // Split comma-separated tech_stack string into individual tag chips
  const tags = project.tech_stack
    ? project.tech_stack.split(",").map((tag) => tag.trim()).filter(Boolean)
    : [];

  const rowNumber = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      className="project-row"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
    >
      <div className="project-row-num">{rowNumber}</div>

      <div className="project-row-body">
        <div className="project-row-header">
          <h2>
            <Link to={`/work/${project.id}`} className="project-title-link">
              {project.title}
            </Link>
          </h2>

          <div className="project-row-links">
            <Link to={`/work/${project.id}`} className="project-detail-link">
              View details →
            </Link>
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="project-github-link"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>

        <p className="project-desc">{project.description}</p>

        <div className="tag-row">
          {tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
