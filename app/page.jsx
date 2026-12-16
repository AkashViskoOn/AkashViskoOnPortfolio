"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    name: "HummingBird",
    type: "Realtime Communication Platform",
    description:
      "A connected communication ecosystem spanning web, mobile, backend APIs and realtime messaging infrastructure.",
    stack: ["Nuxt 4", "Vue 3", "Flutter", "CodeIgniter 4", "Node.js", "Socket.IO"],
    tags: ["Web", "Mobile", "Realtime"],
  },
  {
    number: "02",
    name: "Fraction Realty",
    type: "Fractional Real Estate Investment",
    description:
      "A property investment platform with investor onboarding, KYC workflows, fractional tickets, launch management and payment integrations.",
    stack: ["Next.js", "React", "PHP", "CodeIgniter 4", "MySQL", "Razorpay"],
    tags: ["Fintech", "Real Estate"],
  },
  {
    number: "03",
    name: "Visko Real Estate",
    type: "Real Estate Discovery Platform",
    description:
      "A modern real estate experience for India and Dubai, with property discovery, detailed listings, filters and user activity flows.",
    stack: ["Next.js", "React", "Tailwind CSS", "GSAP", "CodeIgniter 4", "MySQL"],
    tags: ["Web", "Real Estate"],
  },
  {
    number: "04",
    name: "Visko Group",
    type: "Corporate Website",
    description:
      "A responsive corporate web experience focused on clear information architecture, polished UI and maintainable application flows.",
    stack: ["React", "PHP", "CodeIgniter", "MySQL"],
    tags: ["Web", "Corporate"],
  },
  {
    number: "05",
    name: "Visko HR",
    type: "HR & Recruitment Platforms",
    description:
      "Web experiences for HR services across India and Dubai, designed around accessible interfaces and practical business workflows.",
    stack: ["React", "Next.js", "PHP", "CodeIgniter", "MySQL"],
    tags: ["Web", "Business"],
  },
  {
    number: "06",
    name: "Visko eServe",
    type: "Digital Services Platform",
    description:
      "A digital services web project contributing to frontend experience, backend integration and application functionality.",
    stack: ["React", "PHP", "CodeIgniter", "MySQL"],
    tags: ["Web", "Services"],
  },
];

const skills = [
  ["Frontend", "React.js", "Next.js", "Vue.js", "Nuxt 3 / 4", "JavaScript", "TypeScript"],
  ["UI Engineering", "Tailwind CSS", "Bootstrap 5", "HTML5", "CSS3", "GSAP", "Lenis"],
  ["Backend", "PHP", "CodeIgniter 4", "Node.js", "Express.js", "REST APIs", "Socket.IO"],
  ["Mobile & Data", "Flutter", "Dart", "MySQL", "Firebase", "Hive", "GetX"],
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Web", "Mobile", "Realtime", "Real Estate"];
  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.tags.includes(activeFilter)
  );

  return (
    <main>
      <div className="noise" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Akash Mokhle home">
          <span className="brand-mark">A<span>.</span></span>
          <span>AKASH MOKHLE</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "CLOSE −" : "MENU +"}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-cta" href="mailto:hello@akashmokhle.dev">Let’s talk <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-kicker"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="kicker-line" /></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">FULL-STACK DEVELOPER & UI/UX DESIGNER</p>
            <h1>Building digital<br /><span className="outline-text">things that</span><br /><span className="accent-text">move people.</span></h1>
            <p className="hero-description">
              I’m Akash — a developer who enjoys turning complex ideas into clean,
              useful and engaging digital experiences across web and mobile.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <Arrow diagonal /></a>
              <a className="button button-quiet" href="#contact">Get in touch <Arrow /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract developer portfolio graphic">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="hero-monogram">A<span>.</span></div>
            <div className="floating-card card-code"><span className="code-dot" /> <span>const</span> ideas = build();</div>
            <div className="floating-card card-stack">DESIGN <b>×</b> ENGINEERING</div>
            <div className="art-caption"><span>INDIA</span><span>CREATING WITH PURPOSE · 2026</span></div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE <span className="scroll-arrow">↓</span></span>
          <span className="hero-index">01 / 04</span>
        </div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-label"><span>01</span> / A LITTLE INTRO</div>
        <div className="intro-content">
          <h2>I bridge the gap between <span className="muted-text">thoughtful design</span> and <span className="accent-text">solid engineering.</span></h2>
          <div className="intro-bottom">
            <p>
              From shaping interfaces to building APIs and database-backed
              workflows, I like being involved in the complete product journey.
              My focus is on practical solutions that feel intuitive, perform
              reliably and look considered.
            </p>
            <div className="stat-block"><strong>Full-cycle</strong><span>Design · Develop · Deliver</span></div>
          </div>
        </div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div><div className="section-label"><span>02</span> / SELECTED WORK</div><h2>Things I’ve <span className="accent-text">built.</span></h2></div>
          <p>A selection of platforms and products I’ve contributed to — from early UI concepts to production-ready functionality.</p>
        </div>
        <div className="filter-row" aria-label="Filter projects">
          {filters.map((filter) => (
            <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>
          ))}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-visual">
                <span className="project-number">/{project.number}</span>
                <div className="project-glyph">{project.name.slice(0, 1)}<span>↗</span></div>
                <span className="visual-caption">{project.type}</span>
              </div>
              <div className="project-info">
                <div><p className="project-type">{project.type}</p><h3>{project.name}</h3></div>
                <p className="project-description">{project.description}</p>
                <div className="stack-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
        <p className="work-note">Some projects were built collaboratively. My contribution has included UI/UX, frontend, backend, APIs and database work depending on the project.</p>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <div className="section-heading">
          <div><div className="section-label"><span>03</span> / MY TOOLKIT</div><h2>Tools of the <span className="accent-text">trade.</span></h2></div>
          <p>The right tool for the problem. I work across the stack to bring cohesive digital products to life.</p>
        </div>
        <div className="skills-grid">
          {skills.map(([category, ...items], index) => (
            <div className="skill-group" key={category}>
              <div className="skill-top"><span>0{index + 1}</span><span>{category}</span></div>
              <div className="skill-items">{items.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="section-label"><span>04</span> / HAVE A PROJECT IN MIND?</div>
        <h2>Let’s make<br /><span className="accent-text">it happen.</span></h2>
        <p>I’m open to interesting projects, collaborations and full-time opportunities.</p>
        <a className="contact-email" href="mailto:hello@akashmokhle.dev">hello@akashmokhle.dev <Arrow diagonal /></a>
        <div className="contact-links">
          <a href="https://github.com/AkashViskoOn" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
          <a href="https://github.com/Akashon" target="_blank" rel="noreferrer">GitHub (alternate) <Arrow diagonal /></a>
          <a href="mailto:hello@akashmokhle.dev">Email <Arrow diagonal /></a>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>AKASH MOKHLE</span></a>
        <span>DESIGNED & BUILT WITH INTENTION.</span>
        <span>© {new Date().getFullYear()} AKASH MOKHLE</span>
      </footer>
    </main>
  );
}