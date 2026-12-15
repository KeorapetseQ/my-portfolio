import { useEffect, useState } from "react";
import { profile, stats } from "../data/profile";

function useTypedRoles(roles) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[index];
    const done = !deleting && text === full;
    const empty = deleting && text === "";

    const delay = done ? 1800 : deleting ? 35 : 70;
    const timer = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, roles]);

  return text;
}

function Hero({ onOpenCV }) {
  const role = useTypedRoles(profile.roles);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="status reveal">
          <span className="status-dot" />
          Open to internships & collaboration
        </div>

        <p className="hero-small reveal">Hello, I'm</p>

        <h1 className="reveal">
          {profile.firstName}
          <br />
          <span className="gradient-text">{profile.lastName}.</span>
        </h1>

        <p className="hero-role reveal" aria-label={profile.roles.join(", ")}>
          <span className="prompt">~/</span>
          <span aria-hidden="true">{role}</span>
          <span className="caret" aria-hidden="true" />
        </p>

        <p className="hero-description reveal">{profile.tagline}</p>

        <div className="hero-buttons reveal">
          <a href="#projects" className="btn primary">
            View my work
          </a>
          <a href={profile.cvFile} download className="btn secondary">
            Download CV ↓
          </a>
          <button type="button" className="btn ghost" onClick={onOpenCV}>
            View CV online
          </button>
        </div>
      </div>

      <div className="hero-visual reveal">
        <div className="photo-frame">
          <div className="photo-ring" aria-hidden="true" />
          <img src={profile.photo} alt={profile.name} />
        </div>

        <a
          className="floating-chip chip-top"
          href="https://khanya-nu.vercel.app"
          target="_blank"
          rel="noreferrer"
        >
          <span className="chip-dot" /> Now shipping: <strong>Khanya</strong>
        </a>
        <div className="floating-chip chip-bottom">
          🏆 3× Dean's Awardee
        </div>
      </div>

      <dl className="hero-stats reveal">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Hero;
