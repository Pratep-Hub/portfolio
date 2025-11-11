import React, { useEffect } from "react";
import "./Resume.css";
import { FaJava, FaReact, FaNodeJs, FaDownload } from "react-icons/fa";
import { SiKotlin, SiMongodb, SiAdobeillustrator } from "react-icons/si";

const Resume = () => {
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

  return (
    <div className="resume-page" id="resume">
      {/* ===== HEADER ===== */}
      <header className="resume-header fade-up">
        <h1 className="resume-title">
          My <span>Resume</span>
        </h1>
        <p className="resume-subtitle">
          Android Developer with MERN Stack knowledge — blending mobile and web
          technologies to build scalable, modern, and efficient solutions.
        </p>
      </header>

      {/* ===== EXPERIENCE + PERSONAL LEARNING ===== */}
      <section className="resume-section fade-up">
        <div className="resume-grid">
          <div className="resume-card fade-up">
            <h2 className="section-heading">Experience</h2>
            <h3>Android Developer — Macom</h3>
            <span className="resume-date">2024 – Present</span>
            <p>
              Developing Android applications using Kotlin, Coroutines, and
              Jetpack Compose. Built secure REST API integrations and optimized
              performance with MVVM architecture. Collaborated with UI/UX teams
              to deliver high-quality apps.
            </p>
          </div>

          <div className="resume-card fade-up">
            <h2 className="section-heading">Personal Learning</h2>
            <h3>MERN Stack Development</h3>
            <span className="resume-date">2024 – Ongoing</span>
            <p>
              Self-learning full-stack development using MongoDB, Express.js,
              React, and Node.js. Built multiple sample projects with backend
              APIs and authentication. Gained strong understanding of REST
              architecture, JWT, and cloud integration.
            </p>
          </div>
        </div>
      </section>

      {/* ===== EDUCATION ===== */}
      <section className="resume-section fade-up">
        <h2 className="section-heading">Education</h2>
        <div className="resume-grid">
          <div className="resume-card fade-up">
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <span className="resume-date">2019 – 2022</span>
            <p>
              Specialized in software development and mobile computing with a
              focus on Android and backend fundamentals.
            </p>
          </div>

          <div className="resume-card fade-up">
            <h3>Higher Secondary – Computer Science</h3>
            <span className="resume-date">2017 – 2019</span>
            <p>
              Learned core programming concepts, problem-solving, and basic web
              development techniques.
            </p>
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className="resume-section fade-up">
        <h2 className="section-heading">Technical Skills</h2>
        <div className="skills-container">
          <div className="skill-card fade-up">
            <div className="skill-icon java">
              <FaJava />
            </div>
            <h4>Java</h4>
          </div>

          <div className="skill-card fade-up">
            <div className="skill-icon kotlin">
              <SiKotlin />
            </div>
            <h4>Kotlin</h4>
          </div>

          <div className="skill-card fade-up">
            <div className="skill-icon react">
              <FaReact />
            </div>
            <h4>React JS</h4>
          </div>

          <div className="skill-card fade-up">
            <div className="skill-icon node">
              <FaNodeJs />
            </div>
            <h4>Node.js</h4>
          </div>

          <div className="skill-card fade-up">
            <div className="skill-icon mongo">
              <SiMongodb />
            </div>
            <h4>MongoDB</h4>
          </div>

          <div className="skill-card fade-up">
            <div className="skill-icon design">
              <SiAdobeillustrator />
            </div>
            <h4>UI / UX Design</h4>
          </div>
        </div>
      </section>

      {/* ===== DOWNLOAD BUTTON ===== */}
      <div className="resume-download fade-up">
        <a href="/PratepJoe_Resume.pdf" download className="download-btn">
          <FaDownload className="download-icon" />
          Download Resume
        </a>
      </div>
    </div>
  );
};

export default Resume;
