import "./About.css";
import profile from "../assets/profile.jpg";

const About = () => {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <h2>
          About <span>Me</span>
        </h2>
        <div className="line"></div>
      </div>

      <div className="about-container">

        <div className="about-image">
          <img src={profile} alt="Kishore" />
        </div>

        <div className="about-content">

          <p>
            I'm a <strong>Java Full Stack Developer</strong> passionate about
            building scalable, responsive, and user-friendly web applications.
            I have hands-on experience with <strong>Java, Spring Boot,
            Hibernate, React.js, HTML, CSS, JavaScript, and MySQL</strong>,
            along with developing RESTful APIs and database-driven
            applications.
          </p>

          <p>
            I enjoy solving real-world problems through clean code and modern
            development practices. My projects include a
            <strong> Banking Application</strong>,
            <strong> AI Emotional Support Chatbot</strong>,
            <strong> Student Registration System</strong>, and my own
            <strong> Portfolio Website</strong>.
          </p>

          <p>
            I am continuously learning new technologies and improving my
            problem-solving skills. My goal is to contribute to innovative
            software solutions while growing as a professional Full Stack
            Developer.
          </p>

        </div>

      </div>

    </section>
  );
};

export default About;