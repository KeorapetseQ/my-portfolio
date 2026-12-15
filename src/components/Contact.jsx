import { profile } from "../data/profile";

function Contact() {
  return (
    <section id="contact" className="section contact">
      <p className="section-label reveal">06 — Contact</p>

      <div className="contact-content">
        <h2 className="reveal">
          Let's build
          <br />
          <span className="gradient-text">something.</span>
        </h2>

        <p className="reveal">
          I'm open to internships, collaborations and conversations with
          people in tech. My inbox is always open.
        </p>

        <a href={`mailto:${profile.email}`} className="contact-email reveal">
          {profile.email} <span>→</span>
        </a>

        <div className="contact-links reveal">
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn secondary">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn secondary">
            LinkedIn
          </a>
          <a href={profile.cvFile} download className="btn primary">
            Download CV ↓
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
