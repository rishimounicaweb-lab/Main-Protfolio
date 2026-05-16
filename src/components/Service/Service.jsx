// ServicesSection.jsx

import {
  FaGlobe,
  FaMobileAlt,
  FaCommentAlt,
  FaArrowUp,
  FaCheck
} from "react-icons/fa";

import "./Service.css";

const ServicesSection = () => {
  return (
    <section
      className="services-section"
      id="service"
    >

      {/* Top Header */}

      <div className="services-header">

        <p className="services-tag">
          WEBSITE SERVICES
        </p>

        <h1>
          Everything You Need To Get Started
        </h1>

        <p className="services-description">
          A professional online presence that helps
          businesses attract customers and grow online.
        </p>

      </div>

      {/* Features Grid */}

      <div className="features-grid">

        {/* Card 1 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaGlobe />
          </div>

          <div>

            <h2>
              Simple Professional Website
            </h2>

            <p>
              Clean and modern website showcasing
              your business, services and contact info.
            </p>

          </div>

        </div>

        {/* Card 2 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaMobileAlt />
          </div>

          <div>

            <h2>
              Mobile-Friendly Design
            </h2>

            <p>
              Fully responsive design for mobile,
              tablet and desktop devices.
            </p>

          </div>

        </div>

        {/* Card 3 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaCommentAlt />
          </div>

          <div>

            <h2>
              Easy Contact Options
            </h2>

            <p>
              Contact forms, WhatsApp buttons and
              click-to-call functionality included.
            </p>

          </div>

        </div>

        {/* Card 4 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaArrowUp />
          </div>

          <div>

            <h2>
              Future Ready
            </h2>

            <p>
              Easily upgrade later with bookings,
              payments or advanced features.
            </p>

          </div>

        </div>

      </div>

      {/* Included Section */}

      <div className="included-section">

        <div className="included-header">

          <h1>
            What's Included
          </h1>

          <p>
            Everything you need, nothing you don't.
          </p>

        </div>

        <div className="included-grid">

          <div className="included-card">
            <FaCheck className="check-icon" />

            <p>
              Custom design to match your brand
            </p>
          </div>

          <div className="included-card">
            <FaCheck className="check-icon" />

            <p>
              Fast turnaround (usually 1-2 weeks)
            </p>
          </div>

          <div className="included-card">
            <FaCheck className="check-icon" />

            <p>
              Mobile-responsive layout
            </p>
          </div>

          <div className="included-card">
            <FaCheck className="check-icon" />

            <p>
              Contact form & click-to-call buttons
            </p>
          </div>

          <div className="included-card">
            <FaCheck className="check-icon" />

            <p>
              Basic SEO setup
            </p>
          </div>

          <div className="included-card">
            <FaCheck className="check-icon" />

            <p>
              One round of revisions
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default ServicesSection;