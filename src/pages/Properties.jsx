import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import properties from "../data/properties";
import {
  Heart,
  GitCompare,
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  ArrowRight,
  SlidersHorizontal,
  X,
} from "lucide-react";

function Properties({ wishlist, setWishlist }) {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [type, setType] = useState("All");
  const [budget, setBudget] = useState("All");
  const [status, setStatus] = useState("All");
  const [beds, setBeds] = useState("All");
  const [sort, setSort] = useState("Default");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const itemsPerPage = 12;

  const cities = [
    "Lucknow",
    "Noida",
    "Delhi",
    "Gurugram",
    "Kanpur",
    "Mumbai",
    "Pune",
    "Bengaluru",
    "Hyderabad",
    "Jaipur",
  ];

  const toggleWishlist = (property) => {
    const alreadySaved = wishlist.some((item) => item.id === property.id);

    if (alreadySaved) {
      setWishlist(wishlist.filter((item) => item.id !== property.id));
      toast.success("Removed from wishlist");
    } else {
      setWishlist([...wishlist, property]);
      toast.success("Added to wishlist");
    }
  };

  const toggleCompare = (property) => {
    const savedCompare = JSON.parse(localStorage.getItem("compareList")) || [];
    const alreadyAdded = savedCompare.some((item) => item.id === property.id);

    if (alreadyAdded) {
      const updatedCompare = savedCompare.filter((item) => item.id !== property.id);
      localStorage.setItem("compareList", JSON.stringify(updatedCompare));
      toast.success("Removed from compare");
      return;
    }

    if (savedCompare.length >= 2) {
      toast.error("Only 2 properties can be compared");
      return;
    }

    localStorage.setItem("compareList", JSON.stringify([...savedCompare, property]));
    toast.success("Added to compare");
  };

  const clearFilters = () => {
    setSearch("");
    setCity("All");
    setType("All");
    setBudget("All");
    setStatus("All");
    setBeds("All");
    setSort("Default");
    setCurrentPage(1);
  };

  let filteredProperties = properties.filter((property) => {
    const matchSearch =
      property.title.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    const matchCity = city === "All" || property.location.includes(city);
    const matchType = type === "All" || property.type === type;
    const matchStatus = status === "All" || property.status === status;
    const matchBeds = beds === "All" || property.beds === Number(beds);

    const matchBudget =
      budget === "All" ||
      (budget === "Under 70 Lakh" && property.priceValue <= 70) ||
      (budget === "70 Lakh - 1 Cr" &&
        property.priceValue > 70 &&
        property.priceValue <= 100) ||
      (budget === "Above 1 Cr" && property.priceValue > 100);

    return matchSearch && matchCity && matchType && matchStatus && matchBeds && matchBudget;
  });

  if (sort === "Low To High") {
    filteredProperties = [...filteredProperties].sort(
      (a, b) => a.priceValue - b.priceValue
    );
  }

  if (sort === "High To Low") {
    filteredProperties = [...filteredProperties].sort(
      (a, b) => b.priceValue - a.priceValue
    );
  }

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentProperties = filteredProperties.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleFilterChange = (callback) => {
    callback();
    setCurrentPage(1);
  };

  return (
    <section className="properties-page">
      <div className="page-heading">
        <span>Advanced Search</span>
        <h1>Find Your Perfect Space</h1>
        <p>Search, filter, sort and compare premium properties across India.</p>
      </div>

      <button
        className="mobile-filter-btn"
        onClick={() => setShowFilters(!showFilters)}
      >
        {showFilters ? <X size={18} /> : <SlidersHorizontal size={18} />}
        {showFilters ? "Close Filters" : "Open Filters"}
      </button>

      <div className="property-layout">
        <aside className={showFilters ? "filter-sidebar show-sidebar" : "filter-sidebar"}>
          <h2>Filters</h2>

          <label>Search</label>
          <input
            type="text"
            placeholder="Search city, area, property..."
            value={search}
            onChange={(e) => handleFilterChange(() => setSearch(e.target.value))}
          />

          <label>City</label>
          <select value={city} onChange={(e) => handleFilterChange(() => setCity(e.target.value))}>
            <option>All</option>
            {cities.map((cityName) => (
              <option key={cityName}>{cityName}</option>
            ))}
          </select>

          <label>Property Type</label>
          <select value={type} onChange={(e) => handleFilterChange(() => setType(e.target.value))}>
            <option>All</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>

          <label>Budget</label>
          <select value={budget} onChange={(e) => handleFilterChange(() => setBudget(e.target.value))}>
            <option>All</option>
            <option>Under 70 Lakh</option>
            <option>70 Lakh - 1 Cr</option>
            <option>Above 1 Cr</option>
          </select>

          <label>Status</label>
          <select value={status} onChange={(e) => handleFilterChange(() => setStatus(e.target.value))}>
            <option>All</option>
            <option>FEATURED</option>
            <option>NEW</option>
            <option>HOT DEAL</option>
            <option>SOLD</option>
          </select>

          <label>Bedrooms</label>
          <select value={beds} onChange={(e) => handleFilterChange(() => setBeds(e.target.value))}>
            <option>All</option>
            <option value="2">2 Beds</option>
            <option value="3">3 Beds</option>
            <option value="4">4 Beds</option>
            <option value="5">5 Beds</option>
          </select>

          <label>Sort By</label>
          <select value={sort} onChange={(e) => handleFilterChange(() => setSort(e.target.value))}>
            <option>Default</option>
            <option>Low To High</option>
            <option>High To Low</option>
          </select>

          <button className="clear-filter-btn" onClick={clearFilters}>
            Clear All Filters
          </button>
        </aside>

        <div className="property-results">
          <div className="results-topbar">
            <p>
              Showing <strong>{currentProperties.length}</strong> of{" "}
              <strong>{filteredProperties.length}</strong> properties
            </p>

            <Link to="/compare" className="compare-link">
              Compare Selected
            </Link>
          </div>

          <div className="property-grid">
            {currentProperties.length > 0 ? (
              currentProperties.map((property) => {
                const saved = wishlist.some((item) => item.id === property.id);

                return (
                  <div className="property-card premium-property-card" key={property.id}>
                    <div className="card-image-box">
                      <img src={property.image} alt={property.title} />

                      <span
                        className={`status-badge ${property.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {property.status}
                      </span>

                      <button
                        className={saved ? "save-btn saved" : "save-btn"}
                        onClick={() => toggleWishlist(property)}
                      >
                        <Heart size={18} />
                      </button>
                    </div>

                    <div className="property-content">
                      <div className="property-card-top">
                        <span className="property-type">{property.type}</span>
                        <h4 className="premium-price">{property.price}</h4>
                      </div>

                      <h3>{property.title}</h3>

                      <p className="premium-location">
                        <MapPin size={16} />
                        {property.location}
                      </p>

                      <div className="premium-property-info">
                        <span>
                          <BedDouble size={17} />
                          {property.beds} Beds
                        </span>

                        <span>
                          <Bath size={17} />
                          {property.baths} Baths
                        </span>

                        <span>
                          <Ruler size={17} />
                          {property.area}
                        </span>
                      </div>

                      <div className="premium-card-actions">
                        <Link to={`/property/${property.id}`} className="details-link">
                          View Details
                          <ArrowRight size={17} />
                        </Link>

                        <button
                          className="compare-btn"
                          onClick={() => toggleCompare(property)}
                        >
                          <GitCompare size={17} />
                          Compare
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <h2 className="no-result">No properties found</h2>
            )}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  className={currentPage === index + 1 ? "active-page" : ""}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Properties;