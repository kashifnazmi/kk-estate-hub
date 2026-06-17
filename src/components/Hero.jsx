import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShieldCheck, Building2, Users } from "lucide-react";

function Hero() {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/properties");
  };

  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <span className="hero-badge">Premium Real Estate Platform</span>

        <h1>
          Find Your Dream Property With{" "}
          <span>KK Estate Hub</span>
        </h1>

        <p>
          Discover verified villas, apartments, commercial spaces and
          investment opportunities across India.
        </p>

        <form className="hero-search-box" onSubmit={handleSearch}>
          <input type="text" placeholder="Search city, area or property..." />

          <select>
            <option>Property Type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>

          <select>
            <option>Budget</option>
            <option>Under 70 Lakh</option>
            <option>70 Lakh - 1 Cr</option>
            <option>Above 1 Cr</option>
          </select>

          <button type="submit">
            <Search size={18} />
            Search
          </button>
        </form>

        <div className="hero-actions">
          <Link to="/properties" className="hero-btn">
            Explore Properties
          </Link>

          <Link to="/booking" className="hero-outline-btn">
            Book A Visit
          </Link>
        </div>

        <div className="hero-trust">
          <div>
            <ShieldCheck size={20} />
            Verified Listings
          </div>

          <div>
            <Building2 size={20} />
            100+ Properties
          </div>

          <div>
            <Users size={20} />
            Expert Agents
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;