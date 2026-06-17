import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";

function Wishlist({ wishlist, setWishlist }) {
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((property) => property.id !== id));
  };

  return (
    <section className="properties-page">
      <div className="page-heading">
        <span>Wishlist</span>
        <h1>Saved Properties</h1>
        <p>Your favourite properties will appear here.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-box">
          <h2>❤️ No Properties Saved Yet</h2>
          <p>Explore properties and save your favourite homes.</p>

          <Link to="/properties" className="hero-btn">
            Explore Properties
          </Link>
        </div>
      ) : (
        <div className="property-grid">
          {wishlist.map((property) => (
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

                <button
                  className="remove-wishlist-btn"
                  onClick={() => removeFromWishlist(property.id)}
                >
                  <Trash2 size={18} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;