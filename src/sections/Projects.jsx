import { useState, useEffect } from "react";

const projectsData = [
  {
    title: "Portfolio Website",
    description:
      "A modern, minimalist React portfolio with dark mode and clean UI.",
    image: "/project1.jpg",
    tags: ["React", "CSS", "UI"],
    category: "React",
    featured: true,
    link: "https://your-site.com",
  },
  {
    title: "Todo App",
    description: "Task manager built using React hooks.",
    image: "/project2.jpg",
    tags: ["React"],
    category: "React",
    featured: false,
    link: "https://your-site.com",
  },
  {
    title: "API List App",
    description: "Fetches and displays API data in a clean layout.",
    image: "/project3.jpg",
    tags: ["API"],
    category: "API",
    featured: false,
    link: "https://your-site.com",
  },
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <p className="projects-subtitle">
        Selected work showcasing modern frontend development.
      </p>

      {/* FILTER BUTTONS */}
      <div className="filters">
        {["All", "React", "API"].map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* PROJECT GRID */}
      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <div
            key={index}
            className={`project-card ${
              project.featured ? "featured" : ""
            }`}
            onClick={() => setActiveProject(project)}
          >
            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />
              <div className="overlay">
                <span>View Project</span>
              </div>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <div className="tags">
                {project.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {activeProject && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>{activeProject.title}</h3>
            <p>{activeProject.description}</p>

            <div className="tags">
              {activeProject.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>

            <a
              href={activeProject.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Website →
            </a>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;