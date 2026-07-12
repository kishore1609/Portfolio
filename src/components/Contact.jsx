import "./Contact.css";
import { useRef } from "react";
import { sendEmail } from "../services/emailService";

import {
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
} from "react-icons/fa";

import {
  HiOutlineMail,
  HiOutlineLocationMarker,
} from "react-icons/hi";

const Contact = () => {

  const form = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await sendEmail(form.current);

    if (success) {
      alert("✅ Message Sent Successfully!");
      form.current.reset();
    } else {
      alert("❌ Failed to send message!");
    }
  };

  return (
    <section className="contact" id="contact">

      {/* Heading */}

      <div className="contact-header">

        <p className="section-title">Contact</p>

        <h2>Let's Work Together</h2>

        <p className="contact-subtitle">
          Interested in working together? I'm open to internships,
          full-time opportunities, freelance projects, and collaborations.
        </p>

      </div>

      {/* Contact Container */}

      <div className="contact-container">

        {/* Contact Form */}

        <div className="contact-form-card">

          <h3>Send Message</h3>

          <form ref={form} onSubmit={handleSubmit}>

            <div className="input-row">

              <div className="input-group">

                <label>Your Name</label>

                <input
                  type="text"
                  name="user_name"
                  placeholder="Enter your name"
                  required
                />

              </div>

              <div className="input-group">

                <label>Email Address</label>

                <input
                  type="email"
                  name="user_email"
                  placeholder="Enter your email"
                  required
                />

              </div>

            </div>

            <div className="input-group">

              <label>Subject</label>

              <input
                type="text"
                name="subject"
                placeholder="Enter Subject"
                required
              />

            </div>

            <div className="input-group">

              <label>Message</label>

              <textarea
                rows="6"
                name="message"
                placeholder="Tell me about your project..."
                required
              ></textarea>

            </div>

            <button
              type="submit"
              className="send-btn"
            >
              Send Message
            </button>

          </form>

        </div>

        {/* Contact Information */}

        <div className="contact-info">

          <h3>Contact Information</h3>

          {/* Email */}

          <div className="info-box">

            <div className="info-icon">
              <HiOutlineMail />
            </div>

            <div>

              <h4>Email</h4>

              <a
                href="mailto:samkishore16@gmail.com"
                className="contact-link"
              >
                samkishore16@gmail.com
              </a>

            </div>

          </div>

          {/* Phone */}

          <div className="info-box">

            <div className="info-icon">
              <FaPhoneAlt />
            </div>

            <div>

              <h4>Phone</h4>

              <a
                href="tel:+917598971054"
                className="contact-link"
              >
                +91 7598971054
              </a>

            </div>

          </div>

          {/* Location */}

          <div className="info-box">

            <div className="info-icon">
              <HiOutlineLocationMarker />
            </div>

            <div>

              <h4>Location</h4>

              <a
                href="https://maps.google.com/?q=Tiruchirappalli,Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Tiruchirappalli, Tamil Nadu
              </a>

            </div>

          </div>

          {/* Availability */}

          <div className="availability">

            <h4>Availability</h4>

            <p>
              I'm currently available for Java Full Stack Developer,
              Frontend Developer, Internship, and Freelance opportunities.
            </p>

          </div>

          {/* Social Links */}

          <div className="social-links">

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

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;