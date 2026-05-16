// PricingSection.jsx

import "./Pricing.css";

const PricingSection = () => {
  return (
    <section
      className="pricing-section"
      id="pricing"
    >

      {/* Header */}

      <div className="pricing-header">

        <p className="pricing-tag">
          WEBSITE PACKAGES
        </p>

        <h1>
          Affordable Pricing Plans
        </h1>

        <p className="pricing-description">
          Professional website solutions for
          businesses, restaurants, boutiques,
          photographers and local brands.
        </p>

      </div>

      {/* Pricing Grid */}

      <div className="pricing-grid">

        {/* Starter Plan */}

        <div className="pricing-card">

          <p className="plan-name">
            STARTER WEBSITE
          </p>

          <h1>
            ₹2,999
          </h1>

          <p className="plan-description">
            Best for small businesses and
            personal brands.
          </p>

          <ul>

            <li>1 Landing Page Website</li>

            <li>Responsive Design</li>

            <li>Home & About Section</li>

            <li>Contact Form</li>

            <li>Mobile Friendly</li>

            <li>Fast Delivery</li>

          </ul>

          <button>
            Get Started
          </button>

        </div>

        {/* Business Plan */}

        <div className="pricing-card active-card">

         

          <p className="plan-name">
            BUSINESS WEBSITE
          </p>

          <h1>
            ₹4,999
          </h1>

          <p className="plan-description">
            Perfect for restaurants, salons,
            boutiques and growing businesses.
          </p>

          <ul>

            <li>Premium UI Design</li>

            <li>Gallery Section</li>

            <li>WhatsApp Integration</li>

            <li>SEO Optimization</li>

            <li>Mobile Responsive</li>

            <li>Social Media Links</li>

            <li>Fast Performance</li>

          </ul>

          <button>
            Choose Plan
          </button>

        </div>

        {/* Dynamic Plan */}

        <div className="pricing-card">

          <p className="plan-name">
            DYNAMIC WEBSITE
          </p>

          <h1>
            ₹9,999
          </h1>

          <p className="plan-description">
            Advanced websites with dashboard
            and dynamic functionality.
          </p>

          <ul>

            <li>Admin Dashboard</li>

            <li>Database Integration</li>

            <li>Dynamic Features</li>

            <li>Advanced UI/UX</li>

            <li>Custom Pages</li>

            <li>Premium Support</li>

            <li>Booking Features</li>

          </ul>

          <button>
            Choose Plan
          </button>

        </div>

      </div>

    </section>
  );
};

export default PricingSection;