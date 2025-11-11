import React, { useState, useEffect } from "react";
import "./Contact.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaGlobe,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // 🔥 Scroll animation effect
  useEffect(() => {
    const fadeElements = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.2 }
    );
    fadeElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim() || form.message.trim().length < 10)
      e.message = "Message must be at least 10 characters";
    return e;
  };

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eObj = validate();
    setErrors(eObj);
    if (Object.keys(eObj).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    }
  };

  return (
    <div className="contact-page" id="contact">
      {/* ===== PAGE HEADER ===== */}
      <header className="contact-header fade-up">
        <h1 className="contact-title">
          Contact <span>Me</span>
        </h1>
        <p className="contact-subtitle">
          Want to work together or ask about a project? Drop a message — I’ll
          reply within 24–48 hours.
        </p>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <section className="contact-wrap fade-up">
        {/* LEFT SIDE */}
        <div className="contact-left fade-up">
          <div className="contact-cards">
            <div className="card fade-up">
              <FaPhoneAlt className="icon" />
              <div>
                <div className="card-title">Phone</div>
                <a href="tel:+911234567890" className="card-link">
                  +91 12345 67890
                </a>
              </div>
            </div>

            <div className="card fade-up">
              <FaEnvelope className="icon" />
              <div>
                <div className="card-title">Email</div>
                <a href="mailto:pratepjoe@example.com" className="card-link">
                  pratepjoe@example.com
                </a>
              </div>
            </div>

            <div className="card fade-up">
              <FaMapMarkerAlt className="icon" />
              <div>
                <div className="card-title">Location</div>
                <div className="card-link">Chennai, India</div>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="social-row fade-up">
            <a
              className="social"
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              className="social"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>
            <a
              className="social"
              href="https://yourwebsite.com"
              target="_blank"
              rel="noreferrer"
            >
              <FaGlobe />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="contact-right fade-up">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row fade-up">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                value={form.name}
                onChange={handleChange("name")}
              />
              {errors.name && <div className="error">{errors.name}</div>}
            </div>

            <div className="form-row fade-up">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                value={form.email}
                onChange={handleChange("email")}
              />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>

            <div className="form-row fade-up">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                value={form.subject}
                onChange={handleChange("subject")}
              />
              {errors.subject && <div className="error">{errors.subject}</div>}
            </div>

            <div className="form-row fade-up">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="6"
                value={form.message}
                onChange={handleChange("message")}
              />
              {errors.message && <div className="error">{errors.message}</div>}
            </div>

            <div className="form-actions fade-up">
              <button type="submit" className="send-btn">
                Send Message
              </button>
              {sent && (
                <div className="success">Message sent — thank you! ✔</div>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
