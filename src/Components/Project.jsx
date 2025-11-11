import React, { useEffect } from "react";
import "./Project.css";

import Mern from "../assets/MERN.jpg";
import Android from "../assets/Android.jpg";
import UI from "../assets/UI.jpg";
import Port from "../assets/Port.jpg";

const projects = [
  {
    title: "ShopMate – E-Commerce App",
    description:
      "A modern e-commerce Android app built with Kotlin, MVVM, Retrofit, and RoomDB. Includes wishlist, API caching, and offline support.",
    tech: ["Kotlin", "MVVM", "Retrofit", "RoomDB"],
    image: Android,
  },
  {
    title: "MERN Blog Platform",
    description:
      "Full-stack blog application with JWT authentication, CRUD operations, and rich text editor.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    image: Mern,
  },
  {
    title: "UI/UX Design Concepts",
    description:
      "Modern and responsive design systems built using Figma and Adobe XD. Focused on accessibility and interaction flow.",
    tech: ["Figma", "Adobe XD", "Prototyping"],
    image: UI,
  },
  {
    title: "Portfolio Website",
    description:
      "My personal portfolio built with ReactJS, Framer Motion, and CSS animations. A showcase of my work and creative UI development.",
    tech: ["React", "Framer Motion", "CSS3"],
    image: Port,
  },
];

const Project = () => {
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
    <div className="project-showcase" id="projects">
      <header className="project-header fade-up">
        <h1 className="project-title">
          My <span>Projects</span>
        </h1>
        <p className="project-subtitle">
          Explore a collection of Android, web, and design works — built with
          creativity and code.
        </p>
      </header>

      <div className="project-grid fade-up">
        {projects.map((proj, index) => (
          <div
            className="project-card fade-up"
            key={index}
            style={{ backgroundImage: `url(${proj.image})` }}
          >
            <div className="overlay">
              <div className="project-info">
                <h3>{proj.title}</h3>
                <p>{proj.description}</p>
                <div className="tags">
                  {proj.tech.map((t, i) => (
                    <span key={i} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
