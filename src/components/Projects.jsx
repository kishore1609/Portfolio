import "./Projects.css";

import banking from "../assets/banking.jpg";
import chatbot from "../assets/chatbot.jpg";
import student from "../assets/student.jpg";
import portfolio from "../assets/portfolio.jpg";

import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Banking Application",
    image: banking,
    description:
      "A secure banking application built using Java, Spring Boot, Hibernate and MySQL with account management, transactions and REST APIs.",
    technologies: ["Java", "Spring Boot", "Hibernate", "MySQL"],
    github: "https://github.com/kishore1609",
  },

  {
    title: "AI Emotional Support Chatbot",
    image: chatbot,
    description:
      "AI chatbot developed using Java, Spring Boot and Gemini API for emotional support and intelligent conversations.",
    technologies: ["Java", "Spring Boot", "Gemini API"],
    github: "https://github.com/kishore1609",
  },

  {
    title: "Student Registration System",
    image: student,
    description:
      "CRUD based student registration system developed using Java, Spring Boot, Hibernate and MySQL.",
    technologies: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "https://github.com/kishore1609",
  },

  {
    title: "Portfolio Website",
    image: portfolio,
    description:
      "Modern responsive portfolio built using React.js with smooth animations and responsive design.",
    technologies: ["React", "CSS", "JavaScript"],
    github: "https://github.com/kishore1609",
  },
];

const Projects = () => {
  return (
    <section className="projects" id="projects">

      <div className="projects-header">
        <p className="section-title">My Work</p>
        <h2>Featured Projects</h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">

                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}

              </div>

              <div className="project-buttons">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github-main"
                >
                  <FaGithub />
                  View GitHub
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="github-icon"
                >
                  <FaGithub />
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Projects;