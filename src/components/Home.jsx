import "./Home.css";
import developer from "../assets/developer4.jpg";
import resume from "../assets/Kishore_S_resume.pdf";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Home = () => {
  return (
    <section className="home" id="home">

      {/* Background Image */}
      <div className="home-image">
        <img src={developer} alt="Developer Background" />
      </div>

      {/* Content */}
      <div className="home-content">

        <p className="intro">
          Hi, I'm Kishore 👋
        </p>

        <h1>
          Java Full Stack
          <br />
          Developer
        </h1>

        <p className="description">
          Passionate Java Full Stack Developer with hands-on experience in
          Java, Spring Boot, Hibernate, React.js, SQL, HTML, CSS, and
          JavaScript. I enjoy building responsive, scalable, and
          user-friendly web applications while continuously learning
          modern technologies.
        </p>

        <div className="buttons">

          <a
            href={resume}
            download="Kishore_S_Resume.pdf"
            className="btn"
          >
            Download Resume
          </a>

          <a href="#projects" className="btn-outline">
            View Projects
          </a>

        </div>

        <div className="socials">

          <a
            href="https://github.com/kishore1609"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/kishore16"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:samkishore16@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>

        </div>

      </div>

    </section>
  );
};

export default Home;