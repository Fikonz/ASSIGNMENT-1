// Home.jsx
// Hero banner / welcome page with mission statement and link to About

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="page home-page">
      <div className="hero">
        <div className="hero-text">
          <p className="hero-overline">Welcome to my portfolio</p>
          <h1 className="hero-title">Hello, I&apos;m Feyisayo Habeeb</h1>
          <p className="hero-subtitle">
            Software Engineering Student • Owner of Triple Tee Fashion
          </p>

          <p className="hero-body">
            I&apos;m passionate about building my tech career and creating unique
            African-inspired fashion pieces through my brand, Triple Tee Fashion.
            Balancing technology, creativity, and entrepreneurship has shaped the
            person I am today.
          </p>

          <p className="hero-body">
            <strong>Mission statement:</strong> to build simple, helpful software
            solutions while empowering people to express themselves through
            colourful, confidence-boosting fashion.
          </p>

          <div className="hero-buttons">
            <Link to="/about" className="btn primary">
              Learn more about me
            </Link>
            <Link to="/projects" className="btn ghost">
              View my projects
            </Link>
          </div>

          <p className="hero-link">
            Fashion brand:{" "}
            <a
              href="https://www.tripleteefashion.ca"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.tripleteefashion.ca
            </a>
          </p>
        </div>

        {/* Hero side card – can later be replaced with a real image if you want */}
        <div className="hero-card">
          <p className="hero-card-title">Balancing Code & Creativity</p>
          <p className="hero-card-text">
            Mom of three • Technical Support Agent • Fashion entrepreneur •
            Future software developer.
          </p>
        </div>
      </div>
    </section>
  );
}

