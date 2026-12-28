import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowDown,
  FaArrowUpRightFromSquare,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaDownload,
  FaBars,
  FaXmark,
  FaCodeBranch,
  FaLocationDot,
  FaGraduationCap,
  FaBriefcase
} from "react-icons/fa6";
import { profile, technologies, projects, skills } from "./data";
import Section from "./components/Section";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];
  return <header className="nav-wrap">
    <nav className="navbar container">
      <a className="brand" href="#home"><span className="brand-mark">P.</span><span>PRABHAT<span className="brand-muted">.DEV</span></span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <FaXmark/> : <FaBars/>}</button>
      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="/resume.pdf" target="_blank" rel="noreferrer">Resume <FaArrowUpRightFromSquare/></a>
      </div>
    </nav>
  </header>;
}

function Hero() {
  return <section className="hero container" id="home">
    <div className="hero-grid">
      <motion.div className="hero-copy" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.12}}}}>
        <motion.div className="availability" variants={fadeUp}><span className="pulse-dot"/> OPEN TO OPPORTUNITIES <span className="availability-line"/></motion.div>
        <motion.p className="hero-intro" variants={fadeUp}>HELLO, I'M</motion.p>
        <motion.h1 variants={fadeUp}>Prabhat<br/><span>Mishra<span className="hero-period">.</span></span></motion.h1>
        <motion.div className="role-line" variants={fadeUp}><span className="role-caret"/> Full Stack Java Developer</motion.div>
        <motion.p className="hero-description" variants={fadeUp}>I build modern web applications and reliable backend systems with <b>Java, Spring Boot, React.js</b> and <b>MySQL</b> — with a growing interest in Generative AI.</motion.p>
        <motion.div className="hero-actions" variants={fadeUp}>
          <a className="button button-primary" href="#projects">Explore Projects <FaArrowDown/></a>
          <a className="button button-ghost" href="/resume.pdf" target="_blank" rel="noreferrer"><FaDownload/> Download CV</a>
        </motion.div>
        <motion.div className="hero-socials" variants={fadeUp}>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><FaEnvelope/></a>
          <span className="social-rule"/>
          <span>Lucknow, India</span>
        </motion.div>
      </motion.div>
      <motion.div className="hero-art" initial={{opacity:0,scale:.88,rotate:3}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1,ease:"easeOut",delay:.2}}>
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="code-window">
          <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>developer.java</span><span className="window-lock">●</span></div>
          <div className="code-content">
            <div><span className="line-no">01</span><span className="code-purple">public class</span> <span className="code-blue">Developer</span> {"{"}</div>
            <div><span className="line-no">02</span>&nbsp;&nbsp;<span className="code-purple">private</span> String name =</div>
            <div><span className="line-no">03</span>&nbsp;&nbsp;<span className="code-green">"Prabhat Mishra"</span>;</div>
            <div><span className="line-no">04</span>&nbsp;&nbsp;<span className="code-purple">private</span> String role =</div>
            <div><span className="line-no">05</span>&nbsp;&nbsp;<span className="code-green">"Full Stack Developer"</span>;</div>
            <div><span className="line-no">06</span>&nbsp;</div>
            <div><span className="line-no">07</span>&nbsp;&nbsp;<span className="code-purple">void</span> <span className="code-blue">build</span>() {"{"}</div>
            <div><span className="line-no">08</span>&nbsp;&nbsp;&nbsp;&nbsp;createSolutions();</div>
            <div><span className="line-no">09</span>&nbsp;&nbsp;&nbsp;&nbsp;learnEveryDay();</div>
            <div><span className="line-no">10</span>&nbsp;&nbsp;{"}"}</div>
            <div><span className="line-no">11</span>{"}"}</div>
          </div>
          <div className="window-footer"><span><i/> Java</span><span>UTF-8</span><span>Ln 11, Col 1</span></div>
        </div>
        <div className="floating-chip chip-java"><b>☕</b> JAVA</div>
        <div className="floating-chip chip-react"><b>⚛</b> REACT</div>
        <div className="floating-chip chip-spring"><b>✳</b> SPRING</div>
        <div className="hero-glow"/>
      </motion.div>
    </div>
    <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-track"><i/></div><span>01 — 05</span></div>
  </section>;
}

function About() {
  return <Section id="about" eyebrow="01 / ABOUT ME" title={<>A little about <span className="gradient-text">myself.</span></>}>
    <div className="about-grid">
      <motion.div className="about-copy" variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}}>
        <p className="lead-text">I’m a developer who enjoys turning ideas into useful digital experiences.</p>
        <p>{profile.summary}</p>
        <p>I completed my Bachelor of Computer Applications from Babu Banarasi Das University, Lucknow. I enjoy learning new technologies, solving problems and building projects that combine thoughtful frontend experiences with dependable backend engineering.</p>
        <div className="about-facts">
          <div><strong>8.91<span>/10</span></strong><small>BCA CGPA</small></div>
          <div><strong>2026</strong><small>Graduation</small></div>
          <div><strong>5+</strong><small>GitHub Projects</small></div>
        </div>
      </motion.div>
      <motion.div className="about-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{once:true}}>
        <div className="about-card-top"><span>PROFILE.SYS</span><span className="card-status">● ONLINE</span></div>
        <div className="profile-monogram">PM<span>.</span></div>
        <h3>Prabhat Mishra</h3><p>Full Stack Java Developer</p>
        <div className="profile-divider"/>
        <div className="profile-detail"><FaLocationDot/> Lucknow, India</div>
        <div className="profile-detail"><FaGraduationCap/> BCA · BBD University</div>
        <div className="profile-detail"><FaBriefcase/> Java Developer Intern</div>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <FaArrowUpRightFromSquare/></a>
      </motion.div>
    </div>
  </Section>;
}

function Skills() {
  return <Section id="skills" eyebrow="02 / TOOLKIT" title={<>Technologies I <span className="gradient-text">work with.</span></>}>
    <p className="section-subtitle">A growing toolkit for building full-stack applications, APIs and AI-powered experiences.</p>
    <motion.div className="tech-grid" variants={{show:{transition:{staggerChildren:.045}}}} initial="hidden" whileInView="show" viewport={{once:true,amount:.15}}>
      {technologies.map(({name,Icon,group}) => <motion.div className="tech-item" key={name} variants={fadeUp} whileHover={{y:-7,scale:1.03}}>
        <div className="tech-icon"><Icon/></div><strong>{name}</strong><small>{group}</small>
      </motion.div>)}
    </motion.div>
    <div className="skill-groups">
      {skills.map((s,i) => <motion.div className="skill-row" key={s.title} initial={{opacity:0,x:-18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.06}}>
        <h3>{s.title}</h3><p>{s.items}</p>
      </motion.div>)}
    </div>
  </Section>;
}

function Experience() {
  return <Section id="experience" eyebrow="03 / EXPERIENCE & EDUCATION" title={<>The path so <span className="gradient-text">far.</span></>}>
    <div className="timeline">
      <motion.div className="timeline-item" initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
        <div className="timeline-date">JAN 2026 — MAY 2026</div><div className="timeline-marker"/>
        <div className="timeline-content"><span className="timeline-type">INTERNSHIP</span><h3>Full Stack Java Developer Intern</h3><h4>Precursor Info Solution Private Limited · Lucknow</h4>
          <ul><li>Developed and maintained full-stack web applications using Java, Spring Boot, React.js and MySQL.</li><li>Designed REST APIs and integrated React components with backend services.</li><li>Worked on database design, debugging, testing and performance improvements.</li><li>Used Git and GitHub for version control and code management.</li></ul>
        </div>
      </motion.div>
      <motion.div className="timeline-item" initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
        <div className="timeline-date">2023 — 2026</div><div className="timeline-marker"/>
        <div className="timeline-content"><span className="timeline-type">EDUCATION</span><h3>Bachelor of Computer Applications</h3><h4>Babu Banarasi Das University · Lucknow</h4><p className="timeline-note">CGPA: 8.91 / 10</p></div>
      </motion.div>
      <motion.div className="timeline-item" initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
        <div className="timeline-date">2021 — 2023</div><div className="timeline-marker"/>
        <div className="timeline-content"><span className="timeline-type">EDUCATION</span><h3>Intermediate (12th)</h3><h4>Baldev Vaidh Inter College · Lakhimpur</h4><p className="timeline-note">69.8%</p></div>
      </motion.div>
      <motion.div className="timeline-item" initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}>
        <div className="timeline-date">2020 — 2021</div><div className="timeline-marker"/>
        <div className="timeline-content"><span className="timeline-type">EDUCATION</span><h3>High School (10th)</h3><h4>Kisan Balika Inter College · Gonda</h4><p className="timeline-note">83.83%</p></div>
      </motion.div>
    </div>
    <div className="cert-strip"><span className="cert-icon">✦</span><div><b>Certifications</b><p>Full Stack Java Developer · Precursor Info Solution (2026) &nbsp; / &nbsp; Cyber Security and Ethical Hacking · Umaga Technologies (2023)</p></div></div>
  </Section>;
}

function Projects() {
  return <Section id="projects" eyebrow="04 / SELECTED WORK" title={<>Things I’ve <span className="gradient-text">built.</span></>}>
    <div className="projects-topline"><p>Some projects from my GitHub. Open each repository for source code and implementation details.</p><a href={profile.github} target="_blank" rel="noreferrer">ALL REPOSITORIES <FaArrowUpRightFromSquare/></a></div>
    <div className="projects-grid">
      {projects.map((p,i) => <motion.article className={`project-card accent-${p.accent}`} key={p.name} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.07,duration:.55}}>
        <div className="project-visual"><div className="project-visual-grid"/><span className="project-index">{p.number} / PROJECT</span><div className="project-visual-title">{p.visual}</div><div className="project-orb"/></div>
        <div className="project-info"><div className="project-category">{p.category}</div><h3>{p.name}</h3><p>{p.description}</p>
          <div className="project-stack">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
          <a className="project-link" href={p.url} target="_blank" rel="noreferrer">VIEW SOURCE CODE <FaArrowUpRightFromSquare/></a>
        </div>
      </motion.article>)}
    </div>
  </Section>;
}

function Contact() {
  return <section className="contact-section" id="contact">
    <div className="container">
      <motion.div className="contact-panel" initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
        <span className="eyebrow">05 / GET IN TOUCH</span>
        <h2>Have a project or<br/><span className="gradient-text">an opportunity?</span></h2>
        <p>I’m open to Full Stack Java Developer opportunities and conversations about building great software.</p>
        <a className="button button-primary contact-button" href={`mailto:${profile.email}`}>Let's talk <FaArrowUpRightFromSquare/></a>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}><FaEnvelope/> {profile.email}</a>
          <a href={`tel:${profile.phone.replaceAll(" ","")}`}><faPhone/> {profile.phone}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin/> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub/> GitHub</a>
        </div>
      </motion.div>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">P.</span><span>PRABHAT<span className="brand-muted">.DEV</span></span></a><span>Designed & built by Prabhat Mishra © 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  </section>;
}

export default function App() {
  return <><div className="ambient ambient-one"/><div className="ambient ambient-two"/><Navbar/><main><Hero/><About/><Skills/><Experience/><Projects/><Contact/></main></>;
}