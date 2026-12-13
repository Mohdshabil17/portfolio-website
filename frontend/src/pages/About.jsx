import { motion } from "framer-motion";
import Timeline from "../components/Timeline";

const EXPERIENCE = [
  {
    title: "Full Stack Development Intern",
    organization: "Komquest Solutions",
    period: "Jan 2026 to Aug 2026",
    points: [
      "Built and maintained responsive front-end features using HTML, CSS, JavaScript and React.js, with consistent behavior across devices.",
      "Helped debug existing code, resolve UI issues and prepare internal documentation.",
      "Worked with the development team to turn requirements into working front-end features.",
    ],
  },
];

const EDUCATION = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    organization: "Srinivas University · CGPA 8.29",
    period: "2026",
  },
];

const LANGUAGES = ["English", "Hindi", "Kannada", "Malayalam"];

const TOOLKIT_GROUPS = [
  {
    category: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "React Router",
      "Responsive Web Design",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "RESTful API Design",
      "JWT Authentication",
    ],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    category: "AI / Emerging",
    skills: [
      "Model Context Protocol (MCP)",
      "Multi-agent system design",
      "Learning LLM/GenAI application development",
    ],
  },
  {
    category: "Tools",
    skills: ["Git/GitHub", "Docker", "Postman"],
  },
];

export default function About() {
  return (
    <motion.div
      className="container page-section"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Top About Intro */}
      <div className="page-intro">
        <span className="section-eyebrow">About</span>
        <h1 className="about-headline">
          Full-stack developer, growing into{" "}
          <span className="accent-text">AI and agentic development.</span>
        </h1>
        <p className="about-summary">
          Full Stack Developer with hands-on experience building responsive
          front-ends with React.js and backend services with Node.js/Express.js.
          Has independently built multiple full-stack projects spanning
          FastAPI/PostgreSQL and a Python-based multi-agent system using the
          Model Context Protocol (MCP), and is actively deepening Python and
          AI/agentic development skills.
        </p>
      </div>

      {/* Experience Timeline */}
      <section className="section-space">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">Where I&apos;ve worked</h2>
        <Timeline items={EXPERIENCE} />
      </section>

      {/* Education & Languages */}
      <section className="section-space two-col-grid">
        <div>
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic background</h2>
          <Timeline items={EDUCATION} />
        </div>

        <div>
          <span className="section-eyebrow">Languages</span>
          <h2 className="section-title">Spoken languages</h2>
          <div className="glass-card languages-card">
            <div className="tag-row">
              {LANGUAGES.map((lang) => (
                <span key={lang} className="tag-chip">
                  {lang}
                </span>
              ))}
            </div>
            <p className="muted-text" style={{ marginTop: "1rem" }}>
              Based in Dubai, UAE · UAE residence visa · Available for immediate joining.
            </p>
          </div>
        </div>
      </section>

      {/* Grouped Toolkit Skill Pills */}
      <section className="section-space">
        <span className="section-eyebrow">Toolkit</span>
        <h2 className="section-title">Technologies &amp; tools</h2>
        <div className="two-col-grid">
          {TOOLKIT_GROUPS.map((group) => (
            <div key={group.category} className="glass-card toolkit-card">
              <h3>{group.category}</h3>
              <div className="tag-row">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
