import { useState, useEffect } from "react";

const skillsData = [
  {
    category: "CMS",
    title: "CMS & Platforms",
    skills: ["WordPress", "Shopify", "Webflow"],
  },
  {
    category: "Frontend",
    title: "Frontend",
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "React"],
  },
  {
    category: "Backend",
    title: "Backend & Databases",
    skills: ["PHP", "MySQL"],
  },
  {
    category: "Page Builders",
    title: "Page Builders",
    skills: ["Elementor", "Divi", "Webflow"],
  },
  {
    category: "Tools",
    title: "Tools & Version Control",
    skills: ["GitHub"],
  },
  {
    category: "Other",
    title: "Other",
    skills: ["Plugin Management"],
  },
];

const Skills = () => {
  const [filter, setFilter] = useState("All");
  const [visible, setVisible] = useState(false);

  // Scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );

    const section = document.querySelector(".skills");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const filteredSkills =
    filter === "All"
      ? skillsData
      : skillsData.filter((s) => s.category === filter);

  return (
    <section
      id="skills"
      className={`skills ${visible ? "visible" : ""}`}
    >
      <h2>Technical Skills</h2>
      <p className="skills-subtitle">
        Tools and technologies I use to build and manage modern websites.
      </p>

      {/* FILTERS */}
      <div className="filters">
        {["All", "CMS", "Frontend", "Backend", "Page Builders", "Tools", "Other"].map(
          (item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          )
        )}
      </div>

      {/* SKILLS GRID */}
      <div className="skills-grid">
        {filteredSkills.map((group, index) => (
          <div className="skills-card" key={index}>
            <h3>{group.title}</h3>
            <div className="skills-list">
              {group.skills.map((skill, i) => (
                <span key={i} title={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* EXPERIENCE */}
      <div className="experience">
        <h3>Professional Experience</h3>

        <div className="experience-item">
          <h4>JR. WordPress Developer</h4>
          <span>Spark Cloud – Kolkata · Jan 2024 – Present</span>
          <ul>
            <li>
              Developed and maintained responsive WordPress websites using custom themes,
              Elementor, and Divi.
            </li>
            <li>
              Converted static HTML designs into fully functional WordPress themes using
              parent and child theme architecture.
            </li>
            <li>
              Performed ongoing website maintenance, updates, and performance fixes across
              live client projects.
            </li>
            <li>
              Ensured cross-browser compatibility and mobile responsiveness.
            </li>
          </ul>
        </div>

        <div className="experience-item">
          <h4>WordPress Developer</h4>
          <span>Executo Consultancy Services – Kolkata · Apr 2023 – Jan 2025</span>
          <ul>
            <li>
              Delivered 25+ informative and e-commerce WordPress websites using Elementor
              and Divi.
            </li>
            <li>
              Customized themes and layouts based on client requirements.
            </li>
            <li>
              Managed domain, hosting, and WordPress plugin maintenance for multiple
              websites.
            </li>
            <li>
              Supported clients with updates, bug fixes, and content changes.
            </li>
          </ul>
        </div>

        <div className="experience-item">
          <h4>Shopify Developer</h4>
          <span>YM Education Pvt. Ltd. – Kolkata · Dec 2021 – Apr 2023</span>
          <ul>
            <li>
              Managed Shopify store operations including products, collections, and order
              workflows.
            </li>
            <li>
              Customized Shopify pages using HTML and CSS to meet branding and layout
              requirements.
            </li>
            <li>
              Maintained store structure and supported day-to-day updates.
            </li>
          </ul>
        </div>

        <div className="experience-item">
          <h4>WordPress Developer (Internship)</h4>
          <span>Matrix Communication Pvt. Ltd. – Kolkata · Feb 2021 – Mar 2021</span>
          <ul>
            <li>
              Built a complete WordPress website using Elementor page builder.
            </li>
            <li>
              Assisted in layout implementation and content setup.
            </li>
          </ul>
        </div>
      </div>

      {/* RESUME */}
      <div className="resume">
        <a href="/resume.pdf" download>
          Download Resume →
        </a>
      </div>
    </section>
  );
};

export default Skills;