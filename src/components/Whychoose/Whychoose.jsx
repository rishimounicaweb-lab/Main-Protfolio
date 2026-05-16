// WhyChooseUs.jsx

import {
  FaUserFriends,
  FaRocket,
  FaCheckCircle,
  FaChartLine,
  FaQuoteRight
} from "react-icons/fa";

import "./Whychoose.css";

const WhyChooseUs = () => {
  return (
    <section
      className="why-choose-section"
      id="whychoose"
    >

      {/* Left Content */}

      <div className="why-left">

        <p className="why-tag">
          WHY CHOOSE US
        </p>

        <h1>
          Why Choose MB Web Studio?
        </h1>

        <p className="why-description">
          We help local businesses create modern,
          affordable and professional websites that
          attract customers and grow their online presence.
        </p>

        {/* Feature List */}

        <div className="why-features">

          {/* Feature 1 */}

          <div className="why-feature-card">

            <div className="why-icon-box">
              <FaUserFriends />
            </div>

            <div>

              <h2>
                Human Support
              </h2>

              <p>
                Real people work on your project.
                Easy communication and support.
              </p>

            </div>

          </div>

          {/* Feature 2 */}

          <div className="why-feature-card">

            <div className="why-icon-box">
              <FaRocket />
            </div>

            <div>

              <h2>
                Simple Process
              </h2>

              <p>
                Smooth website development process
                from start to finish.
              </p>

            </div>

          </div>

          {/* Feature 3 */}

          <div className="why-feature-card">

            <div className="why-icon-box">
              <FaCheckCircle />
            </div>

            <div>

              <h2>
                Affordable Pricing
              </h2>

              <p>
                Professional websites at budget-friendly
                pricing for local businesses.
              </p>

            </div>

          </div>

          {/* Feature 4 */}

          <div className="why-feature-card">

            <div className="why-icon-box">
              <FaChartLine />
            </div>

            <div>

              <h2>
                Business Growth
              </h2>

              <p>
                Websites designed to improve visibility
                and attract more customers online.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Right Testimonial */}

      <div className="why-right">

        <div className="testimonial-card">

          <div className="quote-icon">
            <FaQuoteRight />
          </div>

          <p className="testimonial-text">
            "MB Web Studio created a beautiful
            website for my business. The design
            looks professional and helped me
            attract more customers online."
          </p>

          <h3>
            Maria G.
          </h3>

          <span>
            Owner, Bella Hair Studio
          </span>

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;