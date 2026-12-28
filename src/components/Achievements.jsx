import { certifications } from "../data/profile";
import spotlight from "../hooks/useSpotlight";

function Achievements() {
  return (
    <section id="achievements" className="section">
      <p className="section-label reveal">04 — Certifications & achievements</p>

      <div className="section-heading reveal">
        <h2>
          What I've <span className="gradient-text">earned.</span>
        </h2>
        <p>
          Certifications, courses and academic recognition I've earned while
          growing in technology.
        </p>
      </div>

      <div className="achievements-layout">
        <article className="card deans-award reveal" onMouseMove={spotlight}>
          <div className="award-number">3×</div>
          <p className="project-subtitle">Botho University</p>
          <h3>Dean's Awardee</h3>
          <p>Recognised with three Dean's Awards for academic excellence.</p>
        </article>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <article
              key={cert.title}
              className="card certificate-card reveal"
              style={{ transitionDelay: `${index * 50}ms` }}
              onMouseMove={spotlight}
            >
              <div className="card-top">
                <span className="mono">0{index + 1}</span>
                <span className="cert-category">{cert.category}</span>
              </div>
              <p className="project-subtitle">{cert.organisation}</p>
              <h3>{cert.title}</h3>
              {cert.issued && <p className="cert-issued">Issued {cert.issued}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
