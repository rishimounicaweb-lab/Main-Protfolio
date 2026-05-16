// HomeSection.jsx

import "./Home.css";

const HomeSection = () => {
  return (
    <section className="home-section" id="home">
      <div className="overlay"></div>

      <div className="home-content">
      
         <p className="small-heading">
          PROFESSIONAL WEBSITE DEVELOPMENT AGENCY
        </p>

        <h1>
          We Build Modern Websites For Hotels,
          Restaurants & Local Businesses
        </h1>
       

        <p className="home-description">
          Create a powerful online presence with premium,
          responsive and business-focused websites designed
          to attract more customers and grow your brand.
        </p>

        <div className="home-buttons">
          <button className="primary-btn">
            Start Your Project
          </button>

          <button className="secondary-btn">
            View Portfolio
          </button>
        </div>

        <div className="home-stats">
          <div className="stat-card">
            <h2>20+</h2>
            <p>Completed Projects</p>
          </div>

          <div className="stat-card">
            <h2>100%</h2>
            <p>Responsive Design</p>
          </div>

          <div className="stat-card">
            <h2>24/7</h2>
            <p>Customer Support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;