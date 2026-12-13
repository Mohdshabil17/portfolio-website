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
        <span className="section-eyebrow">Work</span>
        <h1>Projects loaded live from PostgreSQL</h1>
        <p className="muted-text">
          Every project card below is fetched from the FastAPI backend via{" "}
          <code>GET /projects</code>.
        </p>
      </div>

      <div className="dark-section">
        {loading && <p className="status-text light-muted">Loading projects...</p>}

        {error && (
          <div className="error-box">
            <p className="status-text error">{error}</p>
            <button
              type="button"
              className="btn-primary-pill light-pill"
              onClick={loadProjects}
            >
              <span>Retry</span>
              <span className="btn-orange-circle" aria-hidden="true">
                ↻
              </span>
            </button>
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="status-text light-muted">No projects found in the database yet.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="two-col-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
