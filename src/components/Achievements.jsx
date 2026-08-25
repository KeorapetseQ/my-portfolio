const certifications = [
  {
    organisation: "Cisco",
    title: "Introduction to Modern AI",
    category: "Artificial Intelligence",
  },
  {
    organisation: "Cisco",
    title: "Exploring Networking with Cisco Packet Tracer",
    category: "Networking",
  },
  {
    organisation: "Cisco",
    title: "Introduction to Cybersecurity",
    category: "Cybersecurity",
  },
  {
    organisation: "Cisco",
    title: "C++ Essentials 1",
    category: "Programming",
  },
  {
    organisation: "Computer Business Solutions",
    title: "Introduction to Computers",
    category: "Computer Fundamentals",
  },
  {
    organisation: "HP LIFE",
    title: "AI for Business Professionals",
    category: "Artificial Intelligence",
  },
   {
    organisation: "DataCamp",
    title: "working with OpenAI API",
    category: "Artificial Intelligence",
  },
];

function Achievements() {
  return (
    <section id="achievements" className="section achievements-section">
      <p className="section-label">
        04 — CERTIFICATIONS & ACHIEVEMENTS
      </p>

      <div className="achievements-heading">
        <h2>
          What I've
          <br />
          accomplished.
        </h2>

        <p>
          A collection of certifications, courses, and academic
          achievements I've earned while developing my skills in
          technology.
        </p>
      </div>

      <div className="certifications-grid">
        {certifications.map((certificate, index) => (
          <article
            className="certificate-card"
            key={certificate.title}
          >
            <div className="certificate-top">
              <span>0{index + 1}</span>
              <span>{certificate.category}</span>
            </div>

            <div className="certificate-body">
              <p className="certificate-organisation">
                {certificate.organisation}
              </p>

              <h3>{certificate.title}</h3>

              
            </div>
          </article>
        ))}
      </div>

      <div className="deans-award">
        <div className="award-number">03×</div>

        <div>
          <p className="certificate-organisation">
            Botho University
          </p>

          <h3>Dean's Awardee</h3>

          <p className="award-description">
            Recognised with three Dean's Awards for
            academic excellence.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Achievements;