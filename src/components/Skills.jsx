import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiHibernate,
  SiMysql,
  SiPostman,
  SiApachemaven,
  SiEclipseide,
} from "react-icons/si";

const skills = [
  {
    title: "Frontend",
    icon: <FaReact />,
    tech: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React.js", icon: <FaReact /> },
    ],
  },

  {
    title: "Backend",
    icon: <FaJava />,
    tech: [
      { name: "Java", icon: <FaJava /> },
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "Hibernate", icon: <SiHibernate /> },
      { name: "Servlet", icon: <FaJava /> },
      { name: "JDBC", icon: <FaJava /> },
      { name: "REST API", icon: <FaJava /> },
    ],
  },

  {
    title: "Database",
    icon: <SiMysql />,
    tech: [
      { name: "MySQL", icon: <SiMysql /> },
     { name: "Oracle", icon: <SiMysql /> },
      { name: "SQL", icon: <SiMysql /> },
    ],
  },

  {
    title: "Tools",
    icon: <FaGitAlt />,
    tech: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: "🖥️" },
      { name: "Eclipse", icon: <SiEclipseide /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "Maven", icon: <SiApachemaven /> },
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-header">
        <p className="section-title">My Skills</p>
        <h2>Technologies I Work With</h2>
      </div>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>

            <h3>{skill.title}</h3>

            <div className="skill-list">
              {skill.tech.map((item, i) => (
                <div className="skill-item" key={i}>
                  <span className="logo">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;