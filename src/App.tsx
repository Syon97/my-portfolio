import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  Calendar,
  Code2,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

import { getAllProjects, getCategories, type SortMode } from './utils/projects';
import type { Project } from './types/project';
import { ProjectCard } from './components/ProjectCard';
import { MarkdownRenderer } from './components/MarkdownRenderer';

export default function App() {
  const [sortBy, setSortBy] = useState<SortMode>('order');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const allProjects = useMemo(() => getAllProjects(sortBy), [sortBy]);
  const categories = useMemo(() => getCategories(allProjects), [allProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return allProjects;
    return allProjects.filter((p) => p.category === selectedCategory);
  }, [allProjects, selectedCategory]);

  if (activeProject) {
    return (
      <main className="container view-enter" key={activeProject.slug}>
        <button
          type="button"
          className="back-btn"
          onClick={() => setActiveProject(null)}
        >
          <ArrowLeft size={16} />
          Back to Projects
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
    );
  }

  return (
    <main className="container view-enter" key="grid-view">
      <header className="hero">
        <div className="hero-badge">
          <Sparkles size={14} />
          Available for projects
        </div>
        <h1>Selected Work &amp; Case Studies</h1>
        <p>
          Full-stack applications, frontend interfaces, and developer tools—each
          documented in Markdown and built for clarity.
        </p>
      </header>

      <section className="controls" aria-label="Filter and sort projects">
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
      </section>

      <section className="project-grid" key={`${selectedCategory}-${sortBy}`}>
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onSelect={setActiveProject}
          />
        ))}
      </section>
    </main>
  );
}
