import React, { useEffect, useRef } from "react";
import "./Home.css";
import heroImg from "../assets/Joeimg.png";

const Home = () => {
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
  // Fade-up animation on scroll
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

  // ROBUST SCROLL TO CONTACT (Works on Mobile + Desktop)
  const scrollToContact = () => {
    // Clear any previous attempt
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    const HEADER_HEIGHT = 80; // Change this to match your navbar height

    const tryScroll = () => {
      const contactSection = document.getElementById("contact");

      if (contactSection) {
        const y =
          contactSection.getBoundingClientRect().top +
          window.pageYOffset -
          HEADER_HEIGHT;

        window.scrollTo({ top: y, behavior: "smooth" });

        // Accessibility: Focus after scroll
        setTimeout(() => {
          contactSection.setAttribute("tabindex", "-1");
          contactSection.focus({ preventScroll: true });
        }, 600);

        return true; // Success
      } else {
        // Retry every 100ms, up to 3 seconds
        scrollTimeoutRef.current = setTimeout(tryScroll, 100);
        return false;
      }
    };

    // Start trying
    if (!tryScroll()) {
      // Fallback: stop after 3 seconds
      setTimeout(() => {
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
      }, 3000);
    }
  };

  return (
    <div className="home-page" id="home">
      {/* HERO HEADING SECTION */}
      <section className="hero-section fade-up">
        <div className="hero-inner">
          <div className="hello-row fade-up">
            <button type="button" className="hello-pill" aria-label="Say hello">
              Hello!
            </button>
          </div>

          <h1 className="hero-title fade-up">
            I'm <span className="hero-name">Pratep Joe,</span>
          </h1>

          <h2 className="hero-sub fade-up">Product Developer</h2>
        </div>
      </section>

      {/* MAIN ROW (LEFT + IMAGE + RIGHT) */}
      <section className="hero-main-row fade-up">
        {/* LEFT SIDE */}
        <div className="left-panel fade-up">
          <div className="quote-mark">“</div>
          <p className="testimonial-text">
            Pratep Joe’s exceptional product development ensured our website’s
            success. Highly recommended!
          </p>

          <div className="stats">
            <div className="stat-number">
              5<span className="plus">+</span>
            </div>
            <div className="stat-label">Clients Served</div>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className="center-image fade-up">
          <div className="hero-image-wrap">
            <div className="orange-half"></div>
            <img
              src={heroImg}
              alt="Pratep Joe — profile"
              className="hero-image"
            />
          </div>

          {/* CTA BUTTON */}
          <div className="cta-row fade-up">
            <button
              type="button"
              className="btn-hire"
              onClick={scrollToContact}
              aria-label="Scroll to contact form"
            >
              Hire Me
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-panel fade-up">
          <div className="stars" aria-hidden="true">
            ★★★★★
          </div>
          <h3 className="experience-title">2 Years</h3>
          <p className="experience-sub">Experience</p>
          <div className="underline" />
        </div>
      </section>
    </div>
  );
};

export default Home;
