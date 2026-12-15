import { useEffect, useState } from "react";
import "./App.css";

import { profile } from "./data/profile";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import CV from "./components/CV";
import ThemeToggle from "./components/ThemeToggle";
import useReveal from "./hooks/useReveal";

const links = ["about", "skills", "projects", "achievements", "contact"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState(() =>
    window.location.hash === "#cv" ? "cv" : "portfolio"
  );
  const [scrolled, setScrolled] = useState(false);

  useReveal(view);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchView = (next) => {
    setView(next);
    setMenuOpen(false);
    history.replaceState(null, "", next === "cv" ? "#cv" : "#home");
    window.scrollTo({ top: 0 });
  };

  const goTo = (id) => {
    setMenuOpen(false);
    if (view !== "portfolio") {
      setView("portfolio");
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      );
    }
  };

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="logo" onClick={() => goTo("home")}>
          {profile.initials}
          <span>.</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
          {links.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => goTo(id)}>
              {id}
            </a>
          ))}
          <a href={profile.cvFile} download className="nav-download">
            Download CV ↓
          </a>
        </nav>

        <div className="nav-actions">
          <div className="view-toggle" role="tablist" aria-label="Choose view">
            <span
              className="view-toggle-pill"
              style={{ transform: view === "cv" ? "translateX(100%)" : "none" }}
            />
            <button
              role="tab"
              aria-selected={view === "portfolio"}
              onClick={() => switchView("portfolio")}
            >
              Portfolio
            </button>
            <button
              role="tab"
              aria-selected={view === "cv"}
              onClick={() => switchView("cv")}
            >
              CV
            </button>
          </div>

          <ThemeToggle />

          <button
            className={`menu-button ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main key={view} className="view-fade">
        {view === "portfolio" ? (
          <>
            <Hero onOpenCV={() => switchView("cv")} />
            <Marquee />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Journey />
            <Contact />
          </>
        ) : (
          <CV onBack={() => switchView("portfolio")} />
        )}
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with React & Vite
        </p>
        <div>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.cvFile} download>
            CV
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
