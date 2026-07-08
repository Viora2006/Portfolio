import React from 'react';
import avlSimChair from '../screenshots/AVL_SimChair_Presentation2.png';
import housezPreview from '../screenshots/HouseZPreview.png';
import neuralNetworkPreview from '../screenshots/neuralnetworkpreview.png';
import promptLangPreview from '../screenshots/promptLangPreview.png';
import sentinelPreview from '../screenshots/projectSentielPage.png';
import resumePdf from '../Resume_7_1_26.pdf';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const projects = [
  {
    title: 'Sentinel / AI Code Agent',
    description:
      'AI code intelligence platform that imports repositories, maps code structure, and helps users search and understand codebases.',
    image: sentinelPreview,
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'JWT', 'OpenAI API'],
    github: 'https://github.com/Viora2006/Sentinel-Agent.git',
  },
  {
    title: 'PromptLang',
    description:
      'Full-stack AI coding assistant that generates code and simple explanations from user prompts.',
    image: promptLangPreview,
    tech: ['Java Spring Boot', 'React', 'PostgreSQL', 'JWT', 'OpenAI API'],
    github: 'https://github.com/Viora2006/promptlang-frontend.git',
  },
  {
    title: 'HouseZ',
    description:
      '2D Java zombie survival shooter with waves, collision, shooting mechanics, and packaged assets.',
    image: housezPreview,
    tech: ['Java', 'Swing', 'OOP'],
    github: 'https://github.com/Viora2006/HouseZDeployment.git',
    demo: 'https://github.com/Viora2006/HouseZDeployment#readme',
    demoLabel: 'Download JAR',
  },
  {
    title: 'Neural Network From Scratch',
    description:
      'From-scratch Python neural network that learns XOR using forward propagation and backpropagation.',
    image: neuralNetworkPreview,
    tech: ['Python', 'NumPy', 'Machine Learning'],
    github: 'https://github.com/Viora2006/neural-network.git',
  },
];

const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'R'],
  },
  {
    title: 'Backend',
    skills: ['Spring Boot', 'JDBC', 'JPA/Hibernate', 'REST APIs'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'SQL'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Tools',
    skills: ['Git/GitHub', 'Maven', 'Docker', 'Linux'],
  },
  {
    title: 'CS Fundamentals',
    skills: ['Data Structures', 'Algorithms'],
  },
  {
    title: 'Machine Learning / Data',
    skills: ['NumPy', 'Machine Learning', 'Data Processing'],
  },
];

const experiences = [
  {
    role: 'CALSys Lab Researcher',
    date: '2026 - Present',
    organization: 'Cyber Adaptive Learning System Laboratory, Cal Poly Pomona',
    bullets: [
      'Developed web scraping and data processing pipelines for cybersecurity research datasets.',
      'Applied machine learning and database technologies to support threat intelligence analysis.',
      'Collaborated with researchers to enhance data collection, classification, and analytics systems.',
    ],
  },
  {
    role: 'AVL Team Member',
    date: '2026 - Present',
    organization: 'Autonomous Vehicle Laboratory, Cal Poly Pomona',
    image: avlSimChair,
    imageAlt: 'Autonomous Vehicle Laboratory simulator chair and display setup',
    bullets: [
      'Develop C++ and ROS 2 software for an autonomous vehicle simulation platform using D-BOX haptic systems.',
      'Integrate secure IMU telemetry to generate real-time haptic feedback from vehicle dynamics.',
      'Collaborate to integrate, test, and refine robotics software in Linux-based environments.',
    ],
  },
];

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Tyler Carrasco home">
          <span className="brand-mark">TC</span>
          <span>Tyler Carrasco</span>
        </a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-content">
        <p className="hero-kicker">Portfolio / Software Developer</p>
        <h1>Tyler Carrasco</h1>
        <p className="hero-title">Computer Science Student | Software Developer</p>
        <p className="hero-copy">
          Building full-stack apps, AI-powered tools, and systems-focused projects.
        </p>
        <div className="hero-actions" aria-label="Primary links">
          <a className="button button-primary" href="#projects">
            View Projects
          </a>
          <a className="button button-secondary" href="https://github.com/Viora2006" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="button button-ghost" href={resumePdf} download>
            Resume
          </a>
        </div>
      </div>
      <div className="hero-panel" aria-hidden="true">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="terminal-card">
          <div className="terminal-top">
            <span />
            <span />
            <span />
          </div>
          <pre>{`scan --repo portfolio
status: building
focus: backend | ai | systems
deploy: static frontend`}</pre>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} screenshot placeholder`}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
        <div className="image-fallback">
          <span>{project.title}</span>
          <small>Screenshot placeholder</small>
        </div>
      </div>
      <div className="project-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="pill-list" aria-label={`${project.title} tech stack`}>
          {project.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="card-actions">
          <a href={project.github}>GitHub</a>
          {project.demo && <a href={project.demo}>{project.demoLabel || 'Demo'}</a>}
        </div>
      </div>
    </article>
  );
}

function SkillGroup({ group }) {
  return (
    <article className="skill-group">
      <h3>{group.title}</h3>
      <ul className="pill-list">
        {group.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}

function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education">
      <article className="education-card">
        <div>
          <p className="card-kicker">California State Polytechnic University, Pomona</p>
          <h3>B.S. Computer Science</h3>
        </div>
        <dl className="education-details">
          <div>
            <dt>Expected Graduation</dt>
            <dd>2028</dd>
          </div>
          <div>
            <dt>GPA</dt>
            <dd>3.83 / 4.0</dd>
          </div>
        </dl>
      </article>
    </Section>
  );
}

function ExperienceCard({ experience }) {
  return (
    <article className={`experience-card ${experience.image ? 'experience-card-featured' : ''}`}>
      <div className="experience-content">
        <div className="experience-header">
          <div>
            <p className="card-kicker">{experience.organization}</p>
            <h3>{experience.role}</h3>
          </div>
          <span>{experience.date}</span>
        </div>
        <ul>
          {experience.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
      {experience.image && (
        <figure className="experience-media">
          <img src={experience.image} alt={experience.imageAlt} />
        </figure>
      )}
    </article>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Research and Robotics Work">
      <div className="experience-list">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.role} experience={experience} />
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Contact Me">
      <div className="contact-card">
        <p>
          I'm currently seeking software engineering internships and opportunities to contribute
          to projects involving backend systems, AI-powered applications, robotics, and
          cybersecurity. Whether it's building scalable software, collaborating on innovative
          products, or solving challenging engineering problems, I'd love to connect.
        </p>
        <div className="contact-links">
          <a href="https://github.com/Viora2006" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/tyler-carrasco-5a5a63373" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:ttcarrasco@cpp.edu">ttcarrasco@cpp.edu</a>
        </div>
      </div>
    </Section>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Section id="about" eyebrow="About" title="Full-Stack Computer Science Student">
          <div className="about-grid">
            <p>
              I'm a Computer Science student at California State Polytechnic University, Pomona,
              focused on building full-stack applications, scalable backend systems, and
              AI-powered developer tools. Through research and personal projects, I've worked on
              cybersecurity software, robotics simulation, and machine learning while applying
              clean software engineering principles to solve real-world problems.
            </p>
            <div className="stats-card" aria-label="Portfolio focus areas">
              <span>Full-stack apps</span>
              <span>AI tooling</span>
              <span>Systems projects</span>
            </div>
          </div>
        </Section>
        <Education />
        <Experience />
        <Section id="projects" eyebrow="Projects" title="Projects">
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </Section>
        <Section id="skills" eyebrow="Skills" title="Technical Toolkit">
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <SkillGroup key={group.title} group={group} />
            ))}
          </div>
        </Section>
        <Contact />
      </main>
    </>
  );
}

export default App;
