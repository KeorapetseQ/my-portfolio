import {
  profile,
  projects,
  skills,
  certifications,
  education,
} from "../data/profile";

const strip = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function CV({ onBack }) {
  return (
    <section className="cv-page">
      <div className="cv-toolbar">
        <button type="button" className="btn ghost small" onClick={onBack}>
          ← Back to portfolio
        </button>
        <div className="cv-toolbar-actions">
          <button type="button" className="btn secondary small" onClick={() => window.print()}>
            Print
          </button>
          <a href={profile.cvFile} download className="btn primary small">
            Download PDF ↓
          </a>
        </div>
      </div>

      <article className="cv-paper">
        <header className="cv-header">
          <div>
            <h1>{profile.name}</h1>
            <p className="cv-title">{profile.title}</p>
          </div>
          <ul className="cv-contact">
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={profile.website}>{strip(profile.website)}</a></li>
            <li><a href={profile.github}>{strip(profile.github)}</a></li>
            <li><a href={profile.linkedin}>linkedin.com/in/tlhohonolofatso-k-qoane</a></li>
          </ul>
        </header>

        <div className="cv-body">
          <div className="cv-main">
            <section>
              <h2>Profile</h2>
              <p>{profile.summary}</p>
            </section>

            <section>
              <h2>Projects</h2>
              {projects.map((p) => (
                <div className="cv-item" key={p.title}>
                  <div className="cv-item-head">
                    <h3>{p.title}</h3>
                    <span>{p.status}</span>
                  </div>
                  <p className="cv-sub">
                    {p.subtitle} · {p.technologies.join(", ")}
                  </p>
                  {p.highlights ? (
                    <ul>
                      {p.highlights.slice(0, 2).map((h) => <li key={h}>{h}</li>)}
                    </ul>
                  ) : (
                    <p>{p.description}</p>
                  )}
                  <p className="cv-link">
                    {[p.demo, p.github].filter(Boolean).map(strip).join(" · ")}
                  </p>
                </div>
              ))}
            </section>
          </div>

          <aside className="cv-side">
            <section>
              <h2>Education</h2>
              {education.map((e) => (
                <div className="cv-item" key={e.school}>
                  <h3>{e.school}</h3>
                  <p className="cv-sub">{e.degree} · {e.period}</p>
                  {e.notes.map((n) => <p key={n}>{n}</p>)}
                </div>
              ))}
            </section>

            <section>
              <h2>Skills</h2>
              {skills.map((s) => (
                <div className="cv-skill" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.items.join(" · ")}</p>
                </div>
              ))}
            </section>

            <section>
              <h2>Certifications</h2>
              <ul className="cv-certs">
                {certifications.map((c) => (
                  <li key={c.title}>
                    <strong>{c.title}</strong>
                    <span>{c.organisation}{c.issued && ` · ${c.issued}`}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </section>
  );
}

export default CV;
