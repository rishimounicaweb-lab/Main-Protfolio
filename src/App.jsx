// App.jsx


import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import About from "./components/About/About";
import Portfolio from "./components/Portfolio/Portfolio";
import ServicesSection from "./components/Service/Service";
import PricingSection from "./components/Pricing/Pricing";
import WhyChooseUs from "./components/Whychoose/Whychoose";
import WhoWeHelpSection from "./components/Whowehelp/Whowehelp";

import "./App.css";

const App = () => {
  return (
    <div className="app-container">
      <Navbar />
      <Home />
      <About />
      <WhyChooseUs />
      <ServicesSection />
      <WhoWeHelpSection />
      <Portfolio />
      <PricingSection />
      <Contact />

      <Footer />
    </div>
  );
};

export default App;
