import "./Education.css";
import {
  FaGraduationCap,
  FaCertificate,
  FaCalendarAlt,
  FaUniversity,
} from "react-icons/fa";

const education = [
  {
    icon: <FaGraduationCap />,
    title: "Bachelor of Computer Applications (BCA)",
    institute: "Selvam College of Arts & Science",
    sub: "Periyar University",
    year: "2021 - 2024",
    badge: "Graduated",
  },
  {
    icon: <FaGraduationCap />,
    title: "Higher Secondary (12th)",
    institute: "Shanthi Matric Higher Secondary School",
    sub: "Percentage : 73%",
    year: "2019 - 2021",
    badge: "73%",
  },
  {
    icon: <FaCertificate />,
    title: "Java Full Stack Development",
    institute: "QSpiders, Chennai",
    sub: "Core Java • Spring Boot • Hibernate • SQL • React.js",
    year: "2025 - 2026",
    badge: "Certified",
  },
];

const Education = () => {
  return (
    <section className="education" id="education">

      <div className="education-header">

        <p className="section-title">Qualification</p>

        <h2>Education & Certifications</h2>

        <p>
          My academic background and professional certifications.
        </p>

      </div>

      <div className="education-container">

        {education.map((item, index) => (

          <div className="education-card" key={index}>

            <div className="edu-top">

              <div className="edu-icon">
                {item.icon}
              </div>

              <div>

                <h3>{item.title}</h3>

                <div className="college">

                  <FaUniversity />

                  <span>{item.institute}</span>

                </div>

                <p>{item.sub}</p>

              </div>

            </div>

            <div className="edu-bottom">

              <div className="year">

                <FaCalendarAlt />

                <span>{item.year}</span>

              </div>

              <span className="badge">
                {item.badge}
              </span>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Education;