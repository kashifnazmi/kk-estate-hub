import { Link } from "react-router-dom";

function Compare() {
  const compareList = JSON.parse(localStorage.getItem("compareList")) || [];

  return (
    <section className="properties-page">
      <div className="page-heading">
        <span>Compare</span>
        <h1>Compare Properties</h1>
        <p>Compare selected properties side by side.</p>
      </div>

      {compareList.length < 2 ? (
        <div className="empty-box">
          <h2>Select 2 properties to compare</h2>
          <Link to="/properties" className="hero-btn">
            Go To Properties
          </Link>
        </div>
      ) : (
        <div className="compare-grid">
          {compareList.map((property) => (
            <div className="compare-card" key={property.id}>
              <img src={property.image} alt={property.title} />
              <h2>{property.title}</h2>
              <p>{property.location}</p>
              <h3>{property.price}</h3>

              <ul>
                <li>Type: {property.type}</li>
                <li>Status: {property.status}</li>
                <li>Beds: {property.beds}</li>
                <li>Baths: {property.baths}</li>
                <li>Area: {property.area}</li>
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Compare;