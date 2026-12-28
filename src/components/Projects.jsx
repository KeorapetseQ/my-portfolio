import { projects } from "../data/profile";
import spotlight from "../hooks/useSpotlight";

function Projects() {
  return (
    <section id="projects" className="section">
      <p className="section-label reveal">03 — Projects</p>

      <div className="section-heading reveal">
        <h2>
          Selected <span className="gradient-text">work.</span>
        </h2>
        <p>Things I've built and shipped, pulled straight from my GitHub.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article
            key={project.number}
            className={`card project-card reveal ${project.featured ? "featured" : ""}`}
            onMouseMove={spotlight}
          >
            <div className="card-top">
              <span className="mono">{project.number}</span>
              <span className={`status-badge ${project.status === "Live" ? "live" : ""}`}>
                {project.status === "Live" && <span className="status-dot" />}
                {project.status}
              </span>
            </div>

            <div className="project-body">
              <p className="project-subtitle">{project.subtitle}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              {project.featured && project.highlights && (
                <ul className="project-highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}

              <div className="tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="project-links">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn primary small">
                  Live demo ↗
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn secondary small">
                  Source code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
