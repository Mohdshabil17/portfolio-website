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

const HOW_I_WORK = [
  {
    title: "Keep code simple",
    detail: "Write small, readable components and functions that are easy to explain and maintain.",
  },
  {
    title: "Test the API before the UI",
    detail: "Verify database models, validation, and endpoints first so the frontend connects to reliable data.",
  },
  {
    title: "Write clear commits",
    detail: "Keep secrets out of version control and organize changes cleanly across backend and frontend.",
  },
  {
    title: "Document how to run it",
    detail: "Include environment templates and setup steps so anyone can run the project locally.",
  },
];

const TECHNOLOGY_GROUPS = [
  {
    category: "Frontend",
    skills: [
      "React.js",
      "React Router",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "RESTful API Design",
      "JWT Authentication",
      "Node.js",
      "Express.js",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"],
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
    skills: ["Git/GitHub", "Docker", "Postman", "Vercel", "Render", "Neon"],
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
      {/* About me: 3 short paragraphs */}
      <div className="page-intro">
        <span className="section-eyebrow">03 ABOUT</span>
        <h1>About</h1>
        <div className="about-paragraphs">
          <p className="about-summary">
            I am Shabil Sheikh, a Full Stack Developer based in Dubai, UAE. I
            completed my Bachelor of Computer Applications (BCA) at Srinivas
            University in 2026 with a CGPA of 8.29, and worked as a Full Stack
            Development Intern at Komquest Solutions from Jan 2026 to Aug 2026.
          </p>
          <p className="about-summary">
            I have built full-stack applications across React, Node.js/Express,
            FastAPI, PostgreSQL, and MySQL, including Smart Parking Advisor,
            Corporate Equipment Rental Platform, Casa Luxe Dubai, and EduAssess.
          </p>
          <p className="about-summary">
            Right now, I am deepening my Python, FastAPI, and AI/agentic
            development skills, including building multi-agent workflows with the
            Model Context Protocol (MCP).
          </p>
        </div>
      </div>

      {/* How I work */}
      <section className="section-space">
        <h2 className="section-title">How I work</h2>
        <div className="two-col-grid">
          {HOW_I_WORK.map((principle) => (
            <div key={principle.title} className="surface-card principle-card">
              <h3>{principle.title}</h3>
              <p className="muted-text">{principle.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="section-space">
        <h2 className="section-title">Experience</h2>
        <Timeline items={EXPERIENCE} />
      </section>

      {/* Education & Languages */}
      <section className="section-space two-col-grid">
        <div>
          <h2 className="section-title">Education</h2>
          <Timeline items={EDUCATION} />
        </div>

        <div>
          <h2 className="section-title">Languages</h2>
          <div className="surface-card languages-card">
            <div className="tag-row">
              {LANGUAGES.map((lang) => (
                <span key={lang} className="tag-chip">
                  {lang}
                </span>
              ))}
            </div>
            <p className="muted-text" style={{ marginTop: "16px" }}>
              Dubai, UAE · UAE residence visa · Immediate joining.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="section-space">
        <h2 className="section-title">Technologies</h2>
        <div className="two-col-grid">
          {TECHNOLOGY_GROUPS.map((group) => (
            <div key={group.category} className="surface-card toolkit-card">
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
