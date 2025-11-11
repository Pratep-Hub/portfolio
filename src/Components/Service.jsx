import React, { useEffect } from "react";
import "./Service.css";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaServer,
  FaPaintBrush,
  FaDatabase,
  FaCode,
} from "react-icons/fa";

const Service = () => {
  // Scroll fade-up animation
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
    <div className="service-page" id="service">
      {/* ===== HEADER ===== */}
      <section className="service-header fade-up">
        <h1 className="service-title">
          My <span>Services</span>
        </h1>
        <p className="service-subtitle">
          I design, build, and deliver full-scale mobile and web solutions that
          are fast, secure, and beautiful — from backend logic to UI details.
        </p>
      </section>

      {/* ===== SERVICE GRID ===== */}
      <section className="service-grid fade-up">
        {[
          {
            icon: <FaMobileAlt />,
            title: "Android App Development",
            desc: "Native Android apps using Kotlin, Jetpack Compose, and MVVM architecture.",
          },
          {
            icon: <FaLaptopCode />,
            title: "Web Development",
            desc: "Responsive web apps built with React, HTML5, and modern UI frameworks.",
          },
          {
            icon: <FaServer />,
            title: "Backend Development",
            desc: "Building secure, fast, and scalable backend systems with Node.js and MongoDB.",
          },
          {
            icon: <FaPaintBrush />,
            title: "UI / UX Design",
            desc: "Modern, clean, and intuitive interfaces with seamless user experience.",
          },
          {
            icon: <FaDatabase />,
            title: "Database Management",
            desc: "Efficient schema design, data optimization, and secure database integration.",
          },
          {
            icon: <FaCode />,
            title: "API Integration",
            desc: "Smooth integration of third-party APIs like payments, maps, and auth.",
          },
        ].map((service, index) => (
          <div key={index} className="service-card fade-up">
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Service;
