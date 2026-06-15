import { useEffect, useState } from "react";

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content fade-in">
        {/* Footer Navigation */}
        <nav className="footer-nav" aria-label="Footer navigation">
          {/* <a href="#about">About</a> */}
          <p>Follow Me</p>
          {/* <a href="#projects">Projects</a>
          <a href="#contact">Contact</a> */}
        </nav>

        {/* Social Links */}
        <nav className="footer-links" aria-label="Social links">
          <a
            href="https://github.com/Inish16"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/inish-bhadra"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </a>
        </nav>

        {/* Copyright */}
        <p className="footer-copy">
          © {new Date().getFullYear()}{" "}
          <strong>Inish Bhadra</strong>. All rights reserved.
        </p>

        <p className="footer-sub">
          Designed & built by <strong>Inish Bhadra</strong>.
        </p>

        {/* Back to top */}
        {showTop && (
          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            ↑ Back to top
          </button>
        )}
      </div>
    </footer>
  );
};

export default Footer;