function Skills() {
  return (
    <section id="skills" className="skills-section">

      {/* Section heading */}
      <div className="section-heading">
        <span className="section-number">02 / SKILLS</span>

        <h2>
          Technical
          <br />
          <span>Arsenal.</span>
        </h2>

        <p>
          Technologies, tools, and technical areas I use while
          building projects and developing my skills.
        </p>
      </div>


      {/* Skills grid */}
      <div className="skills-grid">

        {/* Programming */}
        <div className="skill-card">

          <div className="skill-card-top">
            <span className="skill-number">01</span>
            <span className="skill-arrow">↗</span>
          </div>

          <h3>Programming</h3>

          <p>
            Programming languages I use to solve problems
            and build software.
          </p>

          <div className="skill-tags">
            <span>Java</span>
            <span>JavaScript</span>
            <span>TypeScript</span>
            <span>C++</span>
          </div>

        </div>


        {/* Web Development */}
        <div className="skill-card featured-skill">

          <div className="skill-card-top">
            <span className="skill-number">02</span>
            <span className="skill-arrow">↗</span>
          </div>

          <h3>Web Development</h3>

          <p>
            Building responsive and modern web applications
            and interfaces.
          </p>

          <div className="skill-tags">
            <span>Next.js</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Node.js</span>
            <span>Express</span>
          </div>

        </div>


        {/* Databases */}
        <div className="skill-card">

          <div className="skill-card-top">
            <span className="skill-number">03</span>
            <span className="skill-arrow">↗</span>
          </div>

          <h3>Databases</h3>

          <p>
            Working with relational databases and data
            management systems.
          </p>

          <div className="skill-tags">
            <span>SQL</span>
            <span>PostgreSQL</span>
            <span>Oracle</span>
          </div>

        </div>


        {/* Networking */}
        <div className="skill-card">

          <div className="skill-card-top">
            <span className="skill-number">04</span>
            <span className="skill-arrow">↗</span>
          </div>

          <h3>Networking & Systems</h3>

          <p>
            Networking concepts, infrastructure, and
            Linux systems.
          </p>

          <div className="skill-tags">
            <span>Cisco Networking</span>
            <span>Linux</span>
            <span>Network Infrastructure</span>
          </div>

        </div>


        {/* Tools */}
        <div className="skill-card">

          <div className="skill-card-top">
            <span className="skill-number">05</span>
            <span className="skill-arrow">↗</span>
          </div>

          <h3>Tools</h3>

          <p>
            Development, version control, and design tools
            I work with.
          </p>

          <div className="skill-tags">
            <span>Git</span>
            <span>GitHub</span>
            <span>VS Code</span>
            <span>NetBeans</span>
            <span>Figma</span>
          </div>

        </div>


        {/* Currently Learning */}
        <div className="skill-card learning-card">

          <div className="skill-card-top">
            <span className="skill-number">06</span>
            <span className="skill-arrow">↗</span>
          </div>

          <h3>Currently Learning</h3>

          <p>
            Continuously expanding my technical knowledge
            through coursework, projects, and hands-on practice.
          </p>

          <div className="learning-status">
            <span></span>
            Always learning
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;