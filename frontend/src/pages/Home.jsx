import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Hero from "../components/Hero";

const WHAT_I_DO_LINKS = [
  {
    eyebrow: "01 WORK",
    title: "Selected projects",
    description:
      "Full-stack web apps and multi-agent Python systems backed by PostgreSQL and MySQL.",
    to: "/work",
    cta: "Browse projects",
  },
  {
    eyebrow: "02 EXPERTISE",
    title: "Technical stack",
    description:
      "React interfaces, FastAPI and Express REST APIs, relational databases, and MCP agents.",
    to: "/services",
    cta: "View expertise",
  },
  {
    eyebrow: "03 ABOUT",
    title: "Background",
    description:
      "BCA graduate (2026) and Full Stack Development Intern based in Dubai, UAE.",
    to: "/about",
    cta: "Read about me",
  },
];

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Hero />

      {/* "What I do" 3-card strip linking to Work, Expertise, and About */}
      <section className="container what-i-do-strip">
        <div className="strip-header">
          <span className="section-eyebrow">WHAT I DO</span>
        </div>

        <div className="three-col-grid">
          {WHAT_I_DO_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className="surface-card strip-card">
              <span className="section-eyebrow">{item.eyebrow}</span>
              <h2>{item.title}</h2>
              <p className="muted-text">{item.description}</p>
              <span className="strip-link">{item.cta} →</span>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
