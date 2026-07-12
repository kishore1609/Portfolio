import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">

      <div className="logo">
        <h2>KS</h2>
      </div>

      <nav className={menuOpen ? "nav active" : "nav"}>
        <ul className="nav-links">

          <li>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          </li>

          <li>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          </li>

          <li>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          </li>

          <li>
            <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          </li>

          <li>
             <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
          </li>

          <li>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </li>

        </ul>
      </nav>

      <a href="#contact" className="talk-btn">
        Let's Talk
      </a>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

    </header>
  );
};

export default Navbar;