import { about } from "../data/profile";

function About() {
  return (
    <section id="about" className="section about">
      <p className="section-label reveal">01 — About me</p>

      <div className="about-content">
        <h2 className="reveal">
          Building products,
          <br />
          <span className="muted">one commit at a time.</span>
        </h2>

        <div className="about-text">
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 20)} className="reveal">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
