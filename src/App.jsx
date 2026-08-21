import { useState } from "react";
import "./App.css";

import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Journey from "./components/Journey";
import Contact from "./components/Contact";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo">TQ.</div>

        <button
          className={`menu-button ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Skills
          </a>

          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>

          <a href="#achievements" onClick={() => setMenuOpen(false)}>
            Achievements
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>

    
      </nav>

    <section id="home" className="hero">

  <div className="hero-content">

    <div className="status">
      <span className="status-dot"></span>
      OPEN TO LEARNING & BUILDING
    </div>

    <p className="hero-small">
      HELLO, I'M
    </p>

    <h1>
      Tlhohonolofatso
      <br />
      Qoane.
    </h1>

    <h2>
      Aspiring Network Engineer
      <br />
      & Software Developer
    </h2>

    <p className="hero-description">
      I build, learn, and experiment with technology
      while developing my skills in software engineering,
      networking, and web development.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="btn primary">
        View My Work
      </a>

      <a
        href="https://github.com/KeorapetseQ"
        target="_blank"
        rel="noreferrer"
        className="btn secondary"
      >
        GitHub
      </a>
    </div>

  </div>

  <div className="hero-photo">
    <img
      src="/profile.jpeg"
      alt="Tlhohonolofatso Qoane"
    />
  </div>

  <div className="scroll-indicator">
    <span>SCROLL TO EXPLORE</span>
    <div className="scroll-line"></div>
  </div>

</section>

      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Journey />
      <Contact />
      <footer className="footer">
  <p>© 2026 Tlhohonolofatso Qoane</p>

  <div>
    <a href="https://github.com/" target="_blank" rel="noreferrer">
      GitHub
    </a>

   <a
  href="https://www.linkedin.com/in/tlhohonolofatso-k-qoane-380563352/"
  target="_blank"
  rel="noreferrer"
>
  LinkedIn
</a>
  </div>
</footer>
    </>
  );
}

export default App;