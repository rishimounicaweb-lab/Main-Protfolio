// AboutSection.jsx

import "./About.css";

const AboutSection = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-header">
        <p className="about-tag">
          ABOUT OUR AGENCY
        </p>

        <h1>
          We Create Modern Websites That
          Help Businesses Grow Online
        </h1>

        <p className="about-subtitle">
          We specialize in designing premium websites for
          hotels, restaurants, cafes, startups, and local
          businesses with modern UI/UX and responsive design.
        </p>
      </div>

      <div className="about-container">
        <div className="about-image-container">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
            alt="office team"
            className="about-image"
          />

          <div className="experience-card">
            <h2>3+</h2>
            <p>Years Experience</p>
          </div>
        </div>

        <div className="about-content">
          <h2>
            Professional Website Development
            Services For Modern Businesses
          </h2>

          <p>
            MB Web Studio is a creative web development agency
            focused on building professional and attractive
            websites for hotels, restaurants, cafes, salons,
            and small businesses.
          </p>

          <p>
            Our goal is to help businesses establish a strong
            online presence with modern design, responsive
            layouts, premium user experience, and SEO-friendly
            websites that attract more customers.
          </p>

          <div className="about-features">
            <div className="feature-box">
              <div className="feature-icon">
                🚀
              </div>

              <div>
                <h3 className="heading">Fast Performance</h3>

                <p className="para">
                  Optimized websites with smooth user experience.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon">
                📱
              </div>

              <div>
                <h3 className="heading">Responsive Design</h3>

                <p className="para">
                  Perfectly responsive on mobile, tablet, and desktop.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon">
                🎨
              </div>

              <div>
                <h3 className="heading">Modern UI Design</h3>

                <p className="para">
                  Premium layouts with clean and professional design.
                </p>
              </div>
            </div>

            <div className="feature-box">
              <div className="feature-icon">
                🔍
              </div>

              <div>
                <h3>SEO Friendly</h3>

                <p>
                  Search engine optimized websites for better visibility.
                </p>
              </div>
            </div>
          </div>

        
        </div>
      </div>
    </section>
  );
};

export default AboutSection;