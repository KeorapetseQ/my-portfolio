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

// 3D tilt + moving sheen on the hero photo (mouse / trackpad only).
const canTilt = () =>
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function tilt(event) {
  if (!canTilt()) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width; // 0..1
  const y = (event.clientY - rect.top) / rect.height;
  el.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
  el.style.setProperty("--sx", `${x * 100}%`);
  el.style.setProperty("--sy", `${y * 100}%`);
  el.classList.add("tilting");
}

function resetTilt(event) {
  const el = event.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
  el.classList.remove("tilting");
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

      <div
        className="hero-visual reveal"
        onMouseMove={tilt}
        onMouseLeave={resetTilt}
      >
        <div className="photo-halo" aria-hidden="true" />
        <div className="photo-orbit orbit-1" aria-hidden="true"><span /></div>
        <div className="photo-orbit orbit-2" aria-hidden="true"><span /></div>

        <div className="photo-float">
          <div className="photo-tilt">
            <div className="photo-frame">
              <div className="photo-ring" aria-hidden="true" />
              <div className="photo-mask">
                <img src={profile.photo} alt={profile.name} />
                <div className="photo-shine" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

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
