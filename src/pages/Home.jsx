import { Link } from "react-router-dom";
import {
  Search,
  CalendarCheck,
  BadgeCheck,
  Phone,
  MessageCircle,
  ArrowUp,
} from "lucide-react";

import Hero from "../components/Hero";
import EmiCalculator from "../components/EmiCalculator";
import Stats from "../components/Stats";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";
import FAQ from "../components/FAQ";
import Testimonials from "../components/Testimonials";
import Agents from "../components/Agents";
import Newsletter from "../components/Newsletter";
import properties from "../data/properties";

function Home() {
  const cities = [
    {
      name: "Lucknow",
      properties: "120+ Properties",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Noida",
      properties: "95+ Properties",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Delhi",
      properties: "140+ Properties",
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Gurugram",
      properties: "80+ Properties",
      image:
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Mumbai",
      properties: "160+ Properties",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <Hero />

      <Stats />

      <section className="how-section">
        <div className="section-heading">
          <span>Simple Process</span>
          <h2>How KK Estate Hub Works</h2>
          <p>Find, visit and finalize your dream property in simple steps.</p>
        </div>

        <div className="how-grid">
          <div className="how-card">
            <div className="how-icon">
              <Search size={30} />
            </div>
            <span>Step 01</span>
            <h3>Search Property</h3>
            <p>Explore verified villas, apartments and commercial spaces.</p>
          </div>

          <div className="how-card">
            <div className="how-icon">
              <CalendarCheck size={30} />
            </div>
            <span>Step 02</span>
            <h3>Schedule Visit</h3>
            <p>Book a site visit with our experienced real estate advisors.</p>
          </div>

          <div className="how-card">
            <div className="how-icon">
              <BadgeCheck size={30} />
            </div>
            <span>Step 03</span>
            <h3>Finalize Deal</h3>
            <p>Get documentation support and complete your property deal.</p>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <span>Featured Listings</span>
          <h2>Premium Properties</h2>
          <p>Explore handpicked properties available for sale and investment.</p>
        </div>

        <div className="property-grid">
          {properties.slice(0, 3).map((property) => (
            <div className="property-card" key={property.id}>
              <img src={property.image} alt={property.title} />

              <div className="property-content">
                <span className="property-type">{property.type}</span>
                <h3>{property.title}</h3>
                <p>{property.location}</p>

                <div className="property-info">
                  <span>{property.beds} Beds</span>
                  <span>{property.baths} Baths</span>
                  <span>{property.area}</span>
                </div>

                <div className="property-bottom">
                  <h4>{property.price}</h4>
                  <Link to={`/property/${property.id}`}>View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link to="/properties" className="hero-btn">
            View All Properties
          </Link>
        </div>
      </section>

      <section className="cities-section premium-cities-section">
        <div className="section-heading">
          <span>Top Locations</span>
          <h2>Featured Cities</h2>
          <p>Discover premium properties in India’s fastest growing cities.</p>
        </div>

        <div className="cities-grid">
          {cities.map((city) => (
            <Link
              to={`/properties?city=${city.name}`}
              className="city-card premium-city-card"
              key={city.name}
            >
              <img src={city.image} alt={city.name} />

              <div className="city-count-badge">{city.properties}</div>

              <div className="city-overlay">
                <h3>{city.name}</h3>
                <p>Explore properties →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <EmiCalculator />

      <WhyChooseUs />

      <Agents />

      <Testimonials />

      <FAQ />

      <Newsletter />

      <Footer />

      <div className="floating-actions">
        <a href="tel:+919876543210" title="Call">
          <Phone size={22} />
        </a>

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          title="WhatsApp"
        >
          <MessageCircle size={22} />
        </a>

        <button onClick={scrollTop} title="Back To Top">
          <ArrowUp size={22} />
        </button>
      </div>
    </>
  );
}

export default Home;