import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { fetchProjectById } from "../api/client";

/**
 * Extra details derived strictly from CV facts and observed GitHub repo contents/READMEs.
 * Note: smart-parking-mcp-agents and EduAssess did not have a README in GitHub,
 * so their points below use only the CV description and observed repo folder names.
 */
const PROJECT_DETAILS = {
  "Smart Parking Advisor": {
    built: [
      "Built a 4-agent pipeline (Sensor, Analyzer, Planner, Notifier) using the Model Context Protocol in Python and FastAPI.",
      "Added automatic rerouting when a recommended parking lot fills up.",
      "Created a FastAPI gateway alongside a React and TypeScript dashboard for live lot status, parking requests, and notifications.",
    ],
    learned: [
      "Fixed a state-persistence bug by moving from in-memory state to JSON-file-backed storage.",
      "Learned how to coordinate multiple independent agent modules behind a single FastAPI gateway.",
    ],
  },
  "Corporate Equipment Rental Platform": {
    built: [
      "Built a React 19 + Vite frontend using React Router, Axios, Framer Motion, and react-hook-form.",
      "Built a FastAPI backend with SQLAlchemy models, PostgreSQL persistence (with SQLite fallback for local dev), and JWT authentication.",
      "Structured the repository into separate frontend and backend folders with environment-based configuration.",
    ],
    learned: [
      "Practiced connecting a multi-page React frontend to a FastAPI + PostgreSQL REST API.",
      "Structured authentication and database initialization cleanly for local development.",
    ],
  },
  "Casa Luxe Dubai": {
    built: [
      "Built a website, lead capture system, and protected admin dashboard for Casa Luxe in Dubai (custom and ready-made curtains and sofas).",
      "Connected the app to Supabase for lead storage and photo uploads (`lead-photos` bucket).",
      "Implemented an admin lead management and deletion flow (`/admin` and `DELETE /api/admin/leads/<id>`).",
    ],
    learned: [
      "Designed a data-deletion workflow covering both database rows and uploaded storage files.",
      "Handled environment configuration cleanly using `.env.local` and `.env.example`.",
    ],
  },
  EduAssess: {
    built: [
      "Built an assignment and grading platform as a final-year academic project.",
      "Created the frontend with React (Vite) and the backend API with Node.js and Express.js.",
      "Implemented MySQL database persistence with JWT and bcrypt user authentication.",
    ],
    learned: [
      "Practiced password hashing with bcrypt and token-based route protection with JWT.",
      "Connected an Express.js REST API to a relational MySQL schema.",
    ],
  },
};

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProject = useCallback(() => {
    setLoading(true);
    setError("");
    fetchProjectById(id)
      .then((data) => setProject(data))
      .catch((err) => setError(err.message || "Could not reach the server"))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  const tags = project?.tech_stack
    ? project.tech_stack.split(",").map((tag) => tag.trim()).filter(Boolean)
    : [];

  const extra = project ? PROJECT_DETAILS[project.title] : null;

  return (
    <motion.section
      className="container page-section"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Link to="/work" className="back-link">
        ← Back to Work
      </Link>

      {loading && <p className="status-text muted-text">Loading project...</p>}

      {error && (
        <div className="surface-card detail-card">
          <p className="status-text error">{error}</p>
          <div className="hero-actions" style={{ marginTop: "16px" }}>
            <button type="button" className="btn-primary" onClick={loadProject}>
              Retry
            </button>
            <Link to="/work" className="btn-secondary">
              All projects
            </Link>
          </div>
        </div>
      )}

      {!loading && !error && project && (
        <article className="surface-card detail-card">
          <span className="section-eyebrow">PROJECT DETAILS</span>
          <h1 className="detail-title">{project.title}</h1>

          <div className="tag-row" style={{ marginBottom: "24px" }}>
            {tags.map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="detail-section">
            <h2>What it is</h2>
            <p className="muted-text">{project.description}</p>
          </div>

          {extra?.built && (
            <div className="detail-section">
              <h2>What I built</h2>
              <ul className="detail-list">
                {extra.built.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {extra?.learned && (
            <div className="detail-section">
              <h2>Challenges and what I learned</h2>
              <ul className="detail-list">
                {extra.learned.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {(project.github_url || project.live_url) && (
            <div className="hero-actions" style={{ marginTop: "24px" }}>
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  View on GitHub ↗
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  Live site ↗
                </a>
              )}
            </div>
          )}
        </article>
      )}
    </motion.section>
  );
}
