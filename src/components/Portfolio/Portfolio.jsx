// PortfolioSection.jsx

import "./Portfolio.css";

const PortfolioSection = () => {
  return (
    <section className="portfolio-section" id="portfolio">

      {/* Header */}

      <div className="portfolio-header">

        <p className="portfolio-tag">
          OUR PORTFOLIO
        </p>

        <h1>
          Featured Website Projects
        </h1>

        <p className="portfolio-description">
          Explore our professional website projects
          built for businesses with modern UI/UX,
          responsive layouts, and premium design.
        </p>

      </div>

      {/* Portfolio Grid */}

      <div className="portfolio-grid">

        {/* Star Review Project */}

        <div className="portfolio-card featured-project">

          <div className="portfolio-image-container">

            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
              alt="star review website"
              className="portfolio-image"
            />

          </div>

          <div className="portfolio-content">

            <p className="project-type">
              ONLINE REVIEW MANAGEMENT PLATFORM
            </p>

            <h2>
              Star Review Website
            </h2>

            <p>
              Professional online review management
              platform designed to help businesses
              collect, manage, and improve customer
              reviews with modern responsive UI design.
            </p>

            <div className="tech-stack">
              <span>ReactJS</span>
              <span>Responsive UI</span>
              <span>Modern Design</span>
            </div>

            <a
              href="https://starreview.co.in/"
              target="_blank"
              rel="noreferrer"
            >
              <button className="portfolio-btn">
                Visit Website
              </button>
            </a>

          </div>

        </div>

        {/* Personal Portfolio */}

        <div className="portfolio-card">

          <div className="portfolio-image-container">

            <img
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
              alt="portfolio website"
              className="portfolio-image"
            />

          </div>

          <div className="portfolio-content">

            <p className="project-type">
              PERSONAL PORTFOLIO WEBSITE
            </p>

            <h2>
              Frontend Developer Portfolio
            </h2>

            <p>
              Modern ReactJS portfolio website
              showcasing frontend projects,
              responsive web design, development
              skills, and professional UI layouts.
            </p>

            <div className="tech-stack">
              <span>ReactJS</span>
              <span>CSS3</span>
              <span>Responsive Design</span>
            </div>

            <a
              href="https://mounikaprojectwebpage.netlify.app/"
              target="_blank"
              rel="noreferrer"
            >
              <button className="portfolio-btn">
                Visit Portfolio
              </button>
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default PortfolioSection;