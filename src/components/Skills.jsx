import { skills } from "../data/profile";
import spotlight from "../hooks/useSpotlight";

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-label reveal">02 — Skills</p>

      <div className="section-heading reveal">
        <h2>
          Technical <span className="gradient-text">arsenal.</span>
        </h2>
        <p>Languages, frameworks and tools I use to design, build and ship.</p>
      </div>

      <div className="skills-grid">
        {skills.map((group, index) => (
          <article
            key={group.title}
            className={`card skill-card reveal ${group.featured ? "featured" : ""}`}
            style={{ transitionDelay: `${index * 60}ms` }}
            onMouseMove={spotlight}
          >
            <div className="card-top">
              <span className="mono">0{index + 1}</span>
              <span className="arrow">↗</span>
            </div>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
