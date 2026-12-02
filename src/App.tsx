import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpDown,
  Calendar,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { getAllProjects, getCategories, type SortMode } from './utils/projects';
import { getExperience, getProfile } from './utils/content';
import type { Project } from './types/project';
import { ProjectCard } from './components/ProjectCard';
import { MarkdownRenderer } from './components/MarkdownRenderer';

export default function App() {
  const [sortBy, setSortBy] = useState<SortMode>('order');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const profile = useMemo(() => getProfile(), []);
  const experience = useMemo(() => getExperience(), []);
  const allProjects = useMemo(() => getAllProjects(sortBy), [sortBy]);
  const categories = useMemo(() => getCategories(allProjects), [allProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return allProjects;
    return allProjects.filter((p) => p.category === selectedCategory);
  }, [allProjects, selectedCategory]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (activeProject) {
    return (
      <>
        <nav className="navbar">
          <div className="nav-inner">
            <a
              href="#top"
              className="nav-brand"
              onClick={(e) => {
                e.preventDefault();
                setActiveProject(null);
              }}
            >
              {profile.name}
            </a>
          </div>
        </nav>

        <main className="container view-enter" key={activeProject.slug}>
          <button
            type="button"
            className="back-btn"
            onClick={() => setActiveProject(null)}
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </button>

          <article className="detail-card">
            <header className="detail-header">
              <div className="detail-meta">
                <span className="card-category">{activeProject.category}</span>
                <span>
                  <Calendar size={14} />
                  {activeProject.date}
                </span>
              </div>

              <h1>{activeProject.title}</h1>
              <p style={{ color: 'var(--text-muted)', margin: '0 0 1rem' }}>
                {activeProject.summary}
              </p>

              <div className="stack-list">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
              </div>

              {(activeProject.github || activeProject.demo) && (
                <div className="detail-links">
                  {activeProject.demo && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="link-btn primary"
                    >
                      Live Demo <ExternalLink size={15} />
                    </a>
                  )}
                  {activeProject.github && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="link-btn"
                    >
                      <Code2 size={15} /> Source Code
                    </a>
                  )}
                </div>
              )}
            </header>

            <MarkdownRenderer content={activeProject.content} />
          </article>
        </main>
      </>
    );
  }

  return (
    <div id="top">
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#top" className="nav-brand">
            {profile.name}
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main className="container view-enter" key="home-view">
        {/* Hero */}
        <header className="hero">
          <div className="hero-badge">
            <Sparkles size={14} />
            {profile.availability}
          </div>
          <h1>
            {profile.name} — {profile.role}
          </h1>
          <p>
            {profile.location && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  marginRight: '0.75rem',
                  fontWeight: 500,
                }}
              >
                <MapPin size={15} /> {profile.location}
              </span>
            )}
            Building clean, scalable web software and developer tools.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="link-btn primary">
              View Projects <ArrowDown size={15} />
            </a>
            <a href="#contact" className="link-btn">
              Get in Touch <Mail size={15} />
            </a>
          </div>
        </header>

        {/* About & Skills */}
        <section id="about" className="section">
          <h2 className="section-title">About &amp; Skills</h2>
          <div className="about-card">
            <MarkdownRenderer content={profile.bioContent} />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <h2 className="section-title">Experience</h2>
          <div className="timeline">
            {experience.map((item) => (
              <article key={item.slug} className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <span className="timeline-company">{item.company}</span>
                  </div>
                  <span className="timeline-period">
                    {item.period}
                    {item.location ? ` · ${item.location}` : ''}
                  </span>
                </div>
                <MarkdownRenderer content={item.content} />
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <h2 className="section-title">Projects</h2>

          <div className="controls" aria-label="Filter and sort projects">
            <div className="filter-group">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="sort-select">
              <ArrowUpDown size={14} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                aria-label="Sort projects"
              >
                <option value="order">Featured Order</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </label>
          </div>

          <div className="project-grid" key={`${selectedCategory}-${sortBy}`}>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="contact-card">
            <div>
              <h2>Let&apos;s work together</h2>
              <p>Have a project or role in mind? Reach out anytime.</p>
            </div>

            <div className="contact-actions">
              <a href={`mailto:${profile.email}`} className="link-btn primary">
                <Mail size={15} /> Email Me
              </a>
              <button
                type="button"
                className="link-btn"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn"
                >
                  <Code2 size={15} /> GitHub
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn"
                >
                  <ExternalLink size={15} /> LinkedIn
                </a>
              )}
            </div>
          </div>
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} {profile.name}. Built with React,
          TypeScript &amp; Markdown.
        </footer>
      </main>
    </div>
  );
}
