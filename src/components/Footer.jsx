import "./Footer.css";
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <h2 className="footer-logo">Kishore</h2>

        <p className="footer-text">
          Java Full Stack Developer | Building modern and responsive web applications.
        </p>

        

        <div className="footer-social">

          <a
            href="https://github.com/kishore1609"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/YOUR-LINKEDIN"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>

        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Kishore. All Rights Reserved.
        </p>

      </div>

      <a href="#home" className="scroll-top">
        <FaArrowUp />
      </a>

    </footer>
  );
};

export default Footer;