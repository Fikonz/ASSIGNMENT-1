// Projects.jsx
// Three highlighted projects with images and descriptions

import projectPortfolio from "../assets/project-portfolio.jpg";
import projectFashion from "../assets/project-fashion.jpg";
import projectDatabase from "../assets/project-database.jpg";

export default function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <p className="page-intro">
        Here are a few projects that represent my journey in tech and fashion.
      </p>

      <div className="card-grid">
        {/* Project 1 */}
        <article className="card project-card">
          <img
            src={projectPortfolio}
            alt="Screenshot of React Portfolio"
            className="project-image"
          />
          <h2>React Personal Portfolio</h2>
          <p>
            A responsive portfolio website built with React and Vite for COMP229
            Assignment 1. It showcases my education, projects, services, and
            contact information in a simple, professional layout.
          </p>
          <p className="project-role">
            <strong>My role:</strong> Design, layout, and React implementation.
          </p>
        </article>

        {/* Project 2 */}
        <article className="card project-card">
          <img
            src={projectFashion}
            alt="Triple Tee Fashion gallery"
            className="project-image"
          />
          <h2>Triple Tee Fashion Gallery</h2>
          <p>
            A digital catalog concept for Triple Tee Fashion focused on bold
            imagery, product sections, and clear contact options for orders via
            social platforms.
          </p>
          <p className="project-role">
            <strong>My role:</strong> Design, branding, and content creation.
          </p>
        </article>

        {/* Project 3 */}
        <article className="card project-card">
          <img
            src={projectDatabase}
            alt="Database diagrams and tables"
            className="project-image"
          />
          <h2>Inventory & Database Design</h2>
          <p>
            A database and PL/SQL assignment where I designed tables, queries,
            and relationships for managing products, stock levels, and orders.
          </p>
          <p className="project-role">
            <strong>My role:</strong> Data modeling, SQL queries, and testing.
          </p>
        </article>
      </div>
    </section>
  );
}
