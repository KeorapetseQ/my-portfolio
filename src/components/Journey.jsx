import { profile } from "../data/profile";

// Decorative contribution-style grid (not live data).
const cells = Array.from({ length: 7 * 20 }, (_, i) => {
  const v = (Math.sin(i * 12.9898) * 43758.5453) % 1;
  return Math.abs(v);
});

function Journey() {
  return (
    <section id="journey" className="section journey">
      <p className="section-label reveal">05 — My journey</p>

      <div className="journey-content card reveal">
        <div className="journey-text">
          <h2>
            One commit.
            <br />
            <span className="gradient-text">Every day.</span>
          </h2>
          <p>
            I challenge myself to stay consistent by making at least one
            meaningful GitHub contribution every day and sharing what I learn
            along the way. The goal isn't perfection — it's consistency.
          </p>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">
            Follow my GitHub journey →
          </a>
        </div>

        <div className="contrib-grid" aria-hidden="true">
          {cells.map((v, i) => (
            <span key={i} style={{ "--level": v > 0.8 ? 1 : v > 0.55 ? 0.7 : v > 0.3 ? 0.4 : 0.12 }} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;
