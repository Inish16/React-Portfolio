const About = () => {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <p className="about-intro">
        I am a WordPress and Shopify Developer with 3+ years of experience building responsive business and e-commerce websites. I specialize in Elementor, Divi, custom theme development, and Shopify customization. I help businesses create clean, fast, and easy-to-manage websites that improve their online presence and user experience. My focus is on quality delivery, clear communication, and long-term client relationships.
      </p>

      <div className="about-grid">
        {/* LEFT */}
        <div className="about-block">
          <h3>What I Do</h3>
          <ul>
            <li>Build clean, responsive, and user-friendly websites</li>
            <li>Develop custom WordPress themes & Elementor</li>
            <li>Create React-based UI components and sections</li>
            <li>Maintain, optimize, and scale existing websites</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="about-block">
          <h3>Professional Focus</h3>
          <ul>
            <li>Frontend development & UI implementation</li>
            <li>CMS-based solutions (WordPress, Shopify)</li>
            <li>Performance, accessibility & SEO best practices</li>
            <li>Clean code and long-term maintainability</li>
          </ul>
        </div>
      </div>

      <p className="about-summary">
        Currently working as a <strong>Junior WordPress Developer</strong>,
        I collaborate with teams and clients to deliver reliable,
        production-ready web solutions.
      </p>
    </section>
  );
};

export default About;