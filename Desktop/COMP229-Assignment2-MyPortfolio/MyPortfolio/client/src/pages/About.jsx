// About.jsx
// About Me page with legal name, photo, short bio, and resume link

import profilePhoto from "../assets/feyisayo.jpg";
import resumePdf from "../assets/Feyisayo_Habeeb_Resume.pdf";

export default function About() {
  return (
    <section className="page about-page">
      <h1>About Me</h1>

      <div className="about-layout">
        <div className="about-photo-wrapper">
          <img
            src={profilePhoto}
            alt="Feyisayo Adeola Habeeb"
            className="about-photo"
          />
        </div>

        <div className="about-text">
          <p>
            My legal name is <strong>Feyisayo Adeola Habeeb</strong>. I am a
            Software Engineering Technician student at Centennial College and a
            part-time Technical Support Agent at Dependable IT (2018 – Present).
          </p>

          <p>
            I enjoy solving problems, explaining technical issues in simple
            language, and creating digital experiences that feel friendly and
            accessible. Outside of tech, I run{" "}
            <strong>Triple Tee Fashion</strong>, an African-inspired fashion
            brand that celebrates colour, culture, and confidence.
          </p>

          <p>
            Between school, work, my three children, and my business, my schedule
            is full, but each area pushes me to stay organized, patient, and
            always learning.
          </p>

          <p>
            You can download a copy of my resume here:
            <br />
            <a
              href={resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary resume-link"
            >
              Download my resume (PDF)
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
