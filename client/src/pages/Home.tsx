import { useState } from "react";
import {
  Accessibility,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Layers3,
  Menu,
  MousePointer2,
  Workflow,
  X,
} from "lucide-react";
import { linkedinUrl, portfolioProjects } from "../data/portfolioProjects";

const capabilities = [
  { number: "01", icon: MousePointer2, title: "UX/UI & product design", detail: "Intuitive experiences for web, mobile, and internal systems." },
  { number: "02", icon: Layers3, title: "Design systems", detail: "Visual consistency and components that scale with the product." },
  { number: "03", icon: Workflow, title: "Research & prototyping", detail: "Design Thinking, Lean UX, interactive prototypes, and usability testing." },
  { number: "04", icon: Accessibility, title: "Accessibility & motion", detail: "Inclusive interactions, intentional motion, and attention to detail." },
];

const toolset = ["Figma", "Adobe XD", "Sketch", "Design Thinking", "Lean UX", "HTML", "CSS", "Agile practices"];
const navigation = [
  { href: "#about", label: "About" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Rodrigo Lanzadera — home">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-copy"><strong>Rodrigo Lanzadera</strong></span>
        </a>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </nav>
        <a className="header-cta" href={linkedinUrl} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero page-shell" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Personal portfolio <span className="eyebrow-separator">/</span> Digital product</p>
          <h1 id="hero-title">Design that brings <span>people</span> and products together.</h1>
          <p className="hero-description">I’m Rodrigo — a UX/UI Designer with over 10 years of experience creating intuitive, accessible, and scalable digital experiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#portfolio">Explore portfolio <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a className="text-link" href="#about">About me <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="hero-bottomline">
            <span><span className="availability-dot" /> Open to opportunities</span>
            <span>Remote preferred <span className="small-cross">✳</span></span>
          </div>
        </div>

        <div className="hero-portrait" aria-label="Portrait of Rodrigo Lanzadera">
          <div className="portrait-decoration" aria-hidden="true">
            <span className="portrait-square portrait-square-back" />
            <span className="portrait-square portrait-square-front" />
          </div>
          <div className="portrait-frame">
            <img src="/manus-storage/rodrigo-lanzadera_f116eeb7.png" alt="Portrait of Rodrigo Lanzadera by the sea" fetchPriority="high" />
          </div>
        </div>

        <a className="scroll-cue" href="#about" aria-label="Scroll to the About section"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} aria-hidden="true" /></a>
        <div className="hero-index" aria-hidden="true">01<span>—</span>12</div>
      </section>

      <section className="signal-strip" aria-label="Areas of expertise">
        <div className="signal-inner page-shell">
          <span>DESIGN SYSTEMS</span><Asterisk size={13} aria-hidden="true" />
          <span>INTERACTIVE PROTOTYPING</span><Asterisk size={13} aria-hidden="true" />
          <span>USABILITY TESTING</span><Asterisk size={13} aria-hidden="true" />
          <span>MOTION DESIGN</span><Asterisk size={13} aria-hidden="true" />
          <span>ACCESSIBILITY</span>
        </div>
      </section>

      <section className="about section-pad page-shell" id="about" aria-labelledby="about-title">
        <div className="section-kicker"><span>01</span><span>WHO I AM</span><span className="kicker-rule" /></div>
        <div className="about-layout">
          <div className="about-heading-block">
            <h2 id="about-title">Hi, I’m <span>Rodrigo Lanzadera</span></h2>
            <p className="about-role">UI/UX Designer</p>
            <p className="about-tagline">Designers, Interactive Design, User experience and Wireframing</p>
          </div>
          <div className="about-copy">
            <p className="large-copy">UI/UX Designer with over 10 years of experience in creating intuitive and scalable interfaces, combining visual design, usability, and accessibility to enhance digital product conversion. Specialist in Design Systems, Interactive Prototyping, Usability Testing, and Motion Design, working on projects for mobile apps, web platforms, and internal systems.</p>
            <p>Extensive experience in the financial, healthcare, and technology sectors, ensuring consistency and efficiency in user experience. Advanced proficiency in Figma, Adobe XD, Sketch, Design Thinking, Lean UX, HTML, and CSS, along with agile practices for digital product development. Open to challenges as a Lead UI Designer or Senior Analyst, with a preference for remote opportunities.</p>
            <a className="underlined-link" href={linkedinUrl} target="_blank" rel="noreferrer">Connect with me on LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="about-stats" aria-label="Professional summary">
          <div className="stat-card"><span className="stat-number">10<span>+</span></span><span className="stat-caption">years of experience</span></div>
          <div className="stat-card"><span className="stat-number stat-word">12</span><span className="stat-caption">projects in the portfolio</span></div>
          <div className="stat-card"><span className="stat-number stat-word">3</span><span className="stat-caption">sectors: finance, healthcare, and technology</span></div>
          <div className="stat-sign" aria-hidden="true"><Asterisk size={42} strokeWidth={1.1} /></div>
        </div>
      </section>

      <section className="focus-section section-pad" id="portfolio" aria-labelledby="portfolio-title">
        <div className="page-shell">
          <div className="section-kicker"><span>02</span><span>PORTFOLIO</span><span className="kicker-rule" /></div>
          <div className="section-heading-row">
            <h2 id="portfolio-title">Portfolio <span>selected projects.</span></h2>
            <p>Twelve UX/UI, design system, and digital product projects. Open a card to explore the case details available.</p>
          </div>
          <div className="portfolio-grid" aria-label="Portfolio projects">
            {portfolioProjects.map((project) => (
              <a className={`portfolio-card${project.slug === "vocalmeet" ? " portfolio-card-vocalmeet" : ""}${project.slug === "vale-app-checklist" ? " portfolio-card-vale" : ""}${project.slug === "ebac-games" ? " portfolio-card-ebac" : ""}`} href={`/portfolio/${project.slug}`} key={project.slug} aria-label={`View project: ${project.title}`}>
                <div className="portfolio-card-image">
                  <img src={project.thumbnailUrl} alt={`${project.title} project cover`} loading="lazy" />
                  <span className="portfolio-image-index">{project.number}</span>
                </div>
                <div className="portfolio-card-meta"><span>PROJECT {project.number}</span><span>{project.category}</span></div>
                <h3>{project.title}</h3>
                <div className="portfolio-card-action"><span>View project</span><ArrowUpRight size={16} aria-hidden="true" /></div>
              </a>
            ))}
          </div>
          <p className="section-footnote"><span className="footnote-mark">*</span> Project titles and images come from Rodrigo’s original Notion portfolio.</p>
        </div>
      </section>

      <section className="services section-pad page-shell" aria-labelledby="services-title">
        <div className="section-kicker"><span>03</span><span>HOW I CAN CONTRIBUTE</span><span className="kicker-rule" /></div>
        <div className="services-layout">
          <div className="services-heading">
            <h2 id="services-title">From the first question <span>to the finished experience.</span></h2>
            <p>A collaborative approach that combines strategic thinking with care in every interface detail.</p>
            <div className="services-asterisk" aria-hidden="true"><Asterisk size={74} strokeWidth={0.8} /></div>
          </div>
          <div className="capability-list">
            {capabilities.map(({ number, icon: Icon, title, detail }) => (
              <article className="capability-row" key={number}>
                <span className="capability-number">{number}</span>
                <span className="capability-icon"><Icon size={21} strokeWidth={1.5} aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{detail}</p></div>
                <ArrowUpRight className="capability-arrow" size={18} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section section-pad" id="skills" aria-labelledby="skills-title">
        <div className="page-shell skills-layout">
          <div>
            <div className="section-kicker"><span>04</span><span>TOOLS & METHODS</span><span className="kicker-rule" /></div>
            <h2 id="skills-title">Tools change. <span>Thoughtfulness remains.</span></h2>
            <p className="skills-intro">I combine design expertise and technical knowledge to collaborate across the digital product development process.</p>
          </div>
          <div className="tool-cloud" aria-label="Tools and methods">
            {toolset.map((tool, index) => <span className={index === 0 ? "tool-chip tool-chip-highlight" : "tool-chip"} key={tool}>{tool}</span>)}
          </div>
        </div>
      </section>

      <section className="contact-section page-shell" id="contact" aria-labelledby="contact-title">
        <div className="contact-orbit" aria-hidden="true"><div /><div /><Asterisk size={46} strokeWidth={1} /></div>
        <div className="section-kicker"><span>05</span><span>NEXT STEP</span><span className="kicker-rule" /></div>
        <div className="contact-content">
          <p className="eyebrow">Have a product challenge?</p>
          <h2 id="contact-title">Let’s design something <span>that makes a difference.</span></h2>
          <a className="button button-primary contact-button" href={linkedinUrl} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="contact-side-note">Open to opportunities<br />Lead UI Designer · Senior Analyst<br /><span>Remote preferred</span></div>
      </section>

      <footer className="site-footer page-shell">
        <a className="footer-brand" href="#home"><span className="brand-dot" aria-hidden="true" /> Rodrigo Lanzadera</a>
        <span>UX/UI DESIGNER <span className="footer-dot">·</span> PERSONAL PORTFOLIO</span>
        <div className="footer-links">
          <a className="linkedin-footer" href={linkedinUrl} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a className="back-to-top" href="#home">BACK TO TOP <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <span className="copyright">© 2026 Rodrigo Lanzadera</span>
      </footer>
    </main>
  );
}
