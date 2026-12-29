
import { useState } from "react";
import {
  ArrowDown, ArrowRight, Award, BookOpen, Code2,
  ExternalLink, GraduationCap, Layers, Mail,
  MapPin, Menu, Server, Sparkles, X
} from "lucide-react";
import "./App.css";

function Github({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.82.09-.64.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-1.99 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.95c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.71 1.03 1.6 1.03 2.7 0 3.85-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.6c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
const skills = [
  { title: "Programming", icon: Code2, items: ["Java", "Python", "SQL"] },
  { title: "Web & Backend", icon: Server, items: ["HTML", "CSS", "FastAPI"] },
  { title: "Generative AI", icon: Sparkles, items: ["RAG", "IBM watsonx.ai", "Granite", "ChromaDB"] },
  { title: "Developer Tools", icon: Layers, items: ["Git", "GitHub", "Docker"] }
];

const projects = [
  {
    title: "PrepPilot AI",
    type: "Featured Project",
    description: "An intelligent interview preparation platform that generates role-specific questions and evaluates candidate answers using Generative AI and RAG.",
    features: [
      "AI-powered interview question generation",
      "Automated answer evaluation and feedback",
      "Semantic retrieval using a vector database",
      "REST APIs built with FastAPI"
    ],
    tech: ["Python", "FastAPI", "IBM Granite", "ChromaDB", "Docker"],
    github: "https://github.com/manojdgmanu144-a11y/PrepPilot-AI"
  },
  {
    title: "Cloud Attendance Management System",
    type: "Software Engineering Project",
    description: "An attendance management system designed to simplify attendance recording, organization and monitoring.",
    features: [
      "Digital attendance management",
      "Organized student records",
      "Simplified attendance monitoring"
    ],
    tech: ["Web Development", "Cloud Computing"],
    github: ""
  },
  {
    title: "Renewable Energy Data Analytics",
    type: "Data Engineering Project",
    description: "A data processing project exploring renewable energy datasets using distributed data technologies.",
    features: [
      "Large-scale data processing",
      "Structured data analysis using Hive",
      "Renewable energy insights"
    ],
    tech: ["Apache Hadoop", "Apache Hive"],
    github: ""
  }
];

const achievements = [
  { title: "IBM SkillsBuild Internship", description: "Agentic AI and RAG-based application development." },
  { title: "AWS Innovation Challenge 2026", description: "30-hour hackathon participation." },
  { title: "Redrob AI Campus Assessment", description: "Scored 807 out of 1000." },
  { title: "Technical Certifications", description: "Cisco AI, Cyber Ops and Infosys Data Analysis with Python." }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = ["About", "Skills", "Projects", "Experience", "Achievements", "Contact"];

  return (
    <div className="portfolio">
      <header className="header">
        <nav className="nav container">
          <a className="logo" href="#">Manoj<span>.</span></a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {links.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-content">
            <div className="availability">
              <span /> Open to internship opportunities
            </div>

            <p className="intro">Hi, I'm Manoj D G</p>

            <h1>
              Building software.<br />
              <span>Engineering with AI.</span>
            </h1>

            <p className="hero-description">
              Computer Science Engineering student passionate about
              software development, backend engineering and intelligent
              applications that solve real-world problems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn primary">
                Explore Projects <ArrowRight size={18} />
              </a>
              <a href="/resume.pdf" className="btn secondary" download>
                <ArrowDown size={18} /> Download Resume
              </a>
            </div>

            <div className="socials">
              <a
                href="https://github.com/manojdgmanu144-a11y"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
            </div>
          </div>

          <div className="profile-card">
            <div className="profile-icon"><Code2 size={38} /></div>
            <h3>Software Developer</h3>
            <p>B.E. Computer Science Engineering</p>
            <div className="profile-divider" />
            <div className="profile-detail">
              <span>CGPA</span><strong>8.45</strong>
            </div>
            <div className="profile-detail">
              <span>Graduation</span><strong>2028</strong>
            </div>
            <div className="profile-detail">
              <span>Location</span><strong>Bengaluru, India</strong>
            </div>
          </div>
        </section>

        <section id="about" className="section container">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>Engineering with purpose.</h2>
          <p className="section-description">
            I am a Computer Science Engineering student at Sapthagiri NPS
            University, Bengaluru. My primary goal is to build reliable
            software applications while exploring how Generative AI can
            improve real-world systems.
          </p>

          <div className="about-grid">
            <div className="info-card">
              <GraduationCap />
              <h3>Education</h3>
              <p>B.E. Computer Science Engineering</p>
              <p>Sapthagiri NPS University</p>
              <strong>CGPA: 8.45</strong>
            </div>
            <div className="info-card">
              <BookOpen />
              <h3>Career Focus</h3>
              <p>Software Development</p>
              <p>Backend Engineering</p>
              <p>Generative AI Applications</p>
            </div>
            <div className="info-card">
              <MapPin />
              <h3>Location</h3>
              <p>Bengaluru, Karnataka</p>
              <p>India</p>
              <p>Expected graduation: 2028</p>
            </div>
          </div>
        </section>

        <section id="skills" className="section container">
          <p className="eyebrow">02 / TECHNICAL SKILLS</p>
          <h2>My technical toolkit.</h2>
          <p className="section-description">
            Technologies I use to learn, build and solve engineering problems.
          </p>

          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <div className="info-card" key={title}>
                <Icon />
                <h3>{title}</h3>
                <div className="tags">
                  {items.map(item => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section container">
          <p className="eyebrow">03 / PROJECTS</p>
          <h2>What I've built.</h2>
          <p className="section-description">
            Practical projects combining software development, AI and data technologies.
          </p>

          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.title}>
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <ul>
                  {project.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>

                <div className="tags">
                  {project.tech.map(item => <span key={item}>{item}</span>)}
                </div>

                {project.github && (
                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View GitHub Repository <ExternalLink size={16} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section container">
          <p className="eyebrow">04 / EXPERIENCE</p>
          <h2>Learning through real projects.</h2>

          <div className="experience-card">
            <Award size={32} />
            <div>
              <p className="project-type">IBM SkillsBuild Internship</p>
              <h3>PrepPilot AI â€” Intelligent Interview Trainer</h3>
              <p>
                Built a project using Retrieval-Augmented Generation,
                IBM Granite, ChromaDB and FastAPI to generate interview
                questions and evaluate candidate responses.
              </p>
            </div>
          </div>
        </section>

        <section id="achievements" className="section container">
          <p className="eyebrow">05 / ACHIEVEMENTS</p>
          <h2>Beyond the classroom.</h2>

          <div className="achievement-grid">
            {achievements.map(item => (
              <div className="info-card" key={item.title}>
                <Award />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section container">
          <div className="contact-card">
            <p className="eyebrow">06 / CONTACT</p>
            <h2>Let's build something meaningful.</h2>
            <p>
              Open to software engineering internships, collaboration
              and learning opportunities.
            </p>
            <a
              className="btn primary"
              href="https://github.com/manojdgmanu144-a11y"
              target="_blank"
              rel="noreferrer"
            >
              Connect on GitHub <Github size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>Â© {new Date().getFullYear()} Manoj D G</p>
          <p>Built with React & Vite.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;


