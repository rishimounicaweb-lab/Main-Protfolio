// ContactSection.jsx

import "./Contact.css";

const ContactSection = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-left">
        <p className="contact-tag">CONTACT US</p>

        <h1>Let’s Build Your Business Website</h1>

        <p className="contact-description">
          Ready to create a modern website for your hotel, restaurant, cafe, or
          business? Contact us today and grow your online presence.
        </p>

        <div className="contact-details">
          <div className="detail-card">
            <h3>Phone Number</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="detail-card">
            <h3>Email Address</h3>
            <p>mbwebstudio@gmail.com</p>
          </div>

          <div className="detail-card">
            <h3>Location</h3>
            <p>Hyderabad, India</p>
          </div>
        </div>
      </div>

      <div className="contact-right">
        <form className="contact-form">
          <input type="text" placeholder="Your Full Name" />

          <input type="email" placeholder="Your Email Address" />

          <input type="text" placeholder="Business Name" />

          <textarea
            rows="6"
            placeholder="Tell us about your project"
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
