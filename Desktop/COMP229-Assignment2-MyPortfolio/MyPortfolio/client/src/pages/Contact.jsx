// Contact.jsx
// Contact information panel + interactive form that redirects to Home

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();

  // State to capture form input values
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    // For assignment purposes we just log the data
    console.log("Contact form submitted:", formData);

    alert("Thank you for your message! You are being redirected to the Home page.");

    // Redirect back to Home page
    navigate("/");
  }

  return (
    <section className="page contact-page">
      <h1>Contact Me</h1>

      <div className="contact-layout">
        {/* Contact info panel */}
        <div className="contact-panel">
          <h2>Contact Information</h2>
          <p>
            Email:{" "}
            <strong>fhabeeb01@my.centennialcollege.ca</strong>
          </p>
          <p>Location: Ontario, Canada</p>
          <p>
            Best way to reach me is by email. I check it regularly between
            school, work, and family time.
          </p>
        </div>

        {/* Contact form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send me a message</h2>

          <div className="form-row">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              required
              value={formData.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              required
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <input
              type="tel"
              name="phone"
              placeholder="Contact Number"
              value={formData.phone}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            rows="4"
            placeholder="Your message..."
            required
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" className="btn primary">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
