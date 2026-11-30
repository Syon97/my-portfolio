import type { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      className="project-card"
      onClick={() => onSelect(project)}
    >
      <div>
        <div className="card-top">
          <span className="card-category">{project.category}</span>
          {project.featured ? (
            <span className="card-featured">Featured</span>
          ) : (
            <span>{project.date}</span>
          )}
        </div>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
      </div>

      <div className="stack-list">
        {project.stack.map((tech) => (
          <span key={tech} className="stack-tag">
            {tech}
          </span>
        ))}
      </div>
    </button>
  );
}
