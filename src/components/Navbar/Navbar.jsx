// Navbar.jsx

import {useState} from "react";

import {
  FaBars,
  FaTimes
} from "react-icons/fa";

import "./Navbar.css";

const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);

  const onToggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <nav className="navbar">

      {/* Logo */}

      <div className="logo-container">

        <h1 className="logo">
          MB Web Studio
        </h1>

      </div>

      {/* Desktop Menu */}

      <ul className="nav-links">

        <li>
          <a href="#home">
            Home
          </a>
        </li>

        <li>
          <a href="#about">
            About
          </a>
        </li>

        <li>
          <a href="#whychoose">
            Why Choose Us
          </a>
        </li>

        <li>
          <a href="#service">
            Services
          </a>
        </li>

        <li>
          <a href="#portfolio">
            Portfolio
          </a>
        </li>

        <li>
          <a href="#pricing">
            Pricing
          </a>
        </li>

        <li>
          <a href="#who-we-help">
            Who We Help
          </a>
        </li>

        <li>
          <a href="#contact">
            Contact
          </a>
        </li>

      </ul>

      {/* Mobile Icon */}

      <div
        className="mobile-icon"
        onClick={onToggleMenu}
      >

        {showMenu ? <FaTimes /> : <FaBars />}

      </div>

      {/* Mobile Menu */}

      <div
        className={
          showMenu
            ? "mobile-menu show-menu"
            : "mobile-menu"
        }
      >

        <a
          href="#home"
          onClick={onToggleMenu}
        >
          Home
        </a>

        <a
          href="#about"
          onClick={onToggleMenu}
        >
          About
        </a>

        <a
          href="#whychoose"
          onClick={onToggleMenu}
        >
          Why Choose Us
        </a>

        <a
          href="#service"
          onClick={onToggleMenu}
        >
          Services
        </a>

        <a
          href="#portfolio"
          onClick={onToggleMenu}
        >
          Portfolio
        </a>

        <a
          href="#pricing"
          onClick={onToggleMenu}
        >
          Pricing
        </a>

        <a
          href="#who-we-help"
          onClick={onToggleMenu}
        >
          Who We Help
        </a>
<a
  href="#contact"
  onClick={() => {
    setShowMenu(false);

    setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 200);
  }}
>
  Contact
</a>

      </div>

    </nav>
  );
};

export default Navbar;