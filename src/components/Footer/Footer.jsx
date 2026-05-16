// Footer.jsx

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-top">
        <div className="footer-about">
          <h1>MB Web Studio</h1>

          <p>
            We build premium websites for hotels,
            restaurants, cafes and modern businesses.
          </p>

          <div className="social-icons">
            <button>Instagram</button>
            <button>LinkedIn</button>
            <button>WhatsApp</button>
          </div>
        </div>

        <div className="footer-links">
          <h2>Quick Links</h2>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-services">
          <h2>Services</h2>

          <p>Business Website</p>
          <p>Restaurant Website</p>
          <p>Hotel Website</p>
          <p>Portfolio Website</p>
          <p>Landing Page Design</p>
        </div>

        <div className="footer-contact">
          <h2>Contact Info</h2>

          <p>📞 +91 98765 43210</p>
          <p>📧 mbwebstudio@gmail.com</p>
          <p>📍 Hyderabad, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 MB Web Studio. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;