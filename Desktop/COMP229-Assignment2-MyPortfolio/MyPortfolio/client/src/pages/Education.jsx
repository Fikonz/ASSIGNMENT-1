// Education.jsx
// Educational and professional qualifications with years and degrees

export default function Education() {
  return (
    <section className="page">
      <h1>Education</h1>

      <ul className="timeline">
        <li>
          <h2>Software Engineering Technician</h2>
          <p className="timeline-meta">
            Centennial College • 2024 – 2026 (In progress)
          </p>
          <p>
            Coursework includes Java, web development, databases, cloud, and
            software design.
          </p>
        </li>

        <li>
          <h2>Biotechnology</h2>
          <p className="timeline-meta">
            Mohawk College • 2016 – 2018
          </p>
          <p>
            Completed studies in biotechnology methods and laboratory practices.
          </p>
        </li>

        <li>
          <h2>Biological Sciences</h2>
          <p className="timeline-meta">
            University of Agriculture, Abeokuta • 2009 – 2013
          </p>
          <p>
            Bachelor-level studies in biological sciences, developing analytical
            and research skills.
          </p>
        </li>
      </ul>
    </section>
  );
}
