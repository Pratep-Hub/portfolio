import React, { useEffect } from "react";
import "./About.css";
import aboutImg from "../assets/Joeimg.png";

const About = () => {
  useEffect(() => {
    const fadeElements = document.querySelectorAll(".fade-up");
    const skillBars = document.querySelectorAll(".skill-fill");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");

            // ✅ Dynamically set CSS variable for animation
            if (entry.target.dataset.width) {
              entry.target.style.setProperty(
                "--target-width",
                entry.target.dataset.width
              );
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    fadeElements.forEach((el) => observer.observe(el));
    skillBars.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-page" id="about">
      {/* ===== HEADER ===== */}
      <section className="about-header fade-up">
        <h1 className="about-title">
          About <span>Me</span>
        </h1>
        <p className="about-subtitle">
          I’m a passionate <strong>Product Developer</strong> skilled in creating
          scalable and high-performing mobile & web applications. I enjoy
          transforming innovative ideas into impactful digital experiences.
        </p>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <section className="about-content fade-up">
        {/* LEFT IMAGE */}
        <div className="about-left fade-up">
          <div className="about-img-wrap">
            <img src={aboutImg} alt="Pratep Joe" className="about-img" />
          </div>
        </div>

        {/* RIGHT TEXT */}
        <div className="about-right fade-up">
          <h2 className="about-heading">Who I Am</h2>
          <p className="about-text">
            Hello! I'm <strong>Pratep Joe</strong>, a dedicated developer based
            in India. I focus on building full-stack solutions with clean design,
            strong backend logic, and optimized user experience.
          </p>

          <p className="about-text">
            With over 2 years of experience in app and product development, I
            work with cross-functional teams to bring ideas to life efficiently
            and beautifully.
          </p>

          {/* ===== SKILLS SECTION ===== */}
          <div className="skills fade-up">
            <h3 className="skills-title">My Skills</h3>

            <div className="skill">
              <div className="skill-name">Java</div>
              <div className="skill-bar">
                <div className="skill-fill" data-width="70%"></div>
              </div>
            </div>

            <div className="skill">
              <div className="skill-name">Kotlin</div>
              <div className="skill-bar">
                <div className="skill-fill" data-width="75%"></div>
              </div>
            </div>

            <div className="skill">
              <div className="skill-name">React / JavaScript</div>
              <div className="skill-bar">
                <div className="skill-fill" data-width="90%"></div>
              </div>
            </div>

            <div className="skill">
              <div className="skill-name">Backend (Node.js / MongoDB)</div>
              <div className="skill-bar">
                <div className="skill-fill" data-width="80%"></div>
              </div>
            </div>

            <div className="skill">
              <div className="skill-name">UI / UX</div>
              <div className="skill-bar">
                <div className="skill-fill" data-width="90%"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: 60 }} />
    </div>
  );
};

export default About;
