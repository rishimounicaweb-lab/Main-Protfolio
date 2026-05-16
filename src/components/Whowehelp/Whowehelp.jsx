// WhoWeHelpSection.jsx

import {
  FaCut,
  FaDumbbell,
  FaBookOpen,
  FaHome,
  FaMagic,
  FaTools,
  FaCamera,
  FaUtensils,
  FaTshirt,
  FaSpa
} from "react-icons/fa";

import "./Whowehelp.css";

const WhoWeHelpSection = () => {
  return (
    <section
      className="who-section"
      id="who-we-help"
    >

      {/* Header */}

      <div className="who-header">

        <p className="who-tag">
          WHO WE HELP
        </p>

        <h1>
          Websites Built For Local Businesses
        </h1>

        <p className="who-description">
          We design modern and professional
          websites for local businesses to help
          them grow online, attract customers
          and build a strong digital presence.
        </p>

      </div>

      {/* Grid */}

      <div className="who-grid">

        {/* Salons */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaCut />
          </div>

          <h2>
            Salons & Barbers
          </h2>

          <p>
            Professional websites for salons,
            beauty parlors and barber shops.
          </p>

        </div>

        {/* Fitness */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaDumbbell />
          </div>

          <h2>
            Fitness Trainers
          </h2>

          <p>
            Modern fitness and personal trainer
            websites with booking features.
          </p>

        </div>

        {/* Teachers */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaBookOpen />
          </div>

          <h2>
            Tutors & Teachers
          </h2>

          <p>
            Educational websites for tutors,
            coaching centers and teachers.
          </p>

        </div>

        {/* Home Services */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaHome />
          </div>

          <h2>
            Home Services
          </h2>

          <p>
            Websites for interior designers,
            electricians and local services.
          </p>

        </div>

        {/* Consultants */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaMagic />
          </div>

          <h2>
            Consultants
          </h2>

          <p>
            Professional websites for agencies,
            consultants and business services.
          </p>

        </div>

        {/* Local Trades */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaTools />
          </div>

          <h2>
            Local Trades
          </h2>

          <p>
            Websites for mechanics, repair
            services and local businesses.
          </p>

        </div>

        {/* Photographers */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaCamera />
          </div>

          <h2>
            Photographers
          </h2>

          <p>
            Portfolio websites for photographers
            and creative professionals.
          </p>

        </div>

        {/* Restaurants */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaUtensils />
          </div>

          <h2>
            Restaurants
          </h2>

          <p>
            Restaurant websites with menus,
            galleries and reservations.
          </p>

        </div>

        {/* Boutiques */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaTshirt />
          </div>

          <h2>
            Boutiques
          </h2>

          <p>
            Fashion and boutique websites
            showcasing products and collections.
          </p>

        </div>

        {/* Yoga */}

        <div className="who-card">

          <div className="who-icon-box">
            <FaSpa />
          </div>

          <h2>
            Yoga Studios
          </h2>

          <p>
            Wellness and yoga websites with
            schedules and booking sections.
          </p>

        </div>

      </div>

    </section>
  );
};

export default WhoWeHelpSection;