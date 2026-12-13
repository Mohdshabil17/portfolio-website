import { motion } from "framer-motion";
import Timeline from "../components/Timeline";
import portraitImg from "../assets/shabil-portrait.png";

const EXPERIENCE = [
  {
    title: "Full Stack Development Intern",
    organization: "Komquest Solutions",
    period: "Jan 2026 - Aug 2026",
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

const TOOLKIT_SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "React.js",
  "React Router",
  "Responsive Web Design",
  "Node.js",
  "Express.js",
  "Python",
  "FastAPI",
  "RESTful API Design",
  "JWT Authentication",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Model Context Protocol (MCP)",
  "Multi-agent system design",
  "Git/GitHub",
  "Docker",
  "Postman",
];

export default function About() {
  return (
    <div className="container page-section">
      {/* Top About Hero with Portrait and Floating Chips */}
      <div className="about-hero">
        <motion.div
          className="about-hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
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
        </motion.div>

        <motion.div
          className="about-portrait-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <img
            src={portraitImg}
            alt="Shabil Sheikh"
            className="about-portrait"
          />
          <span className="floating-chip chip-top-left">React</span>
          <span className="floating-chip chip-top-right">FastAPI</span>
          <span className="floating-chip chip-bottom-left">PostgreSQL</span>
          <span className="floating-chip chip-bottom-right accent-chip">
            Open to work
          </span>
        </motion.div>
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

      {/* Scrolling Toolkit Marquee */}
      <section className="section-space">
        <span className="section-eyebrow">Toolkit</span>
        <h2 className="section-title">Technologies &amp; tools</h2>
        <div className="marquee-wrapper glass-card">
          <div className="marquee-track">
            {/* Render list twice so the horizontal scroll loops seamlessly */}
            {[...TOOLKIT_SKILLS, ...TOOLKIT_SKILLS].map((skill, idx) => (
              <span key={`${skill}-${idx}`} className="tag-chip marquee-pill">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
