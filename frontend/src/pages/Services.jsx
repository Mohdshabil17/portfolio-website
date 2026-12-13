import { motion } from "framer-motion";
import ServiceCard from "../components/ServiceCard";

const EXPERTISE_ITEMS = [
  {
    title: "Frontend development",
    description:
      "Responsive user interfaces built with modern React, routing, and clean CSS.",
    usage:
      "Used React.js and React Router to build multi-page interfaces and dashboards in Corporate Equipment Rental Platform, Smart Parking Advisor, and EduAssess.",
    tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "React Router"],
  },
  {
    title: "Backend APIs",
    description:
      "REST APIs with input validation, structured data models, and JWT authentication.",
    usage:
      "Built REST APIs with FastAPI and JWT authentication in Corporate Equipment Rental Platform, and with Node.js and Express.js in EduAssess.",
    tags: ["Python", "FastAPI", "Node.js", "Express.js", "JWT Authentication"],
  },
  {
    title: "Databases",
    description:
      "Schema design, queries, and persistent storage across relational and document databases.",
    usage:
      "Used PostgreSQL with SQLAlchemy in Corporate Equipment Rental Platform, MySQL in EduAssess, and Supabase in Casa Luxe Dubai.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "SQLAlchemy"],
  },
  {
    title: "AI agents (learning)",
    description:
      "Multi-agent pipelines and tool integration in Python using open protocols.",
    usage:
      "Built a 4-agent pipeline (Sensor, Analyzer, Planner, Notifier) using Python, FastAPI, and the Model Context Protocol in Smart Parking Advisor.",
    tags: ["Python", "FastAPI", "Model Context Protocol (MCP)", "Multi-agent systems"],
  },
];

export default function Services() {
  return (
    <motion.section
      className="container page-section"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="page-intro">
        <span className="section-eyebrow">01 EXPERTISE</span>
        <h1>Expertise</h1>
        <p className="muted-text">
          Full stack web development across React front-ends and Python or Node.js back-ends.
        </p>
      </div>

      <div className="two-col-grid">
        {EXPERTISE_ITEMS.map((item) => (
          <ServiceCard key={item.title} {...item} />
        ))}
      </div>
    </motion.section>
  );
}
