import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { fetchProjects } from "../api/client";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProjects = useCallback(() => {
    setLoading(true);
    setError("");
    fetchProjects()
      .then((data) => setProjects(data))
      .catch((err) => setError(err.message || "Could not reach the server"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  return (
    <motion.section
      className="container page-section"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="page-intro">
        <span className="section-eyebrow">02 SELECTED WORK</span>
        <h1>Projects</h1>
        <p className="muted-text">
          Loaded from PostgreSQL via <code>GET /projects</code>. Select a project to view details.
        </p>
      </div>

      <div className="project-list surface-card">
        {loading && <p className="status-text muted-text">Loading projects...</p>}

        {error && (
          <div className="error-box">
            <p className="status-text error">{error}</p>
            <button type="button" className="btn-primary" onClick={loadProjects}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="status-text muted-text">No projects found in the database yet.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div>
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>

      <p className="other-work-note muted-text">
        Other work and smaller practice repositories are on{" "}
        <a
          href="https://github.com/Mohdshabil17"
          target="_blank"
          rel="noreferrer"
          className="inline-accent-link"
        >
          GitHub ↗
        </a>
        .
      </p>
    </motion.section>
  );
}
