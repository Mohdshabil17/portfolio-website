import { motion } from "framer-motion";
import ServiceCard from "../components/ServiceCard";

const SERVICES = [
  {
    title: "Frontend development",
    description:
      "Clean, responsive interfaces built with React and modern CSS that work smoothly across desktop and mobile.",
    tags: ["React.js", "React Router", "Responsive layouts"],
  },
  {
    title: "Backend APIs",
    description:
      "Structured REST APIs with validation, clean data models, and token-based authentication.",
    tags: ["FastAPI", "Node.js", "Express.js", "REST design", "JWT authentication"],
  },
  {
    title: "Databases",
    description:
      "Relational and document database design, querying, and persistence for full-stack applications.",
    tags: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "AI agents (learning)",
    description:
      "Exploring tool-using workflows and multi-agent pipelines built with Python and open protocols.",
    tags: ["Model Context Protocol", "Multi-agent systems in Python"],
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
        <span className="section-eyebrow">What I do</span>
        <h1>Services &amp; capabilities</h1>
        <p className="muted-text">
          End-to-end web development from responsive React interfaces to FastAPI
          and PostgreSQL backends.
        </p>
      </div>

      <div className="two-col-grid">
        {SERVICES.map((service, index) => (
          <ServiceCard key={service.title} {...service} index={index} />
        ))}
      </div>
    </motion.section>
  );
}
