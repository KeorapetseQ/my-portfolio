const projects = [
  {
  number: "01",
  title: "Leseli",
  subtitle: "Higher-Education Guidance Platform",
  description:
    "A web platform designed to help Basotho students navigate higher-education opportunities after LGCSE. Leseli brings programme eligibility, APS calculations, institutions, scholarships, and career guidance into one place.",
  technologies: [
    "TypeScript",
    "JavaScript",
    "Next.js",
    "HTML",
    "CSS",
  ],
  github: "#",
  demo: "#",
  featured: true,
},




  {
    number: "02",
    title: "Java Forge",
    subtitle: "Java Programming Exercises",
    description:
      "A collection of Java exercises and projects documenting my journey as I strengthen my programming fundamentals.",
    technologies: ["Java", "OOP", "Git", "GitHub"],
    github: "#",
    demo: "#",
    featured: false
  }
];

function Projects() {
  return (
    <section id="projects" className="section projects">
      <p className="section-label">03 — PROJECTS</p>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-info">
              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a href={project.link}>View Project →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;